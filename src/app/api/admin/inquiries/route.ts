import { NextRequest, NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import type { Inquiry } from "@/types/models";
import fs from "fs";
import path from "path";

function isAdminAuthorized(req: NextRequest) {
  const pwd = process.env.ADMIN_PASSWORD;
  if (!pwd) return true; // if no admin password is set, allow access (explicit choice)
  const header = req.headers.get("x-admin-password") || "";
  return header === pwd;
}

async function readLocalInquiries(): Promise<Inquiry[]> {
  const file = path.resolve(process.cwd(), "data", "inquiries.json");
  try {
    const raw = await fs.promises.readFile(file, "utf-8");
    return JSON.parse(raw || "[]");
  } catch {
    return [];
  }
}

async function writeLocalInquiries(list: Inquiry[]) {
  const dir = path.resolve(process.cwd(), "data");
  await fs.promises.mkdir(dir, { recursive: true });
  const file = path.join(dir, "inquiries.json");
  await fs.promises.writeFile(file, JSON.stringify(list, null, 2), "utf-8");
}

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const q = req.nextUrl.searchParams.get("q")?.trim() || "";

  try {
    const col = await getCollection<Inquiry>("inquiries");
    const filter: any = {};
    if (q.length > 0) {
      filter.$or = [
        { phone: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { message: { $regex: q, $options: "i" } },
      ];
    }
    const items = await col.find(filter).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ inquiries: items });
  } catch (err) {
    // fallback to local file
    const items = await readLocalInquiries();
    const filtered = items
      .filter((it) => {
        if (!q) return true;
        return (
          (it.phone || "").toLowerCase().includes(q.toLowerCase()) ||
          (it.email || "").toLowerCase().includes(q.toLowerCase()) ||
          (it.message || "").toLowerCase().includes(q.toLowerCase())
        );
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return NextResponse.json({ inquiries: filtered });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  try {
    const col = await getCollection<Inquiry>("inquiries");
    // try to delete by _id as ObjectId or string
    const { ObjectId } = await import("mongodb");
    let deleted = false;
    try {
      deleted = (await col.deleteOne({ _id: (new ObjectId(id) as unknown) as any })).deletedCount === 1;
    } catch {
      deleted = (await col.deleteOne({ _id: id as any })).deletedCount === 1;
    }
    return NextResponse.json({ success: deleted });
  } catch (err) {
    // fallback local file
    const items = await readLocalInquiries();
    const filtered = items.filter((it) => String(it._id) !== String(id));
    if (filtered.length === items.length) {
      return NextResponse.json({ success: false });
    }
    await writeLocalInquiries(filtered);
    return NextResponse.json({ success: true });
  }
}


