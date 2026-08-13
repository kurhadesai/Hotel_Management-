import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { publicService } from "../../services/publicService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [slide, setSlide] = useState(0);

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getHomeSummary()
      .then(setData)
      .catch(() => setError("Could not reach the hotel server. Please make sure the backend is running."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  useEffect(() => {
    if (!data?.slider?.length) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % data.slider.length), 6000);
    return () => clearInterval(t);
  }, [data]);

  if (loading) return <Loader label="Preparing your stay" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  const currentSlide = data.slider?.[slide];
  const about = data.about?.[0];

  return (
    <div>
      {/* Hero / Slider */}
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-forest-800">
        {currentSlide?.image && (
          <img
            src={resolveImage(currentSlide.image)}
            alt={currentSlide.heading}
            className="absolute inset-0 w-full h-full object-cover opacity-70 transition-opacity duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-forest-900/20" />

        <div className="relative h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center text-ivory">
          <span className="eyebrow text-gold-300 mb-4">Welcome to</span>
          <h1 className="font-display text-5xl md:text-7xl font-semibold leading-tight mb-6">
            {currentSlide?.heading || "Sona Hotel"}
          </h1>
          <p className="max-w-xl text-ivory/80 mb-10">
            {currentSlide?.description || "Modern comfort, timeless hospitality — your home away from home."}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/rooms" className="btn-gold">Explore Rooms</Link>
            <Link to="/contact" className="btn-outline !border-ivory !text-ivory hover:!bg-ivory hover:!text-forest-800">
              Contact Us
            </Link>
          </div>
        </div>

        {data.slider?.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {data.slider.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Show slide ${i + 1}`}
                className={`w-8 h-1 transition-all ${i === slide ? "bg-gold-400" : "bg-ivory/30"}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* About teaser */}
      {about && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            {about.image1 && (
              <img
                src={resolveImage(about.image1)}
                alt=""
                className="w-4/5 object-cover shadow-soft aspect-[4/5]"
              />
            )}
            {about.image2 && (
              <img
                src={resolveImage(about.image2)}
                alt=""
                className="w-3/5 object-cover shadow-soft aspect-square absolute -bottom-10 -right-2 border-4 border-ivory"
              />
            )}
          </div>
          <div>
            <span className="section-label">About the hotel</span>
            <h2 className="font-display text-4xl text-forest-800 mb-6">{about.heading}</h2>
            <p className="text-forest-600 leading-relaxed mb-8">{about.description}</p>
            <Link to="/about" className="btn-primary">Discover More</Link>
          </div>
        </section>
      )}

      {/* Services */}
      {data.services?.length > 0 && (
        <section className="bg-sage/40 py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-14">
              <span className="section-label">What we offer</span>
              <h2 className="font-display text-4xl text-forest-800">Our Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.services.map((s) => (
                <div key={s.id} className="bg-white p-8 text-center shadow-sm hover:shadow-soft transition-shadow">
                  {s.image && (
                    <img src={resolveImage(s.image)} alt="" className="w-14 h-14 object-contain mx-auto mb-5" />
                  )}
                  <h3 className="font-display text-xl text-forest-800 mb-2">{s.heading}</h3>
                  <p className="text-sm text-forest-500 leading-relaxed">{s.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Rooms preview */}
      {data.rooms?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-14">
            <span className="section-label">Comfort & style</span>
            <h2 className="font-display text-4xl text-forest-800">Featured Rooms</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.rooms.slice(0, 3).map((room) => (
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
                    {room.size} · {room.capacity} Guests
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/rooms" className="btn-outline">View All Rooms</Link>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {data.testimonials?.length > 0 && (
        <section className="bg-forest-800 text-ivory py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <span className="eyebrow text-gold-300 mb-6 block">Guest Voices</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
              {data.testimonials.slice(0, 4).map((t) => (
                <div key={t.id}>
                  <p className="text-ivory/80 leading-relaxed italic mb-4">&ldquo;{t.details}&rdquo;</p>
                  <p className="font-display text-gold-300">— {t.heading}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog / Events */}
      {data.blogEvents?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-14">
            <span className="section-label">Stay in the know</span>
            <h2 className="font-display text-4xl text-forest-800">Latest from the Blog</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.blogEvents.slice(0, 3).map((b) => (
              <div key={b.id} className="bg-white shadow-sm overflow-hidden">
                {b.image && (
                  <img src={resolveImage(b.image)} alt={b.title} className="w-full aspect-[4/3] object-cover" />
                )}
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-gold-600 mb-2">{b.date}</p>
                  <h3 className="font-display text-lg text-forest-800 mb-1">{b.title}</h3>
                  <p className="text-sm text-forest-500">{b.heading}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/blog" className="btn-outline">Read More</Link>
          </div>
        </section>
      )}
    </div>
  );
}
