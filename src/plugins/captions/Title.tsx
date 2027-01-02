import * as React from "react";

import type { Slide } from "../..";
import { clsx, cssVar, useController, useLightboxProps } from "../..";
import { useCaptions } from "./CaptionsContext";
import { cssPrefix } from "./utils";

export type TitleProps = Pick<Slide, "title">;

export function Title({ title }: TitleProps) {
  const { toolbarWidth } = useController();
  const { styles } = useLightboxProps();
  const { visible } = useCaptions();

  if (!visible) return null;

  return (
    <div
      role="heading"
      aria-level={2}
      style={styles.captionsTitleContainer}
      className={clsx(cssPrefix("captions_container"), cssPrefix("title_container"))}
    >
      <div
        className={cssPrefix("title")}
        style={{
          ...(toolbarWidth ? { [cssVar("toolbar_width")]: `${toolbarWidth}px` } : null),
          ...styles.captionsTitle,
        }}
      >
        {title}
      </div>
    </div>
  );
}
