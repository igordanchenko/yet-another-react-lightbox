import type { LightboxProps } from "../..";
import { useLightboxProps } from "../..";

export const defaultCaptionsProps = {
  descriptionTextAlign: "start" as const,
  descriptionMaxLines: 3,
  showToggle: false,
  hidden: false,
};

export const resolveCaptionsProps = (captions: LightboxProps["captions"]) => ({
  ...defaultCaptionsProps,
  ...captions,
});

export function useCaptionsProps() {
  const { captions } = useLightboxProps();
  return resolveCaptionsProps(captions);
}
