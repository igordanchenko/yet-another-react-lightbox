export function isShareSupported() {
  return typeof navigator !== "undefined" && !!navigator.canShare;
}
