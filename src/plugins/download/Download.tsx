import * as React from "react";

import { addToolbarButton, PLUGIN_DOWNLOAD, PluginProps } from "../..";
import { DownloadButton } from "./DownloadButton";
import { resolveDownloadProps } from "./props";

export function Download({ augment }: PluginProps) {
  augment(({ toolbar, download, ...restProps }) => ({
    toolbar: addToolbarButton(toolbar, PLUGIN_DOWNLOAD, <DownloadButton />),
    download: resolveDownloadProps(download),
    ...restProps,
  }));
}
