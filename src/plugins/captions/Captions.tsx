import * as React from "react";

import type { PluginProps } from "../..";
import { addToolbarButton, createModule, PLUGIN_CAPTIONS } from "../..";
import { CaptionsButton } from "./CaptionsButton";
import { CaptionsContextProvider } from "./CaptionsContext";
import { Description } from "./Description";
import { resolveCaptionsProps } from "./props";
import { Title } from "./Title";

/** Captions plugin */
export function Captions({ augment, addModule }: PluginProps) {
  augment(
    ({ captions: captionsProps, render: { slideFooter: renderFooter, ...restRender }, toolbar, ...restProps }) => {
      const captions = resolveCaptionsProps(captionsProps);
      return {
        render: {
          slideFooter: ({ slide }) => (
            <>
              {renderFooter?.({ slide })}

              {slide.title && <Title title={slide.title} />}

              {slide.description && <Description description={slide.description} />}
            </>
          ),
          ...restRender,
        },
        toolbar: addToolbarButton(toolbar, PLUGIN_CAPTIONS, captions.showToggle ? <CaptionsButton /> : null),
        captions,
        ...restProps,
      };
    },
  );

  addModule(createModule(PLUGIN_CAPTIONS, CaptionsContextProvider));
}
