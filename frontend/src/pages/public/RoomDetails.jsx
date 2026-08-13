import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { publicService } from "../../services/publicService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

const emptyBooking = { guestName: "", guestEmail: "", guestPhone: "", checkIn: "", checkOut: "", guests: 1 };

export default function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyBooking);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getRoom(id)
      .then(setRoom)
      .catch(() => setError("This room could not be found."))
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!form.guestName || !form.guestEmail || !form.checkIn || !form.checkOut) {
      setSubmitError("Please fill in your name, email, and check-in / check-out dates.");
      return;
    }

    setSubmitting(true);
    try {
      await publicService.createBooking({ ...form, roomId: room.id });
      setSuccess(true);
      setForm(emptyBooking);
    } catch (err) {
      setSubmitError(err?.response?.data?.message || "Could not submit your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading room" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;
  if (!room) return null;

  const serviceList = (room.services || "").split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Link to="/rooms" className="text-sm text-forest-500 hover:text-gold-600">← Back to all rooms</Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
          <div>
            {room.image && (
              <img src={resolveImage(room.image)} alt={room.heading} className="w-full aspect-[4/3] object-cover shadow-soft" />
            )}
          </div>

          <div>
            <h1 className="font-display text-4xl text-forest-800 mb-3">{room.heading}</h1>
            <p className="text-2xl text-gold-600 font-semibold mb-6">₹{room.price} <span className="text-sm text-forest-500 font-normal">/ night</span></p>

            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="bg-sage/40 py-4">
                <p className="text-xs uppercase text-forest-500 mb-1">Size</p>
                <p className="font-semibold text-forest-800">{room.size}</p>
              </div>
              <div className="bg-sage/40 py-4">
                <p className="text-xs uppercase text-forest-500 mb-1">Capacity</p>
                <p className="font-semibold text-forest-800">{room.capacity}</p>
              </div>
              <div className="bg-sage/40 py-4">
                <p className="text-xs uppercase text-forest-500 mb-1">Bed</p>
                <p className="font-semibold text-forest-800">{room.bed}</p>
              </div>
            </div>

            {serviceList.length > 0 && (
              <div className="mb-8">
                <p className="section-label">Amenities</p>
                <ul className="flex flex-wrap gap-2">
                  {serviceList.map((s) => (
                    <li key={s} className="bg-forest-50 text-forest-700 text-sm px-3 py-1.5">{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Booking form */}
        <div className="max-w-2xl mx-auto mt-20 bg-white shadow-soft p-8 md:p-10">
          <h2 className="font-display text-2xl text-forest-800 mb-6">Book This Room</h2>

          {success ? (
            <div className="bg-forest-50 border border-forest-200 text-forest-800 px-5 py-4">
              Thank you! Your booking request has been received. Our team will contact you shortly to confirm.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">{submitError}</div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label">Full Name *</label>
                  <input name="guestName" value={form.guestName} onChange={handleChange} className="field-input" required />
                </div>
                <div>
                  <label className="field-label">Email *</label>
                  <input type="email" name="guestEmail" value={form.guestEmail} onChange={handleChange} className="field-input" required />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label">Phone</label>
                  <input name="guestPhone" value={form.guestPhone} onChange={handleChange} className="field-input" />
                </div>
                <div>
                  <label className="field-label">Guests</label>
                  <input type="number" min="1" name="guests" value={form.guests} onChange={handleChange} className="field-input" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label">Check-in *</label>
                  <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className="field-input" required />
                </div>
                <div>
                  <label className="field-label">Check-out *</label>
                  <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className="field-input" required />
                </div>
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? "Submitting…" : "Request Booking"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
