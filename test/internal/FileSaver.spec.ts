import { vi } from "vitest";

import { mockNavigation } from "../test-utils.js";
import { parseContentDispositionFilename, saveAs } from "../../src/plugins/download/FileSaver.js";

describe("FileSaver", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("parses Content-Disposition filename", () => {
    expect(parseContentDispositionFilename(null)).toBeUndefined();
    expect(parseContentDispositionFilename("")).toBeUndefined();
    expect(parseContentDispositionFilename("inline")).toBeUndefined();
    expect(parseContentDispositionFilename('inline; filename=""')).toBeUndefined();

    expect(parseContentDispositionFilename('inline; filename="photo.jpg"')).toBe("photo.jpg");
    expect(parseContentDispositionFilename("attachment; filename=photo.jpg")).toBe("photo.jpg");
    expect(parseContentDispositionFilename("attachment; filename = photo.jpg ; size=1024")).toBe("photo.jpg");

    // RFC 5987 encoded filename takes precedence
    expect(parseContentDispositionFilename("attachment; filename*=UTF-8''na%C3%AFve.jpg")).toBe("naïve.jpg");
    expect(
      parseContentDispositionFilename("attachment; filename=\"fallback.jpg\"; filename*=UTF-8''f%C3%B8t%C3%B8.jpg"),
    ).toBe("føtø.jpg");

    // malformed percent-encoding falls back to the plain filename
    expect(parseContentDispositionFilename("attachment; filename*=UTF-8''%E0%A4%A; filename=\"fallback.jpg\"")).toBe(
      "fallback.jpg",
    );

    // empty encoded filename falls back to the plain filename
    expect(parseContentDispositionFilename("attachment; filename*=UTF-8'' ; filename=\"fallback.jpg\"")).toBe(
      "fallback.jpg",
    );
  });

  it.each([
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "  javascript:alert(1)",
    "\tjava\nscript:alert(1)",
    "vbscript:msgbox(1)",
    "file:///etc/passwd",
  ])("ignores unsafe URL %j", (url) => {
    const hrefs = mockNavigation();

    saveAs(url);
    saveAs(url, "image.jpg");

    expect(hrefs).toEqual([]);
    expect(XMLHttpRequest.prototype.open).not.toHaveBeenCalled();
  });

  it.each(["/image.jpg", "image.jpg", "https://example.com/image.jpg", "data:image/png;base64,AAAA"])(
    "navigates to safe URL %j",
    (url) => {
      const hrefs = mockNavigation();

      saveAs(url, "image.jpg");

      expect(hrefs).toEqual([new URL(url, window.location.href).href]);
    },
  );
});
