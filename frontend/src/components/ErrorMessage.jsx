import React from "react";

export default function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="max-w-md mx-auto text-center py-16 px-6">
      <p className="text-forest-800 font-semibold mb-2">We hit a snag</p>
      <p className="text-sm text-forest-500 mb-6">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline">
          Try again
        </button>
      )}
    </div>
  );
}
