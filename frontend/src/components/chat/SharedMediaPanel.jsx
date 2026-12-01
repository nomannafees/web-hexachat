import { ArrowLeft } from "lucide-react";
import SharedGallery from "../media/SharedGallery";

export default function SharedMediaPanel({ chat, onBack }) {
  return (
    <aside className="relative z-40 flex h-full w-[380px] shrink-0 flex-col border-l border-[color:var(--wa-border)] bg-[var(--wa-sidebar-bg)] text-[color:var(--wa-text-primary)] max-[1100px]:absolute max-[1100px]:right-0 max-[1100px]:top-0 max-[1100px]:w-[min(380px,100%)] max-[1100px]:shadow-2xl">
      <header className="flex h-[65px] shrink-0 items-center gap-5 border-b border-[color:var(--wa-border)] px-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="grid size-9 place-items-center rounded-full text-[color:var(--wa-icon)] hover:bg-[var(--wa-hover)]"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="min-w-0">
          <h2 className="text-[17px] font-medium">Media, links and docs</h2>
          <p className="truncate text-[13px] text-[color:var(--wa-text-secondary)]">{chat.name}</p>
        </div>
      </header>

      <SharedGallery conversationId={chat.id} />
    </aside>
  );
}