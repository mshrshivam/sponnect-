import { NextRequest, NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import type { Inquiry } from "@/types/models";
import fs from "fs";
import path from "path";

// Helper: write to local JSON fallback when Mongo isn't configured
async function writeLocalInquiry(inquiry: Inquiry) {
  const dataDir = path.resolve(process.cwd(), "data");
  const file = path.join(dataDir, "inquiries.json");
  try {
    await fs.promises.mkdir(dataDir, { recursive: true });
    let arr: Inquiry[] = [];
    try {
      const raw = await fs.promises.readFile(file, "utf-8");
      arr = JSON.parse(raw || "[]");
    } catch {}
    arr.push(inquiry);
    await fs.promises.writeFile(file, JSON.stringify(arr, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write local inquiry:", err);
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const name = typeof body.name === "string" ? body.name.trim() : undefined;
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : undefined;
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!phone) {
    return NextResponse.json({ error: "Phone is required" }, { status: 400 });
  }

  if (!message || message.length < 5) {
    return NextResponse.json({ error: "Message is required (min 5 chars)" }, { status: 400 });
  }

  const now = new Date();

  const inquiry: Inquiry = {
    // _id will be set by Mongo; local fallback uses timestamp-based id
    _id: undefined,
    name,
    phone,
    email,
    message,
    createdAt: now,
  } as any;

  // Try MongoDB first (preferred). If it fails (no MONGODB_URI), fallback to local JSON file.
  try {
    const col = await getCollection<Inquiry>("inquiries");
    const res = await col.insertOne({
      name,
      phone,
      email,
      message,
      createdAt: now,
    } as any);
    return NextResponse.json({ success: true });
  } catch (err) {
    // Fallback: persist to local JSON file
    await writeLocalInquiry({
      _id: now.getTime().toString(),
      name,
      phone,
      email,
      message,
      createdAt: now,
    } as any);
    return NextResponse.json({ success: true });
  }
}


