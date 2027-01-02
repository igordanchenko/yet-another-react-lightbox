import { useRTLContext } from "../contexts/RTLContext";

export function useRTL() {
  return useRTLContext().isRTL;
}
