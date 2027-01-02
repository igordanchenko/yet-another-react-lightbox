import type { LightboxProps } from "../..";

export const defaultShareProps = {
  share: undefined,
};

export const resolveShareProps = (share: LightboxProps["share"]) => ({
  ...defaultShareProps,
  ...share,
});
