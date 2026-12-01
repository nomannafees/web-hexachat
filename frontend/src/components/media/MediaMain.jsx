import { ArrowLeft } from "lucide-react";
import SharedGallery from "./SharedGallery";

export default function MediaMain({ chat, showBack, onBack }) {
  return (
    <section className="flex h-full min-h-0 flex-col bg-[var(--c-surface)] text-[color:var(--wa-text-primary)]">
      <header className="flex h-[65px] shrink-0 items-center gap-4 border-b border-[color:var(--wa-border)] px-5">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="grid size-9 place-items-center rounded-full text-[color:var(--wa-icon)] hover:bg-[var(--wa-hover)]"
          >
            <ArrowLeft size={22} />
          </button>
        )}
        <div className="min-w-0">
          <h2 className="truncate text-[17px] font-medium">{chat ? chat.name : "All chats"}</h2>
          <p className="text-[13px] text-[color:var(--wa-text-secondary)]">Media, links and docs</p>
        </div>
      </header>

      <SharedGallery key={chat?.id || "all"} conversationId={chat?.id} wide />
    </section>
  );
}