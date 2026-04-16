"use client";

import { useEffect, useState } from "react";

export const metadata = {
  title: "Admin — Inquiries",
  robots: { index: false, follow: false },
};

type Inquiry = {
  _id?: string;
  name?: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: string | Date;
};

export default function AdminInquiriesClient() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [error, setError] = useState<string | null>(null);

  function getPwd() {
    return sessionStorage.getItem("admin_pwd") || "";
  }

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const params = q ? `?q=${encodeURIComponent(q)}` : "";
      const res = await fetch(`/api/admin/inquiries${params}`, {
        headers: { "x-admin-password": getPwd() },
      });
      if (!res.ok) {
        if (res.status === 403) setError("Access denied. Check admin password.");
        else setError("Failed to load inquiries.");
        setInquiries([]);
        return;
      }
      const data = await res.json();
      setInquiries(data.inquiries || []);
    } catch (err) {
      setError("Network error while fetching inquiries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    try {
      const res = await fetch(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { "x-admin-password": getPwd() },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        alert("Failed to delete inquiry.");
        return;
      }
      setInquiries((cur) => cur.filter((c) => String(c._id) !== String(id)));
    } catch (err) {
      alert("Network error while deleting inquiry.");
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-50">Inquiries</h1>
          <p className="mt-1 text-sm text-slate-400">All travel queries submitted by visitors.</p>
        </div>
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search phone/email/message"
            className="rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs text-slate-100 outline-none"
          />
          <button
            onClick={() => load()}
            className="rounded-full bg-[#3b82f6] px-4 py-2 text-xs font-semibold text-white"
          >
            Search
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-lg">
        {loading ? (
          <div className="p-6 text-slate-300">Loading…</div>
        ) : error ? (
          <div className="p-6 text-rose-400">{error}</div>
        ) : (
          <table className="min-w-full text-left text-xs text-slate-300">
            <thead className="bg-white/5 text-[11px] uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3"> </th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inq) => (
                <tr key={String(inq._id)} className="border-t border-white/5">
                  <td className="px-4 py-3 text-slate-100">{inq.name || "-"}</td>
                  <td className="px-4 py-3">{inq.phone}</td>
                  <td className="px-4 py-3">{inq.email || "-"}</td>
                  <td className="px-4 py-3 text-slate-300">
                    {inq.message.length > 120 ? `${inq.message.slice(0, 120)}…` : inq.message}
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    {inq.createdAt ? new Date(inq.createdAt).toLocaleString() : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(String(inq._id))}
                      className="rounded-full bg-rose-500 px-3 py-1 text-xs text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan={6}>
                    No inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}


