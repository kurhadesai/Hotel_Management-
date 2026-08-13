import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { resources } from "../../services/resourceService";
import { messagesService, bookingsService } from "../../services/publicService";
import Loader from "../../components/Loader";

const tiles = [
  { key: "rooms", label: "Rooms", slug: "rooms" },
  { key: "sliders", label: "Slider Items", slug: "sliders" },
  { key: "services", label: "Services", slug: "services" },
  { key: "testimonials", label: "Testimonials", slug: "testimonials" },
  { key: "blogEvents", label: "Blog & Events", slug: "blog-events" },
  { key: "gallery", label: "Gallery Items", slug: "gallery" },
];

export default function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [messageCount, setMessageCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      resources.rooms.getAll(),
      resources.sliders.getAll(),
      resources.services.getAll(),
      resources.testimonials.getAll(),
      resources.blogEvents.getAll(),
      resources.gallery.getAll(),
      messagesService.getAll().catch(() => []),
      bookingsService.getAll().catch(() => []),
    ])
      .then(([rooms, sliders, services, testimonials, blogEvents, gallery, messages, bookings]) => {
        setCounts({ rooms, sliders, services, testimonials, blogEvents, gallery });
        setMessageCount(messages.length);
        setBookingCount(bookings.length);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard" />;

  return (
    <div>
      <h1 className="font-display text-3xl text-forest-800 mb-2">Dashboard</h1>
      <p className="text-forest-500 mb-8">A quick overview of your hotel's content.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {tiles.map((tile) => (
          <Link
            key={tile.key}
            to={`/admin/${tile.slug}`}
            className="admin-card p-6 hover:border-gold-400 transition-colors"
          >
            <p className="text-3xl font-display font-semibold text-forest-800">
              {counts?.[tile.key]?.length ?? 0}
            </p>
            <p className="text-sm text-forest-500 mt-1">{tile.label}</p>
          </Link>
        ))}

        <Link to="/admin/bookings" className="admin-card p-6 hover:border-gold-400 transition-colors bg-gold-50">
          <p className="text-3xl font-display font-semibold text-forest-800">{bookingCount}</p>
          <p className="text-sm text-forest-500 mt-1">Bookings</p>
        </Link>

        <Link to="/admin/messages" className="admin-card p-6 hover:border-gold-400 transition-colors bg-gold-50">
          <p className="text-3xl font-display font-semibold text-forest-800">{messageCount}</p>
          <p className="text-sm text-forest-500 mt-1">Enquiries</p>
        </Link>
      </div>

      <div className="admin-card p-6">
        <p className="font-display text-xl text-forest-800 mb-2">Getting started</p>
        <p className="text-sm text-forest-600 leading-relaxed">
          Use the sidebar to manage every part of your public website — the home page slider, rooms,
          services, gallery, blog posts, contact details, and more. Changes you save here appear on the
          live site immediately.
        </p>
      </div>
    </div>
  );
}
