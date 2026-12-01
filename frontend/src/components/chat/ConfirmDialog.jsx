import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function ConfirmDialog({ title, message, confirmLabel = "Confirm", busy, onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !busy && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  const button =
    "rounded-full border border-[color:var(--wa-border)] px-4 py-2 text-sm font-medium text-[color:var(--wa-accent)] hover:bg-[var(--wa-menu-hover)] disabled:opacity-50";

  return createPortal(
    <div
      className="fixed inset-0 z-[110] grid place-items-center bg-[var(--wa-overlay)] p-4"
      onMouseDown={() => !busy && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        className="wa-shadow-modal w-full max-w-[400px] rounded-2xl bg-[var(--wa-modal-bg)] p-6"
      >
        <h2 className="mb-2 text-[17px] text-[color:var(--wa-text-primary)]">{title}</h2>
        <p className="mb-5 text-[14px] text-[color:var(--wa-text-secondary)]">{message}</p>
        <div className="flex justify-end gap-2">
          <button type="button" disabled={busy} onClick={onCancel} className={button}>Cancel</button>
          <button type="button" disabled={busy} onClick={onConfirm} className={button}>{confirmLabel}</button>
        </div>
      </div>
    </div>,
    document.body
  );
}