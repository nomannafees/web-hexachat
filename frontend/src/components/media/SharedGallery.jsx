import { useEffect, useMemo, useRef, useState } from "react";
import { FileText, ImageOff, Link2, Loader2, Play } from "lucide-react";
import api from "../../../lib/api";
import useSharedItems from "./useSharedItems";
import useNearViewport from "./useNearViewport";
import MediaViewer from "./MediaViewer";
import { getBlobUrl } from "./blobCache";

const TABS = [
  { id: "media", label: "Media" },
  { id: "docs", label: "Docs" },
  { id: "links", label: "Links" },
];

const EMPTY = {
  media: "No photos or videos yet",
  docs: "No documents yet",
  links: "No links yet",
};

const secondary = "text-[color:var(--wa-text-secondary)]";

const monthLabel = (date) =>
  new Date(date).toLocaleDateString([], { month: "long", year: "numeric" });
const shortDate = (date) =>
  new Date(date).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });

function groupByMonth(items) {
  const groups = [];
  items.forEach((item) => {
    const label = monthLabel(item.createdAt);
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  });
  return groups;
}

function formatSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function MediaThumb({ item, onOpen }) {
  const ref = useRef(null);
  const near = useNearViewport(ref);
  const isVideo = item.mimeType.startsWith("video/");
  const [src, setSrc] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!near || isVideo) return undefined;
    let cancelled = false;

    getBlobUrl(item.downloadUrl)
      .then((url) => {
        if (!cancelled) setSrc(url);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [near, isVideo, item.downloadUrl]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={item.originalName || (isVideo ? "Video" : "Photo")}
      className="relative aspect-square overflow-hidden bg-[var(--wa-hover)]"
    >
      {src && <img src={src} alt="" className="size-full object-cover" />}
      {failed && (
        <span className="absolute inset-0 grid place-items-center text-[color:var(--wa-icon)]">
          <ImageOff size={22} />
        </span>
      )}
      {isVideo && (
        <span className="absolute inset-0 grid place-items-center bg-black/30 text-white">
          <Play size={26} fill="currentColor" />
        </span>
      )}
    </button>
  );
}

function DocRow({ item }) {
  const [busy, setBusy] = useState(false);

  async function download() {
    setBusy(true);
    try {
      const response = await api.get(item.downloadUrl, { responseType: "blob" });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = item.originalName || "file";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      /* the chat shows its own errors */
    } finally {
      setBusy(false);
    }
  }

  const ext = (item.originalName?.split(".").pop() || "").slice(0, 4).toUpperCase();

  return (
    <button
      type="button"
      onClick={download}
      disabled={busy}
      className="flex w-full items-center gap-4 px-5 py-3 text-left hover:bg-[var(--wa-hover)] disabled:opacity-60"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--wa-hover)] text-[color:var(--wa-icon)]">
        {busy ? <Loader2 size={20} className="animate-spin" /> : <FileText size={22} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px]">{item.originalName || "File"}</span>
        <span className={`block truncate text-[13px] ${secondary}`}>
          {[formatSize(item.size), ext, shortDate(item.createdAt)].filter(Boolean).join(" · ")}
        </span>
      </span>
    </button>
  );
}

function LinkRow({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 px-5 py-3 hover:bg-[var(--wa-hover)]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--wa-hover)] text-[color:var(--wa-icon)]">
        <Link2 size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px]">{hostOf(item.url)}</span>
        <span className="block truncate text-[13px] text-[color:var(--wa-accent)]">{item.url}</span>
        <span className={`block text-[12px] ${secondary}`}>{shortDate(item.createdAt)}</span>
      </span>
    </a>
  );
}

function GalleryTab({ kind, conversationId, wide }) {
  const { items, loading, error, hasMore, loadMore } = useSharedItems({ kind, conversationId });
  const [viewerIndex, setViewerIndex] = useState(-1);
  const groups = useMemo(() => groupByMonth(items), [items]);

  if (!loading && !error && items.length === 0) {
    return <p className={`px-6 py-10 text-center text-[14px] ${secondary}`}>{EMPTY[kind]}</p>;
  }

  const gridClass = wide
    ? "grid-cols-[repeat(auto-fill,minmax(160px,1fr))]"
    : "grid-cols-[repeat(auto-fill,minmax(110px,1fr))]";

  return (
    <div className="pb-6">
      {groups.map((group) => (
        <section key={group.label}>
          <h4 className={`px-5 pb-2 pt-4 text-[14px] ${secondary}`}>{group.label}</h4>

          {kind === "media" ? (
            <div className={`grid gap-[2px] px-[2px] ${gridClass}`}>
              {group.items.map((item) => (
                <MediaThumb key={item.key} item={item} onOpen={() => setViewerIndex(items.indexOf(item))} />
              ))}
            </div>
          ) : kind === "docs" ? (
            group.items.map((item) => <DocRow key={item.key} item={item} />)
          ) : (
            group.items.map((item) => <LinkRow key={item.key} item={item} />)
          )}
        </section>
      ))}

      {error && (
        <p role="alert" className="px-6 py-4 text-center text-[14px] text-[color:var(--wa-danger)]">
          {error}
        </p>
      )}

      {loading && <Loader2 size={22} className={`mx-auto my-6 animate-spin ${secondary}`} />}

      {hasMore && !loading && (
        <button
          type="button"
          onClick={loadMore}
          className="mx-auto mt-4 block rounded-full border border-[color:var(--wa-border)] px-5 py-2 text-sm font-medium text-[color:var(--wa-accent)] hover:bg-[var(--wa-hover)]"
        >
          Load more
        </button>
      )}

      {viewerIndex >= 0 && (
        <MediaViewer items={items} startIndex={viewerIndex} onClose={() => setViewerIndex(-1)} />
      )}
    </div>
  );
}

/** Media / Docs / Links for one chat (conversationId) or for every chat (omit it). */
export default function SharedGallery({ conversationId, wide = false }) {
  const [tab, setTab] = useState("media");

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div role="tablist" className="flex shrink-0 border-b border-[color:var(--wa-border)]">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex-1 border-b-2 py-3 text-[15px] font-medium transition-colors ${
              tab === id
                ? "border-[color:var(--wa-accent)] text-[color:var(--wa-accent)]"
                : `border-transparent hover:bg-[var(--wa-hover)] ${secondary}`
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="whatsapp-scrollbar min-h-0 flex-1 overflow-y-auto">
        <GalleryTab
          key={`${tab}:${conversationId || "all"}`}
          kind={tab}
          conversationId={conversationId}
          wide={wide}
        />
      </div>
    </div>
  );
}