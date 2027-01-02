import * as React from "react";

import type { ComponentProps, ContainerRect, ZoomRef } from "../..";
import { makeUseContext, useController } from "../..";
import { useZoomCallback, useZoomImageRect, useZoomProps, useZoomSensors, useZoomState } from "./hooks";

export type ActiveZoomWrapper = {
  zoomWrapperRef: React.RefObject<HTMLDivElement | null>;
  imageDimensions?: ContainerRect;
};

export type ZoomControllerContextType = ZoomRef & {
  setZoomWrapper: React.Dispatch<React.SetStateAction<ActiveZoomWrapper | undefined>>;
};

export const ZoomControllerContext = React.createContext<ZoomControllerContextType | null>(null);

export const useZoom = makeUseContext("useZoom", "ZoomControllerContext", ZoomControllerContext);

export function ZoomContextProvider({ children }: ComponentProps) {
  const [zoomWrapper, setZoomWrapper] = React.useState<ActiveZoomWrapper>();

  const { slideRect } = useController();
  const { ref, minZoom } = useZoomProps();
  const { imageRect, maxZoom } = useZoomImageRect(slideRect, zoomWrapper?.imageDimensions);

  const { zoom, offsetX, offsetY, disabled, getZoom, changeZoom, changeOffsets, zoomIn, zoomOut } = useZoomState(
    imageRect,
    maxZoom,
    zoomWrapper?.zoomWrapperRef,
  );

  useZoomCallback(zoom, disabled);

  useZoomSensors(
    getZoom,
    minZoom,
    maxZoom,
    disabled,
    zoomIn,
    zoomOut,
    changeZoom,
    changeOffsets,
    zoomWrapper?.zoomWrapperRef,
  );

  const zoomRef = React.useMemo(
    () => ({ zoom, minZoom, maxZoom, offsetX, offsetY, disabled, zoomIn, zoomOut, changeZoom }),
    [zoom, minZoom, maxZoom, offsetX, offsetY, disabled, zoomIn, zoomOut, changeZoom],
  );

  React.useImperativeHandle(ref, () => zoomRef, [zoomRef]);

  const context = React.useMemo(() => ({ ...zoomRef, setZoomWrapper }), [zoomRef, setZoomWrapper]);

  return <ZoomControllerContext.Provider value={context}>{children}</ZoomControllerContext.Provider>;
}
