import * as React from "react";

import type { Plugin } from "../..";
import { addToolbarButton, createModule, isImageSlide, PLUGIN_ZOOM } from "../..";
import { resolveZoomProps } from "./props";
import { ZoomContextProvider } from "./ZoomController";
import { ZoomToolbarControl } from "./ZoomToolbarControl";
import { ZoomWrapper } from "./ZoomWrapper";

/** Zoom plugin */
export const Zoom: Plugin = ({ augment, addModule }) => {
  augment(({ zoom: zoomProps, toolbar, render, controller, ...restProps }) => {
    const zoom = resolveZoomProps(zoomProps);
    return {
      zoom,
      toolbar: addToolbarButton(toolbar, PLUGIN_ZOOM, <ZoomToolbarControl />),
      render: {
        ...render,
        slide: (props) =>
          isImageSlide(props.slide) || (props.slide.type != null && zoom.supports?.includes(props.slide.type)) ? (
            <ZoomWrapper render={render} {...props} />
          ) : (
            render.slide?.(props)
          ),
      },
      controller: { ...controller, preventDefaultWheelY: zoom.scrollToZoom },
      ...restProps,
    };
  });

  addModule(createModule(PLUGIN_ZOOM, ZoomContextProvider));
};
