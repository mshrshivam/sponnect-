"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const metadata = {
  title: "Admin — Sponnect Exploration",
  robots: { index: false, follow: false },
};

export default function AdminEntry() {
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setChecking(true);
    setError(null);
    // store in session and try fetching inquiries to validate
    try {
      sessionStorage.setItem("admin_pwd", password);
      // try a quick fetch
      const res = await fetch("/api/admin/inquiries", {
        headers: { "x-admin-password": password },
      });
      if (!res.ok) {
        sessionStorage.removeItem("admin_pwd");
        setError("Invalid password or access denied.");
        return;
      }
      router.push("/admin/inquiries");
    } catch (err) {
      setError("Network error while verifying password.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-white/10 bg-[#1a1c20] p-6 shadow-lg">
        <h1 className="text-lg font-semibold text-slate-50">Admin dashboard</h1>
        <p className="mt-2 text-sm text-slate-300">Enter the admin password to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-lg border border-white/10 bg-[#141518] px-3 py-2 text-sm text-slate-100 outline-none"
          />
          <button
            className="rounded-full bg-[#3b82f6] px-4 py-2 text-xs font-semibold text-white"
            disabled={checking || password.length === 0}
          >
            {checking ? "Checking…" : "Enter"}
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
      </div>
    </div>
  );
}



