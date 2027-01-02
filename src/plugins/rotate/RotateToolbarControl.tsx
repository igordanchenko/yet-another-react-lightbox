import * as React from "react";

import { useLightboxProps } from "../..";
import { useRotateProps } from "./props";
import { RotateButton } from "./RotateButton";
import { useRotate } from "./RotateContext";

export function RotateToolbarControl() {
  const { render } = useLightboxProps();
  const { buttons } = useRotateProps();
  const rotateRef = useRotate();

  if (render.buttonRotate) {
    return <>{render.buttonRotate(rotateRef)}</>;
  }

  return (
    <>
      {buttons !== "clockwise" && <RotateButton counterClockwise />}
      {buttons !== "counterclockwise" && <RotateButton />}
    </>
  );
}
