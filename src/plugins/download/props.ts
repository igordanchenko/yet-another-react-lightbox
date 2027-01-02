import type { LightboxProps } from "../..";

export const defaultDownloadProps = {
  download: undefined,
};

export const resolveDownloadProps = (download: LightboxProps["download"]) => ({
  ...defaultDownloadProps,
  ...download,
});
