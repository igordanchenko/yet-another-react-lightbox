import * as React from "react";

import { clsx, cssVar, Slide, translateLabel, useLightboxProps } from "../..";
import { cssPrefix } from "./utils";
import { defaultCaptionsProps, useCaptionsProps } from "./props";
import { useCaptions } from "./CaptionsContext";

export type DescriptionProps = Pick<Slide, "description">;

export function Description({ description }: DescriptionProps) {
  const { descriptionTextAlign, descriptionMaxLines } = useCaptionsProps();
  const { styles, labels } = useLightboxProps();
  const { visible } = useCaptions();

  if (!visible) return null;

  // noinspection SuspiciousTypeOfGuard
  return (
    <div
      style={styles.captionsDescriptionContainer}
      className={clsx(cssPrefix("captions_container"), cssPrefix("description_container"))}
    >
      <div
        className={cssPrefix("description")}
        style={{
          ...(descriptionTextAlign !== defaultCaptionsProps.descriptionTextAlign ||
          descriptionMaxLines !== defaultCaptionsProps.descriptionMaxLines
            ? {
                [cssVar("slide_description_text_align")]: descriptionTextAlign,
                [cssVar("slide_description_max_lines")]: descriptionMaxLines,
              }
            : null),
          ...styles.captionsDescription,
        }}
        role="paragraph"
        aria-roledescription={translateLabel(labels, "Caption")}
      >
        {typeof description === "string"
          ? description.split("\n").flatMap((line, index) => [...(index > 0 ? [<br key={index} />] : []), line])
          : description}
      </div>
    </div>
  );
}
