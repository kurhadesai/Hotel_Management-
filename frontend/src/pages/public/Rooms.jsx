import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { publicService } from "../../services/publicService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getRooms()
      .then(setRooms)
      .catch(() => setError("Could not load rooms."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 text-center mb-16">
        <span className="section-label">Find your stay</span>
        <h1 className="font-display text-5xl text-forest-800">Our Rooms & Suites</h1>
      </div>

      {loading && <Loader label="Loading rooms" />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.length === 0 && (
            <p className="col-span-full text-center text-forest-400">No rooms available right now.</p>
          )}
          {rooms.map((room) => (
            <Link
              key={room.id}
              to={`/rooms/${room.id}`}
              className="group block bg-white shadow-sm hover:shadow-soft transition-shadow overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                {room.image && (
                  <img
                    src={resolveImage(room.image)}
                    alt={room.heading}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-forest-800 mb-1">{room.heading}</h3>
                <p className="text-gold-600 font-semibold mb-3">₹{room.price} / night</p>
                <p className="text-xs text-forest-500 uppercase tracking-wide">
                  {room.size} · {room.capacity} Guests · {room.bed}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
