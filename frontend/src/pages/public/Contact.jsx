import React, { useEffect, useState } from "react";
import { publicService } from "../../services/publicService";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getContactSummary()
      .then(setData)
      .catch(() => setError("Could not load contact information."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!form.name || !form.email || !form.message) {
      setSubmitError("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      await publicService.sendContactMessage(form);
      setSuccess(true);
      setForm(emptyForm);
    } catch (err) {
      setSubmitError(err?.response?.data?.message || "Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  const info = data?.info?.[0];
  const map = data?.map?.[0];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 text-center mb-16">
        <span className="section-label">We'd love to hear from you</span>
        <h1 className="font-display text-5xl text-forest-800">Get In Touch</h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="bg-sage/40 p-6">
              <p className="text-xs uppercase text-forest-500 mb-1">Address</p>
              <p className="text-forest-800 text-sm">{info?.address || "—"}</p>
            </div>
            <div className="bg-sage/40 p-6">
              <p className="text-xs uppercase text-forest-500 mb-1">Phone</p>
              <p className="text-forest-800 text-sm">{info?.mobile || "—"}</p>
            </div>
            <div className="bg-sage/40 p-6">
              <p className="text-xs uppercase text-forest-500 mb-1">Email</p>
              <p className="text-forest-800 text-sm break-all">{info?.email || "—"}</p>
            </div>
          </div>

          {map?.link && (
            <div className="aspect-video w-full overflow-hidden shadow-soft">
              <iframe
                src={map.link}
                title="Hotel location map"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>

        <div className="bg-white shadow-soft p-8 md:p-10">
          <h2 className="font-display text-2xl text-forest-800 mb-6">Send a Message</h2>

          {success ? (
            <div className="bg-forest-50 border border-forest-200 text-forest-800 px-5 py-4">
              Thanks for reaching out! We'll get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">{submitError}</div>
              )}
              <div>
                <label className="field-label">Your Name *</label>
                <input name="name" value={form.name} onChange={handleChange} className="field-input" required />
              </div>
              <div>
                <label className="field-label">Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} className="field-input" required />
              </div>
              <div>
                <label className="field-label">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} className="field-input" required />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
