import React from "react";

export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-forest-700">
      <div className="w-10 h-10 border-2 border-forest-200 border-t-gold-500 rounded-full animate-spin" />
      <p className="text-sm tracking-wide uppercase text-forest-500">{label}&hellip;</p>
    </div>
  );
}
