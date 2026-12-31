import * as React from "react";

import {
  type CaptionsRef,
  type ControllerRef,
  type FullscreenRef,
  ImageSlide,
  isImageSlide,
  Lightbox,
  type LightboxExternalProps,
  type RenderThumbnailProps,
  type RotateRef,
  type Slide,
  type SlideImage,
  type SlideshowRef,
  type SlideVideo,
  type ThumbnailsRef,
  useSlideRotation,
  type ZoomRef,
} from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Download from "yet-another-react-lightbox/plugins/download";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Inline from "yet-another-react-lightbox/plugins/inline";
import Rotate from "yet-another-react-lightbox/plugins/rotate";
import Share from "yet-another-react-lightbox/plugins/share";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

/** `any` accepts everything, so a type that degrades to it would go unnoticed. */
type NotAny<T> = 0 extends 1 & T ? never : true;

export const typesResolved: [
  NotAny<LightboxExternalProps>,
  NotAny<Slide>,
  NotAny<SlideImage>,
  NotAny<SlideVideo>,
  NotAny<CaptionsRef>,
  NotAny<ControllerRef>,
  NotAny<FullscreenRef>,
  NotAny<RotateRef>,
  NotAny<SlideshowRef>,
  NotAny<ThumbnailsRef>,
  NotAny<ZoomRef>,
] = [true, true, true, true, true, true, true, true, true, true, true];

export const valuesResolved: [
  NotAny<typeof Lightbox>,
  NotAny<typeof ImageSlide>,
  NotAny<typeof useSlideRotation>,
  NotAny<typeof Captions>,
  NotAny<typeof Counter>,
  NotAny<typeof Download>,
  NotAny<typeof Fullscreen>,
  NotAny<typeof Inline>,
  NotAny<typeof Rotate>,
  NotAny<typeof Share>,
  NotAny<typeof Slideshow>,
  NotAny<typeof Thumbnails>,
  NotAny<typeof Video>,
  NotAny<typeof Zoom>,
] = [true, true, true, true, true, true, true, true, true, true, true, true, true, true];

const slides = [
  {
    src: "image.jpg",
    title: "Title",
    description: "Description",
    rotation: 90,
    download: {
      url: "image.jpg",
      filename: "image01.jpg",
    },
    share: {
      url: "image.jpg",
      text: "text",
      title: "title",
    },
  },
];

function Thumbnail({ slide, rect, render, imageFit }: RenderThumbnailProps) {
  const rotation = useSlideRotation(slide);

  return isImageSlide(slide) ? (
    <ImageSlide slide={slide} rect={rect} render={render} imageFit={imageFit} rotation={rotation} />
  ) : null;
}

function log(...values: unknown[]) {
  return values;
}

