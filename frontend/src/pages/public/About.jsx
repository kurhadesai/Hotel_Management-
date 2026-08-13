import React, { useEffect, useState } from "react";
import { publicService } from "../../services/publicService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

export default function About() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getAboutSummary()
      .then(setData)
      .catch(() => setError("Could not load the About page content."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  if (loading) return <Loader label="Loading" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  const aboutUs = data.aboutUs?.[0];

  return (
    <div className="pt-32">
      <section className="max-w-5xl mx-auto px-6 text-center mb-20">
        <span className="section-label">Our story</span>
        <h1 className="font-display text-5xl text-forest-800 mb-6">{aboutUs?.heading || "About Sona Hotel"}</h1>
        <p className="text-forest-600 leading-relaxed max-w-3xl mx-auto">
          {aboutUs?.details || "A place built on comfort, care and timeless hospitality."}
        </p>
      </section>

      {data.services?.length > 0 && (
        <section className="bg-sage/40 py-20 mb-20">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="font-display text-3xl text-forest-800 text-center mb-10">What We Provide</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {data.services.map((s) => (
                <span key={s.id} className="bg-white px-6 py-3 text-sm font-medium text-forest-700 shadow-sm">
                  {s.heading}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.restaurants?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 mb-20">
          <div className="text-center mb-14">
            <span className="section-label">Dining</span>
            <h2 className="font-display text-4xl text-forest-800">Restaurant & Events</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {data.restaurants.map((r) => (
              <div key={r.id} className="relative overflow-hidden group">
                {r.image && (
                  <img src={resolveImage(r.image)} alt={r.heading} className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 to-transparent flex items-end p-6">
                  <h3 className="font-display text-2xl text-ivory">{r.heading}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.video?.length > 0 && (
        <section className="bg-forest-800 py-20 mb-20">
          <div className="max-w-5xl mx-auto px-6 text-center text-ivory">
            {data.video.map((v) => (
              <div key={v.id} className="mb-10 last:mb-0">
                <h3 className="font-display text-2xl mb-2">{v.title}</h3>
                <p className="text-ivory/70 mb-4 max-w-xl mx-auto">{v.details}</p>
                {v.link && (
                  <a
                    href={v.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold"
                  >
                    Watch Video
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.gallery?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 mb-24">
          <div className="text-center mb-14">
            <span className="section-label">A glimpse inside</span>
            <h2 className="font-display text-4xl text-forest-800">Gallery</h2>
          </div>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {data.gallery.map((g) => (
              <div key={g.id} className="break-inside-avoid overflow-hidden">
                {g.image && <img src={resolveImage(g.image)} alt={g.heading} className="w-full object-cover" />}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
