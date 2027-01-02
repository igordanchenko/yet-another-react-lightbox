import * as React from "react";

import type { PluginProps } from "../..";
import { addToolbarButton, createModule, PLUGIN_ROTATE } from "../..";
import { resolveRotateProps } from "./props";
import { RotateContextProvider } from "./RotateContext";
import { RotateToolbarControl } from "./RotateToolbarControl";

/** Rotate plugin */
export function Rotate({ augment, addParent }: PluginProps) {
  augment(({ rotate, toolbar, ...restProps }) => ({
    rotate: resolveRotateProps(rotate),
    toolbar: addToolbarButton(toolbar, PLUGIN_ROTATE, <RotateToolbarControl />),
    ...restProps,
  }));

  // mount at the root, so that every module sees the same rotation regardless of plugin order
  addParent("", createModule(PLUGIN_ROTATE, RotateContextProvider));
}
