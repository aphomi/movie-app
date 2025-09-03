"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (!form.email || !form.password) {
        throw new Error("All fields are required");
      }
      localStorage.setItem("user", JSON.stringify(form));
      router.push("/");
    } catch (err: unknown) {
  if (err instanceof Error) {
    setError(err.message);
  } else {
    setError("Something went wrong");
  }
} finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-slate-900/90 rounded-2xl shadow-lg p-6 border border-blue-800/40">
        <h1 className="text-3xl font-bold text-blue-400">Sign Up</h1>
        <p className="text-gray-400 text-sm mt-1">Create your account</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm mb-1 text-blue-300">Name</label>
            <input
              type="text"
              name="name"
              placeholder="enter your name"
              required
              value={form.name}
              onChange={onChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-blue-300">Email</label>
            <input
              type="email"
              name="email"
              placeholder="enter your email"
              required
              value={form.email}
              onChange={onChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-blue-300">Password</label>
            <input
              type="password"
              name="password"
              placeholder="enter your password"
              required
              value={form.password}
              onChange={onChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400 bg-red-400/10 border border-red-500/40 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-500 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
