import * as React from "react";

import type { PluginProps } from "../..";
import { addToolbarButton } from "../..";
import { resolveShareProps } from "./props";
import { ShareButton } from "./ShareButton";

export function Share({ augment }: PluginProps) {
  augment(({ toolbar, share, ...rest }) => ({
    toolbar: addToolbarButton(toolbar, "share", <ShareButton />),
    share: resolveShareProps(share),
    ...rest,
  }));
}
