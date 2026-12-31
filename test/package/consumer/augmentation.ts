import type { GenericSlide, Labels, Slide } from "yet-another-react-lightbox";

declare module "yet-another-react-lightbox" {
  interface CustomSlide extends GenericSlide {
    type: "custom-slide";
    content: string;
  }

  interface SlideTypes {
    "custom-slide": CustomSlide;
  }

  interface Labels {
    "Custom label"?: string;
  }
}

export const slides: Slide[] = [{ src: "image.jpg" }, { type: "custom-slide", content: "content" }];

export const label: keyof Labels = "Custom label";

// @ts-expect-error - missing content
export const missingContent: Slide = { type: "custom-slide" };
