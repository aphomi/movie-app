"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  name?: string;
  email: string;
};

type ContentItem = {
  title: string;
  rating: number;
  type: "movie" | "tv";
};

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [category, setCategory] = useState<"movie" | "tv">("movie");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  const moviesAndTV: ContentItem[] = [
  
  { title: "Inception", rating: 9, type: "movie" },
  { title: "Interstellar", rating: 8, type: "movie" },
  { title: "The Dark Knight", rating: 9, type: "movie" },
  { title: "The Matrix", rating: 9, type: "movie" },
  { title: "Parasite", rating: 8, type: "movie" },
  { title: "Avatar", rating: 8, type: "movie" },
  { title: "Joker", rating: 8, type: "movie" },
  { title: "Gladiator", rating: 9, type: "movie" },

  { title: "Attack on Titan", rating: 10, type: "tv" },
  { title: "Game of Thrones", rating: 9, type: "tv" },
  { title: "Stranger Things", rating: 8, type: "tv" },
  { title: "The Witcher", rating: 8, type: "tv" },
  { title: "The Mandalorian", rating: 9, type: "tv" },
  { title: "Friends", rating: 8, type: "tv" },
  { title: "Breaking Bad", rating: 10, type: "tv" },
  { title: "The Office", rating: 9, type: "tv" },
];

  const filteredContent = moviesAndTV.filter((item) => item.type === category);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="flex justify-between items-center px-6 py-4 border-b border-blue-800/40 bg-slate-900/90">
        <h1 className="text-2xl font-bold text-blue-400">🎬 Latest Movies</h1>
        <nav className="flex gap-4 items-center">
          <div className="flex bg-slate-800 rounded-lg overflow-hidden">
            <button
              onClick={() => setCategory("movie")}
              className={`px-4 py-2 text-sm font-medium ${
                category === "movie"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-blue-300"
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => setCategory("tv")}
              className={`px-4 py-2 text-sm font-medium ${
                category === "tv"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-blue-300"
              }`}
            >
              TV Shows
            </button>
          </div>

          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium"
            >
              Login
            </button>
          )}
        </nav>
      </header>

      <section className="text-center py-12">
        <h2 className="text-3xl font-bold">
          Welcome {user ? user.name || user.email : ""} 👋
        </h2>
      </section>

      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-6 pb-12">
        {filteredContent.map((item, index) => (
          <div
            key={index}
            className="rounded-xl overflow-hidden shadow-lg bg-slate-900 border border-slate-800 hover:border-blue-600 transition"
          >
            <div className="aspect-[2/3] bg-slate-800 flex items-center justify-center text-gray-500 text-3xl">
              {item.type === "movie" ? "🎥" : "📺"}
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-blue-300">{item.title}</h3>
              <p className="text-xs text-gray-400">⭐ {item.rating}/10</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
