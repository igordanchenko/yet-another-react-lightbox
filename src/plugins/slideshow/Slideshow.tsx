import * as React from "react";

import type { PluginProps } from "../..";
import { addToolbarButton, createModule, PLUGIN_SLIDESHOW } from "../..";
import { resolveSlideshowProps } from "./props";
import { SlideshowButton } from "./SlideshowButton";
import { SlideshowContextProvider } from "./SlideshowContext";

/** Slideshow plugin */
export function Slideshow({ augment, addModule }: PluginProps) {
  augment(({ slideshow, toolbar, ...restProps }) => ({
    toolbar: addToolbarButton(toolbar, PLUGIN_SLIDESHOW, <SlideshowButton />),
    slideshow: resolveSlideshowProps(slideshow),
    ...restProps,
  }));

  addModule(createModule(PLUGIN_SLIDESHOW, SlideshowContextProvider));
}
