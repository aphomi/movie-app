"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const links = [
    { name: "Home", href: "/home"},
    { name: "Login", href: "/login" },
    { name: "Signup", href: "/signup" },
    
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query)}`);
      setQuery("");
    }
  };

  return (
    <header className="bg-black shadow-md">
      <nav className="container mx-auto flex justify-between items-center px-6 py-4">

        <Link href="/" className="text-2xl font-bold text-blue-400">
          🎬 HD-Stream
        </Link>

        <ul className="flex gap-7 items-center">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`hover:text-white transition ${
                  pathname === link.href ? "text-white font-semibold" : "text-blue-400"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}

          <li>
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="px-8 py-1 rounded-l-md bg-slate-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              
            </form>
          </li>
        </ul>
      </nav>
    </header>
  );
}
