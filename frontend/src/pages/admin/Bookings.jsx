import React, { useEffect, useState, useCallback } from "react";
import { bookingsService } from "../../services/publicService";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import ConfirmDialog from "../../components/ConfirmDialog";

const statusStyles = {
  pending: "bg-gold-100 text-gold-800",
  confirmed: "bg-forest-100 text-forest-800",
  cancelled: "bg-red-100 text-red-700",
};

export default function Bookings() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    bookingsService
      .getAll()
      .then(setItems)
      .catch(() => setError("Could not load bookings."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const changeStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await bookingsService.updateStatus(id, status);
      load();
    } finally {
      setUpdatingId(null);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await bookingsService.remove(deleteTarget.id);
      setDeleteTarget(null);
      load();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl text-forest-800 mb-2">Bookings</h1>
      <p className="text-forest-500 mb-8">Room booking requests submitted by guests.</p>

      {loading && <Loader label="Loading bookings" />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div className="admin-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-forest-50 text-forest-700 text-left">
              <tr>
                <th className="px-4 py-3 font-semibold">Guest</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Check-in</th>
                <th className="px-4 py-3 font-semibold">Check-out</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-forest-400">
                    No bookings yet.
                  </td>
                </tr>
              )}
              {items.map((b) => (
                <tr key={b.id} className="border-t border-forest-100">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-forest-800">{b.guestName}</p>
                    <p className="text-xs text-forest-500">{b.guestEmail}</p>
                  </td>
                  <td className="px-4 py-3">{b.room?.heading || `Room #${b.roomId}`}</td>
                  <td className="px-4 py-3">{b.checkIn}</td>
                  <td className="px-4 py-3">{b.checkOut}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${statusStyles[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <select
                      value={b.status}
                      disabled={updatingId === b.id}
                      onChange={(e) => changeStatus(b.id, e.target.value)}
                      className="border border-forest-200 text-xs px-2 py-1.5 mr-3"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button onClick={() => setDeleteTarget(b)} className="text-red-600 hover:text-red-700 font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Remove the booking for "${deleteTarget?.guestName}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={deleting}
      />
    </div>
  );
}
