import * as React from "react";

import Lightbox from "../src";
import Captions from "../src/plugins/captions";
import Counter from "../src/plugins/counter";
import Download from "../src/plugins/download";
import Fullscreen from "../src/plugins/fullscreen";
import Rotate from "../src/plugins/rotate";
import Share from "../src/plugins/share";
import Slideshow from "../src/plugins/slideshow";
import Thumbnails from "../src/plugins/thumbnails";
import Video from "../src/plugins/video";
import Zoom from "../src/plugins/zoom";

import "../src/styles.scss";
import "../src/plugins/counter/counter.scss";
import "../src/plugins/captions/captions.scss";
import "../src/plugins/thumbnails/thumbnails.scss";

import slides from "./slides";

export default function App() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        plugins={[Captions, Counter, Download, Share, Fullscreen, Rotate, Slideshow, Thumbnails, Video, Zoom]}
      />

      <button type="button" className="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Open Lightbox
      </button>
    </>
  );
}
