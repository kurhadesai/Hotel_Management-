import React, { useEffect, useState } from "react";
import { publicService } from "../../services/publicService";
import { resolveImage } from "../../services/api";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    setError("");
    publicService
      .getBlogEvents()
      .then(setPosts)
      .catch(() => setError("Could not load blog posts."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 text-center mb-16">
        <span className="section-label">News & happenings</span>
        <h1 className="font-display text-5xl text-forest-800">Blog & Events</h1>
      </div>

      {loading && <Loader label="Loading posts" />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.length === 0 && <p className="col-span-full text-center text-forest-400">No posts yet.</p>}
          {posts.map((post) => (
            <article key={post.id} className="bg-white shadow-sm overflow-hidden hover:shadow-soft transition-shadow">
              {post.image && (
                <img src={resolveImage(post.image)} alt={post.title} className="w-full aspect-[4/3] object-cover" />
              )}
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-gold-600 mb-2">{post.date}</p>
                <h2 className="font-display text-xl text-forest-800 mb-2">{post.title}</h2>
                <p className="text-sm text-forest-500">{post.heading}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
