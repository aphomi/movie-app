"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleViewSite = () => {
    if (search.trim()) {
      router.push(`/search?query=${encodeURIComponent(search)}`);
    } else {
      router.push("/home");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleViewSite();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-7xl font-extrabold mb-12 text-center text-blue-500">
      HD-Stream
      </h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleKeyPress}
        className="px-6 py-4 border border-gray-700 rounded-lg mb-8 w-96 text-xl bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <button
        onClick={handleViewSite}
        className="px-6 py-4 bg-blue-600 text-white rounded-lg text-xl hover:bg-blue-700 transition"
      >
        View Site
      </button>
    </div>
  );
}
