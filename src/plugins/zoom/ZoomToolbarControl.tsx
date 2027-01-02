import * as React from "react";

import { useLightboxProps } from "../..";
import ZoomButtonsGroup from "./ZoomButtonsGroup";
import { useZoom } from "./ZoomController";

export function ZoomToolbarControl() {
  const { render } = useLightboxProps();
  const zoomRef = useZoom();

  if (render.buttonZoom) {
    return <>{render.buttonZoom(zoomRef)}</>;
  }

  return <ZoomButtonsGroup />;
}
