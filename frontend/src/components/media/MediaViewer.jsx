import { useEffect, useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Download from "yet-another-react-lightbox/plugins/download";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Video from "yet-another-react-lightbox/plugins/video";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { getBlobUrl } from "./blobCache";

// Transparent pixel shown while a file is still downloading.
const PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function MediaViewer({ items, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);
  const [urls, setUrls] = useState({});

  useEffect(() => {
    let cancelled = false;

    [current, current + 1, current - 1].forEach((index) => {
      const item = items[index];
      if (!item) return;

      getBlobUrl(item.downloadUrl)
        .then((src) => {
          if (!cancelled) setUrls((prev) => (prev[item.key] ? prev : { ...prev, [item.key]: src }));
        })
        .catch(() => {});
    });

    return () => {
      cancelled = true;
    };
  }, [current, items]);

  const slides = useMemo(
    () =>
      items.map((item) => {
        const src = urls[item.key];
        if (!src) return { src: PLACEHOLDER, alt: "Loading…" };

        const download = { url: src, filename: item.originalName || "download" };

        return item.mimeType.startsWith("video/")
          ? { type: "video", sources: [{ src, type: item.mimeType.split(";")[0] }], download }
          : { src, alt: item.originalName || "Photo", download };
      }),
    [items, urls]
  );

  return (
    <Lightbox
      open
      index={current}
      close={onClose}
      slides={slides}
      on={{ view: ({ index }) => setCurrent(index) }}
      plugins={slides.length > 1 ? [Video, Download, Zoom, Counter] : [Video, Download, Zoom]}
      video={{ controls: true, playsInline: true, autoPlay: true }}
      carousel={{ finite: true }}
      controller={{ closeOnBackdropClick: true }}
    />
  );
}