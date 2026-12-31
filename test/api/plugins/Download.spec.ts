import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { clickButton, expectLightboxToBeOpen, lightbox, mockNavigation } from "../../test-utils.js";
import { Download } from "../../../src/plugins/index.js";
import { LightboxExternalProps } from "../../../src/index.js";

function renderLightbox(props?: LightboxExternalProps) {
  return render(lightbox({ plugins: [Download], ...props }));
}

describe("Download", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the download button", () => {
    const download = vi.fn();

    renderLightbox({ slides: [{ src: "image1" }, { src: "image2" }], on: { download } });

    expect(screen.queryByLabelText("Download")).toBeInTheDocument();

    clickButton("Download");

    expect(download).toHaveBeenCalled();
  });

  it("doesn't crash with empty slides", () => {
    renderLightbox();

    expectLightboxToBeOpen();
  });

  it("supports custom download button", () => {
    const buttonDownload = vi.fn();

    renderLightbox({ render: { buttonDownload } });

    expect(buttonDownload).toHaveBeenCalled();
  });

  it("supports custom download function", () => {
    const download = vi.fn();

    renderLightbox({ slides: [{ src: "image", download: true }], download: { download } });

    clickButton("Download");

    expect(download).toHaveBeenCalled();
  });

  it("ignores unsafe slide URLs", () => {
    const hrefs = mockNavigation();
    const download = vi.fn();

    renderLightbox({ slides: [{ src: "javascript:alert(1)" }], on: { download } });

    clickButton("Download");

    expect(download).toHaveBeenCalled();
    expect(hrefs).toEqual([]);
  });

  it("ignores unsafe slide download URLs", () => {
    const hrefs = mockNavigation();

    renderLightbox({ slides: [{ src: "image.jpg", download: "javascript:alert(1)" }] });

    clickButton("Download");

    expect(hrefs).toEqual([]);
  });
});
