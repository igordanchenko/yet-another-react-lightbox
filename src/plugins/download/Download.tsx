import * as React from "react";

import { addToolbarButton, PLUGIN_DOWNLOAD, PluginProps } from "../..";
import { resolveDownloadProps } from "./props";
import { DownloadButton } from "./DownloadButton";

export function Download({ augment }: PluginProps) {
  augment(({ toolbar, download, ...restProps }) => ({
    toolbar: addToolbarButton(toolbar, PLUGIN_DOWNLOAD, <DownloadButton />),
    download: resolveDownloadProps(download),
    ...restProps,
  }));
}
