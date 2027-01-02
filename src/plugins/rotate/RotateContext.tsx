import * as React from "react";

import type { ComponentProps, RotateRef, Slide } from "../..";
import {
  getSlideKey,
  isImageSlide,
  makeUseContext,
  normalizeRotation,
  SlideRotationContext,
  useEventCallback,
  useLightboxProps,
  useLightboxState,
} from "../..";
import { useRotateProps } from "./props";

export const RotateContext = React.createContext<RotateRef | null>(null);

export const useRotate = makeUseContext("useRotate", "RotateContext", RotateContext);

export function RotateContextProvider({ children }: ComponentProps) {
  // keyed by slide key rather than slide index, so that rotation survives navigation and slides changes
  const [rotations, setRotations] = React.useState<ReadonlyMap<string, number>>(() => new Map());
  // the latest rotation, which may not be committed yet when rotate callbacks are called back-to-back
  const lastRotation = React.useRef<{ key: string; rotation: number }>(undefined);

  const { currentSlide, currentIndex } = useLightboxState();
  const { on } = useLightboxProps();
  const { ref } = useRotateProps();

  const getRotation = React.useCallback(
    (slide: Slide) => {
      const key = getSlideKey(slide);
      if (!key || !isImageSlide(slide)) return 0;
      return normalizeRotation(rotations.get(key) ?? slide.rotation ?? 0);
    },
    [rotations],
  );

  const currentKey = currentSlide && isImageSlide(currentSlide) ? getSlideKey(currentSlide) : undefined;
  const rotation = currentSlide ? getRotation(currentSlide) : 0;
  const disabled = !currentKey;

  const rotateBy = useEventCallback((delta: number) => {
    if (!currentKey) return;

    const baseRotation = lastRotation.current?.key === currentKey ? lastRotation.current.rotation : rotation;
    const newRotation = normalizeRotation(baseRotation + delta);
    lastRotation.current = { key: currentKey, rotation: newRotation };

    setRotations((prev) => new Map(prev).set(currentKey, newRotation));
    on.rotate?.({ index: currentIndex, rotation: newRotation });
  });

  const rotateClockwise = React.useCallback(() => rotateBy(90), [rotateBy]);

  const rotateCounterClockwise = React.useCallback(() => rotateBy(-90), [rotateBy]);

  const context = React.useMemo(
    () => ({ rotation, disabled, rotateClockwise, rotateCounterClockwise }),
    [rotation, disabled, rotateClockwise, rotateCounterClockwise],
  );

  React.useImperativeHandle(ref, () => context, [context]);

  return (
    <SlideRotationContext.Provider value={getRotation}>
      <RotateContext.Provider value={context}>{children}</RotateContext.Provider>
    </SlideRotationContext.Provider>
  );
}
