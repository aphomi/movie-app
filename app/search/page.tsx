"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-blue-400 mb-6">
        Search Results for: {query}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-lg bg-slate-900 border border-slate-800 hover:border-blue-600 transition"
          >
            <div className="aspect-[2/3] bg-slate-800 flex items-center justify-center text-gray-500">
              Poster
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-blue-300">
                {query} Result {i + 1}
              </h3>
              <p className="text-xs text-gray-400">
                ⭐ {Math.floor(Math.random() * 10)}/10
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-white p-6">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
