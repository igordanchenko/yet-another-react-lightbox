import * as React from "react";

import { PluginProps, addToolbarButton, createModule, PLUGIN_CAPTIONS } from "../..";
import { Title } from "./Title";
import { Description } from "./Description";
import { CaptionsButton } from "./CaptionsButton";
import { CaptionsContextProvider } from "./CaptionsContext";
import { resolveCaptionsProps } from "./props";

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
