import * as React from "react";

import { addToolbarButton, createModule, PLUGIN_SLIDESHOW, PluginProps } from "../..";
import { resolveSlideshowProps } from "./props";
import { SlideshowContextProvider } from "./SlideshowContext";
import { SlideshowButton } from "./SlideshowButton";

/** Slideshow plugin */
export function Slideshow({ augment, addModule }: PluginProps) {
  augment(({ slideshow, toolbar, ...restProps }) => ({
    toolbar: addToolbarButton(toolbar, PLUGIN_SLIDESHOW, <SlideshowButton />),
    slideshow: resolveSlideshowProps(slideshow),
    ...restProps,
  }));

  addModule(createModule(PLUGIN_SLIDESHOW, SlideshowContextProvider));
}
