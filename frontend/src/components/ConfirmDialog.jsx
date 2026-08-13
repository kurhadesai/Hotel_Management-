import React from "react";

export default function ConfirmDialog({ open, title = "Are you sure?", message, onConfirm, onCancel, busy }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white max-w-sm w-full p-6 shadow-soft">
        <p className="font-display text-xl text-forest-800 mb-2">{title}</p>
        <p className="text-sm text-forest-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-outline" disabled={busy}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 text-sm font-semibold tracking-wide uppercase hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