export default function App() {
  const [open, setOpen] = React.useState(false);

  const captionsRef = React.useRef<CaptionsRef>(null);
  const fullscreenRef = React.useRef<FullscreenRef>(null);
  const rotateRef = React.useRef<RotateRef>(null);
  const slideshowRef = React.useRef<SlideshowRef>(null);
  const thumbnailsRef = React.useRef<ThumbnailsRef>(null);
  const zoomRef = React.useRef<ZoomRef>(null);

  return (
    <main>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        plugins={[Captions, Counter, Download, Fullscreen, Rotate, Share, Slideshow, Thumbnails, Video, Zoom]}
        captions={{
          ref: captionsRef,
          hidden: true,
          showToggle: true,
          descriptionMaxLines: 3,
          descriptionTextAlign: "start",
        }}
        counter={{ separator: "of" }}
        download={{
          download: ({ slide, saveAs }) => {
            log("download", slide, saveAs);
          },
        }}
        fullscreen={{ ref: fullscreenRef }}
        rotate={{ ref: rotateRef, buttons: "both" }}
        share={{
          share: ({ slide }) => {
            log("share", slide);
          },
        }}
        slideshow={{ ref: slideshowRef, autoplay: false, delay: 5000 }}
        thumbnails={{
          ref: thumbnailsRef,
          width: 120,
          height: 80,
          position: "bottom",
          border: 1,
          borderColor: "blue",
          borderStyle: "dashed",
          borderRadius: 4,
          padding: 4,
          gap: 16,
          imageFit: "contain",
          vignette: true,
          hidden: true,
          showToggle: true,
        }}
        video={{
          autoPlay: false,
          playsInline: true,
        }}
        zoom={{
          ref: zoomRef,
          maxZoomPixelRatio: 1,
          zoomInMultiplier: 2,
          doubleTapDelay: 300,
          doubleClickDelay: 500,
          doubleClickMaxStops: 2,
          keyboardMoveDistance: 50,
          wheelZoomDistanceFactor: 100,
          pinchZoomDistanceFactor: 100,
          scrollToZoom: false,
          supports: ["video"],
          maxZoom: (slide) => (slide.type === "video" ? 4 : undefined),
        }}
        toolbar={{
          buttons: [
            <button key="custom" type="button" className="yarl__button">
              Custom
            </button>,
            "rotate",
            "close",
          ],
        }}
        carousel={{
          finite: false,
          preload: 2,
          padding: "16px",
          spacing: "30%",
          imageFit: "contain",
        }}
        animation={{
          fade: 250,
          swipe: 500,
          easing: { fade: "ease", swipe: "ease-out", navigation: "ease-in-out" },
        }}
        render={{
          buttonCaptions: ({ visible, show, hide }) => (
            <button type="button" className="yarl__button" onClick={() => (visible ? hide : show)?.()}>
              Captions
            </button>
          ),
          iconCaptionsHidden: () => null,
          iconCaptionsVisible: () => null,
          iconDownload: () => null,
          buttonDownload: () => (
            <button type="button" className="yarl__button">
              Download
            </button>
          ),
          buttonFullscreen: ({ fullscreen, disabled, enter, exit }) => (
            <button
              type="button"
              className="yarl__button"
              disabled={disabled}
              onClick={() => (fullscreen ? exit : enter)?.()}
            >
              Fullscreen
            </button>
          ),
          iconEnterFullscreen: () => null,
          iconExitFullscreen: () => null,
          buttonRotate: ({ rotation, disabled, rotateClockwise, rotateCounterClockwise }) => (
            <>
              <button type="button" className="yarl__button" disabled={disabled} onClick={rotateCounterClockwise}>
                Rotate counterclockwise
              </button>
              <button type="button" className="yarl__button" disabled={disabled} onClick={rotateClockwise}>
                Rotate clockwise ({rotation})
              </button>
            </>
          ),
          iconRotateClockwise: () => null,
          iconRotateCounterClockwise: () => null,
          buttonShare: () => (
            <button type="button" className="yarl__button">
              Share
            </button>
          ),
          iconShare: () => null,
          buttonSlideshow: ({ playing, disabled, play, pause }) => (
            <button
              type="button"
              className="yarl__button"
              disabled={disabled}
              onClick={() => (playing ? pause : play)()}
            >
              Slideshow
            </button>
          ),
          iconSlideshowPlay: () => null,
          iconSlideshowPause: () => null,
          thumbnail: (props) => <Thumbnail {...props} />,
          iconThumbnailsVisible: () => null,
          iconThumbnailsHidden: () => null,
          buttonThumbnails: ({ visible, show, hide }) => (
            <button type="button" className="yarl__button" onClick={() => (visible ? hide : show)()}>
              Thumbnails
            </button>
          ),
        }}
        on={{
          view: ({ index }) => log("view", index),
          click: ({ index }) => {
            log("click", index);

            const captions = captionsRef.current!;
            (captions.visible ? captions.hide : captions.show)?.();

            const fullscreen = fullscreenRef.current!;
            (fullscreen.fullscreen ? fullscreen.exit : fullscreen.enter)?.();

            const rotate = rotateRef.current!;
            if (!rotate.disabled && rotate.rotation !== 0) {
              rotate.rotateClockwise();
              rotate.rotateCounterClockwise();
            }

            const slideshow = slideshowRef.current!;
            (slideshow.playing ? slideshow.pause : slideshow.play)?.();

            const thumbnails = thumbnailsRef.current!;
            (thumbnails.visible ? thumbnails.hide : thumbnails.show)?.();

            const zoom = zoomRef.current!;
            if (zoom.zoom < zoom.maxZoom) {
              zoom.zoomIn();
              zoom.zoomOut();
            }
          },
          download: ({ index }) => log("download", index),
          rotate: ({ index, rotation }) => log("rotate", index, rotation),
          share: ({ index }) => log("share", index),
          slideshowStart: () => {},
          slideshowStop: () => {},
          zoom: ({ zoom }) => log("zoom", zoom),
        }}
        styles={{
          captionsTitle: { color: "blue" },
          captionsTitleContainer: { top: "10px" },
          captionsDescription: { color: "red" },
          captionsDescriptionContainer: { bottom: "10px" },
          thumbnail: { borderColor: "#eee" },
          thumbnailsTrack: { borderColor: "#eee" },
          thumbnailsContainer: { borderColor: "#eee" },
        }}
        labels={{
          Previous: "Custom Previous",
          Next: "Custom Next",
          Close: "Custom Close",
          Play: "Custom Play",
          Pause: "Custom Pause",
          Share: "Custom Share",
          Download: "Custom Download",
          "Zoom in": "Custom Zoom In",
          "Zoom out": "Custom Zoom Out",
          "Enter Fullscreen": "Custom Enter Fullscreen",
          "Exit Fullscreen": "Custom Exit Fullscreen",
          "Rotate clockwise": "Custom Rotate Clockwise",
          "Rotate counterclockwise": "Custom Rotate Counterclockwise",
          "Show captions": "Custom Show Captions",
          "Hide captions": "Custom Hide Captions",
          "Show thumbnails": "Custom Show thumbnails",
          "Hide thumbnails": "Custom Hide thumbnails",
          // @ts-expect-error - expected error
          "non-existent-label": "non-existent-label",
        }}
      />

      <button type="button" onClick={() => setOpen(true)} style={{ display: "block", margin: "20px auto" }}>
        Open Lightbox
      </button>

      <div style={{ maxWidth: 600, margin: "20px auto" }}>
        <Lightbox slides={slides} plugins={[Inline]} inline={{ style: { aspectRatio: "3 / 2" } }} />
      </div>
    </main>
  );
}

// @ts-expect-error - unknown slide type
export const unknownSlideType: Slide = { type: "unknown", src: "image.jpg" };

// @ts-expect-error - missing video sources
export const missingSources: Slide = { type: "video" };

// @ts-expect-error - unknown prop
export const unknownProp = <Lightbox unknown />;
