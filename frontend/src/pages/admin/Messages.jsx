import React, { useEffect, useState, useCallback } from "react";
import { messagesService } from "../../services/publicService";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function Messages() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    messagesService
      .getAll()
      .then(setItems)
      .catch(() => setError("Could not load enquiries."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await messagesService.remove(deleteTarget.id);
      setDeleteTarget(null);
      load();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl text-forest-800 mb-2">Contact Enquiries</h1>
      <p className="text-forest-500 mb-8">Messages submitted through the public contact form.</p>

      {loading && <Loader label="Loading enquiries" />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div className="space-y-4">
          {items.length === 0 && <p className="text-forest-400">No enquiries yet.</p>}
          {items.map((item) => (
            <div key={item.id} className="admin-card p-5 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <p className="font-semibold text-forest-800">{item.name} <span className="text-forest-400 font-normal">— {item.email}</span></p>
                <p className="text-sm text-forest-600 mt-2 max-w-xl">{item.message}</p>
              </div>
              <button onClick={() => setDeleteTarget(item)} className="text-red-600 hover:text-red-700 text-sm font-medium whitespace-nowrap">
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Remove the message from "${deleteTarget?.name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={deleting}
      />
    </div>
  );
}
