import * as React from "react";

import type { PluginProps } from "../..";
import { addToolbarButton, createModule, MODULE_CONTROLLER, PLUGIN_FULLSCREEN, PLUGIN_THUMBNAILS } from "../..";
import { FullscreenButton } from "./FullscreenButton";
import { FullscreenContextProvider } from "./FullscreenContext";
import { resolveFullscreenProps } from "./props";

/** Fullscreen plugin */
export function Fullscreen({ augment, contains, addParent }: PluginProps) {
  augment(({ fullscreen, toolbar, ...restProps }) => ({
    toolbar: addToolbarButton(toolbar, PLUGIN_FULLSCREEN, <FullscreenButton />),
    fullscreen: resolveFullscreenProps(fullscreen),
    ...restProps,
  }));

  addParent(
    contains(PLUGIN_THUMBNAILS) ? PLUGIN_THUMBNAILS : MODULE_CONTROLLER,
    createModule(PLUGIN_FULLSCREEN, FullscreenContextProvider),
  );
}
