import { ArrowLeft, Star } from "lucide-react";
import { getPreviewLabel } from "../../../lib/messagePreview";

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) : "";

export default function ContactStarredList({ items, chat, onBack, onSelect }) {
  return (
    <aside className="relative z-40 flex h-full w-[380px] shrink-0 flex-col border-l border-[color:var(--wa-border)] bg-[var(--wa-sidebar-bg)] text-[color:var(--wa-text-primary)] max-[1100px]:absolute max-[1100px]:right-0 max-[1100px]:top-0 max-[1100px]:w-[min(380px,100%)] max-[1100px]:shadow-2xl">
      <header className="flex h-[65px] shrink-0 items-center gap-5 border-b border-[color:var(--wa-border)] px-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to contact info"
          className="grid size-9 place-items-center rounded-full text-[color:var(--wa-icon)] hover:bg-[var(--wa-hover)]"
        >
          <ArrowLeft size={22} />
        </button>
        <h2 className="text-[17px] font-medium">Starred messages</h2>
      </header>

      <div className="whatsapp-scrollbar min-h-0 flex-1 overflow-y-auto">
        {items === null ? (
          <p className="px-6 py-8 text-center text-[14px] text-[color:var(--wa-text-secondary)]">Loading…</p>
        ) : items.length === 0 ? (
          <p className="px-6 py-8 text-center text-[14px] text-[color:var(--wa-text-secondary)]">
            No starred messages in this chat
          </p>
        ) : (
          items.map((message) => {
            const senderId = String(message.sender?._id || message.sender || "");
            const author = senderId === String(chat.userId) ? chat.name : "You";
            const id = message._id || message.id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                className="flex w-full flex-col gap-0.5 border-b border-[color:var(--wa-border)] px-6 py-3 text-left hover:bg-[var(--wa-hover)]"
              >
                <span className="flex items-center justify-between text-[13px] text-[color:var(--wa-text-secondary)]">
                  <span className="truncate">{author}</span>
                  <span className="flex shrink-0 items-center gap-1">
                    {formatDate(message.createdAt)}
                    <Star size={12} className="fill-current" />
                  </span>
                </span>
                <span className="truncate text-[15px]">
                  {getPreviewLabel({
                    text: message.text,
                    type: message.type,
                    fileName: message.attachments?.[0]?.originalName,
                  })}
                </span>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}