import * as React from "react";

import type { ComponentProps } from "../..";
import { clsx, cssClass, cssVar, LightboxRoot } from "../..";

/** Inline plugin container */
export function InlineContainer({ inline: { className, style, ...rest } = {}, styles, children }: ComponentProps) {
  return (
    <LightboxRoot
      className={clsx(cssClass("relative"), className)}
      style={{ [cssVar("controller_overscroll_behavior")]: "contain auto", ...styles.root, ...style }}
      {...rest}
    >
      {children}
    </LightboxRoot>
  );
}
