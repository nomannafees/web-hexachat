import { useEffect, useState } from "react";
import {
  Ban,
  ChevronRight,
  Eraser,
  Image as ImageIcon,
  Phone,
  ShieldCheck,
  Star,
  Timer,
  UserRound,
  Video,
  X,
} from "lucide-react";
import api from "../../../lib/api";
import PresenceStatus from "./PresenceStatus";
import ContactStarredList from "./ContactStarredList";
import SharedMediaPanel from "./SharedMediaPanel";
const DISAPPEARING_LABELS = { 86400: "24 hours", 604800: "7 days", 7776000: "90 days" };

function ActionButton({ icon: Icon, label, disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex w-24 flex-col items-center gap-1.5 rounded-xl border border-[color:var(--wa-border)] py-3 text-[13px] text-[color:var(--wa-accent)] transition-colors hover:bg-[var(--wa-hover)] disabled:opacity-40"
    >
      <Icon size={22} />
      {label}
    </button>
  );
}

/**
 * Right-hand "Contact info" panel for private chats (same shell as GroupInfoPanel).
 * Render it with key={chat.id} so it starts fresh for every chat.
 */
export default function ContactInfoPanel({   chat,
  onClose,
  onBlock,
  onUnblock,
  onStartCall,
  onJumpToMessage,
  onClearChat,
  onOpenDisappearing, }) {
  const [contact, setContact] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    api
      .get(`/conversations/${chat.id}/contact`)
      .then((response) => {
        if (!cancelled) setContact(response.data.contact);
      })
      .catch((err) => {
        if (!cancelled) setError(err.response?.data?.message || "Couldn't load contact info.");
      });

    return () => {
      cancelled = true;
    };
  }, [chat.id]);

    const [summary, setSummary] = useState(null);
  const [view, setView] = useState("info"); // "info" | "starred | "media""
  const [starredItems, setStarredItems] = useState(null);

  useEffect(() => {
    let cancelled = false;

    api
      .get(`/conversations/${chat.id}/shared`)
      .then((response) => {
        if (!cancelled) setSummary(response.data.summary);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [chat.id]);

  async function openStarred() {
    setView("starred");
    if (starredItems) return;

    try {
      const response = await api.get("/messages/starred");
      const all = response.data.messages || [];
      setStarredItems(
        all.filter((message) => String(message.conversation?._id || message.conversation) === String(chat.id))
      );
    } catch {
      setStarredItems([]);
    }
  }

  const callsBlocked = chat.blockedByMe || chat.blockedByOther;
  const name = contact?.name || chat.name;
  const avatar = contact ? contact.avatar : chat.avatar;
  const about = contact ? contact.about : chat.about;

    if (view === "media") {
    return <SharedMediaPanel chat={chat} onBack={() => setView("info")} />;
  }

  if (view === "starred") {
    return (
      <ContactStarredList
        items={starredItems}
        chat={chat}
        onBack={() => setView("info")}
        onSelect={(id) => onJumpToMessage?.(id)}
      />
    );
  }

  return (
    <aside className="relative z-40 flex h-full w-[380px] shrink-0 flex-col border-l border-[color:var(--wa-border)] bg-[var(--wa-sidebar-bg)] text-[color:var(--wa-text-primary)] max-[1100px]:absolute max-[1100px]:right-0 max-[1100px]:top-0 max-[1100px]:w-[min(380px,100%)] max-[1100px]:shadow-2xl">
      <header className="flex h-[65px] shrink-0 items-center gap-5 border-b border-[color:var(--wa-border)] px-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact info"
          className="grid size-9 place-items-center rounded-full text-[color:var(--wa-icon)] hover:bg-[var(--wa-hover)]"
        >
          <X size={22} />
        </button>
        <h2 className="text-[17px] font-medium">Contact info</h2>
      </header>

      <div className="whatsapp-scrollbar min-h-0 flex-1 overflow-y-auto">
        {/* Photo, name, phone, presence, call buttons */}
        <section className="flex flex-col items-center px-6 pb-6 pt-7">
          {avatar ? (
            <img src={avatar} alt="" className="size-[160px] shrink-0 rounded-full object-cover" />
          ) : (
            <span className="grid size-[160px] shrink-0 place-items-center rounded-full bg-[var(--wa-avatar-neutral-bg)] text-[color:var(--wa-avatar-neutral-fg)]">
              <UserRound size={80} />
            </span>
          )}

          <h3 className="mt-5 max-w-full truncate text-[22px] leading-7">{name}</h3>

          {contact?.phone && (
            <p className="mt-1 text-[16px] text-[color:var(--wa-text-secondary)]">{contact.phone}</p>
          )}

          {!callsBlocked && (
            <PresenceStatus
              userId={chat.userId}
              fallback={{ isOnline: chat.isOnline, lastSeen: chat.lastSeen }}
              className="mt-1 block"
            />
          )}

          <div className="mt-5 flex gap-3">
            <ActionButton
              icon={Phone}
              label="Audio"
              disabled={!onStartCall || callsBlocked}
              onClick={() => onStartCall?.(chat.id, "audio")}
            />
            <ActionButton
              icon={Video}
              label="Video"
              disabled={!onStartCall || callsBlocked}
              onClick={() => onStartCall?.(chat.id, "video")}
            />
          </div>
        </section>

        {/* About */}
        <section className="border-t border-[color:var(--wa-border)] px-6 py-4">
          <h4 className="mb-1 text-[14px] text-[color:var(--wa-text-secondary)]">About</h4>
          <p className="whitespace-pre-wrap break-words text-[16px]">{about || "—"}</p>
        </section>

                {/* Media, links, docs and starred */}
        <section className="border-t border-[color:var(--wa-border)] py-1">
                   <button
            type="button"
            onClick={() => setView("media")}
            className="flex w-full items-center gap-4 px-6 py-3 text-left hover:bg-[var(--wa-hover)]"
          >
            <ImageIcon size={20} className="text-[color:var(--wa-icon)]" />
            <div className="min-w-0 flex-1">
              <p className="text-[16px]">Media, links and docs</p>
              {summary && (
                <p className="text-[13px] text-[color:var(--wa-text-secondary)]">
                  {summary.media} media · {summary.links} links · {summary.docs} docs
                </p>
              )}
            </div>
            {summary && (
              <span className="text-[14px] text-[color:var(--wa-text-secondary)]">
                {summary.media + summary.links + summary.docs}
              </span>
            )}
            <ChevronRight size={18} className="text-[color:var(--wa-icon)]" />
          </button>

          <button
            type="button"
            onClick={openStarred}
            className="flex w-full items-center gap-4 px-6 py-3 text-left hover:bg-[var(--wa-hover)]"
          >
            <Star size={20} className="text-[color:var(--wa-icon)]" />
            <span className="flex-1 text-[16px]">Starred messages</span>
            {summary && (
              <span className="text-[14px] text-[color:var(--wa-text-secondary)]">{summary.starred}</span>
            )}
            <ChevronRight size={18} className="text-[color:var(--wa-icon)]" />
          </button>

          {onOpenDisappearing && (
            <button
              type="button"
              onClick={onOpenDisappearing}
              className="flex w-full items-center gap-4 px-6 py-3 text-left hover:bg-[var(--wa-hover)]"
            >
              <Timer size={20} className="text-[color:var(--wa-icon)]" />
              <span className="flex-1 text-[16px]">Disappearing messages</span>
              <span className="text-[14px] text-[color:var(--wa-text-secondary)]">
                {DISAPPEARING_LABELS[chat.disappearingSeconds] || "Off"}
              </span>
              <ChevronRight size={18} className="text-[color:var(--wa-icon)]" />
            </button>
          )}
        </section>

        {error && (
          <p role="alert" className="border-t border-[color:var(--wa-border)] px-6 py-4 text-[14px] text-[color:var(--wa-danger)]">
            {error}
          </p>
        )}

        {/* Block / unblock */}
        <section className="border-t border-[color:var(--wa-border)] py-2">

          {onClearChat && (
            <button
              type="button"
              onClick={onClearChat}
              className="flex w-full items-center gap-4 px-6 py-3 text-left text-[16px] text-[color:var(--wa-danger)] hover:bg-[var(--wa-hover)]"
            >
              <Eraser size={20} />
              Clear chat
            </button>
          )}

          {chat.blockedByMe ? (
            <button
              type="button"
              onClick={onUnblock}
              className="flex w-full items-center gap-4 px-6 py-3 text-left text-[16px] text-[color:var(--wa-accent)] hover:bg-[var(--wa-hover)]"
            >
              <ShieldCheck size={20} />
              Unblock {name}
            </button>
          ) : (
            <button
              type="button"
              onClick={onBlock}
              className="flex w-full items-center gap-4 px-6 py-3 text-left text-[16px] text-[color:var(--wa-danger)] hover:bg-[var(--wa-hover)]"
            >
              <Ban size={20} />
              Block {name}
            </button>
          )}
        </section>
      </div>
    </aside>
  );
}