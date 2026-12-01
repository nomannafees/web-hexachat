import { useEffect } from "react";
import { createPortal } from "react-dom";

const OPTIONS = [
    { seconds: 60, label: "1 minute (test)" },
  { seconds: 86400, label: "24 hours" },
  { seconds: 604800, label: "7 days" },
  { seconds: 7776000, label: "90 days" },
  { seconds: 0, label: "Off" },
];

export default function DisappearingDialog({ current = 0, busy, onSelect, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !busy && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[110] grid place-items-center bg-[var(--wa-overlay)] p-4"
      onMouseDown={() => !busy && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Disappearing messages"
        onMouseDown={(e) => e.stopPropagation()}
        className="wa-shadow-modal w-full max-w-[400px] rounded-2xl bg-[var(--wa-modal-bg)] p-6"
      >
        <h2 className="mb-2 text-[17px] text-[color:var(--wa-text-primary)]">Disappearing messages</h2>
        <p className="mb-4 text-[14px] text-[color:var(--wa-text-secondary)]">
          New messages in this chat will disappear after the time you choose. Existing messages are not affected.
        </p>

        <div className="flex flex-col">
          {OPTIONS.map((o) => (
            <label
              key={o.seconds}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] text-[color:var(--wa-text-primary)] hover:bg-[var(--wa-menu-hover)]"
            >
              <input
                type="radio"
                name="disappearing"
                checked={current === o.seconds}
                disabled={busy}
                onChange={() => onSelect(o.seconds)}
                className="size-4 accent-[var(--wa-accent)]"
              />
              {o.label}
            </label>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="rounded-full border border-[color:var(--wa-border)] px-4 py-2 text-sm font-medium text-[color:var(--wa-accent)] hover:bg-[var(--wa-menu-hover)] disabled:opacity-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}