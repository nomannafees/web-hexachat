import { Images, UserRound, Users } from "lucide-react";

function Row({ active, onClick, avatar, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--wa-hover)] ${
        active ? "bg-[var(--wa-hover)]" : ""
      }`}
    >
      {avatar ? (
        <img src={avatar} alt="" className="size-10 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--wa-avatar-neutral-bg)] text-[color:var(--wa-avatar-neutral-fg)]">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate text-[16px]">{label}</span>
    </button>
  );
}

export default function MediaSidebar({ chats = [], selectedId, onSelect }) {
  return (
    <div className="flex h-full min-h-0 flex-col border-r border-[color:var(--wa-border)] bg-[var(--wa-sidebar-bg)] text-[color:var(--wa-text-primary)]">
      <header className="flex h-[65px] shrink-0 items-center px-5">
        <h1 className="text-[22px] font-bold">Media</h1>
      </header>

      <div className="whatsapp-scrollbar min-h-0 flex-1 overflow-y-auto">
        <Row active={!selectedId} onClick={() => onSelect(null)} icon={<Images size={20} />} label="All chats" />

        {chats.map((chat) => (
          <Row
            key={chat.id}
            active={selectedId === chat.id}
            onClick={() => onSelect(chat.id)}
            avatar={chat.avatar}
            icon={chat.type === "group" ? <Users size={20} /> : <UserRound size={20} />}
            label={chat.name}
          />
        ))}
      </div>
    </div>
  );
}