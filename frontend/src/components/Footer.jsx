import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { resources } from "../services/resourceService";

export default function Footer() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    resources.info
      .getAll()
      .then((rows) => setInfo(rows && rows[0]))
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-forest-800 text-ivory/90">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <p className="font-display text-2xl font-semibold text-ivory mb-3">Sona Hotel</p>
          <p className="text-sm text-ivory/70 leading-relaxed">
            {info?.details || "Modern comfort, timeless hospitality — your home away from home."}
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-300 mb-4">Explore</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            <li><Link to="/" className="hover:text-gold-300">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold-300">About</Link></li>
            <li><Link to="/rooms" className="hover:text-gold-300">Rooms</Link></li>
            <li><Link to="/blog" className="hover:text-gold-300">Blog & Events</Link></li>
            <li><Link to="/contact" className="hover:text-gold-300">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-300 mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            {info?.address && <li>{info.address}</li>}
            {info?.mobile && <li>{info.mobile}</li>}
            {info?.email && <li>{info.email}</li>}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-300 mb-4">Admin</p>
          <Link to="/admin/login" className="text-sm text-ivory/80 hover:text-gold-300">
            Staff Login →
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-6 text-center text-xs text-ivory/50">
        &copy; {new Date().getFullYear()} Sona Hotel. All rights reserved.
      </div>
    </footer>
  );
}
