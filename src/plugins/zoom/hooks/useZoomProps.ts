import { useLightboxProps } from "../../..";
import { resolveZoomProps } from "../props";

export function useZoomProps() {
  const { zoom } = useLightboxProps();
  return resolveZoomProps(zoom);
}
