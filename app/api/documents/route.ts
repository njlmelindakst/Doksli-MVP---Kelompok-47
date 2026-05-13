import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

/**
 * Task 3 — Sinkronisasi filter Supabase dengan parameter URL
 * GET /api/documents?status=verified&search=ijazah
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  let query = supabase
    .from("documents")
    .select("id, title, owner, institution, type, status, date")
    .order("date", { ascending: false });

  // Filter status dari URL param
  if (status && status !== "semua") {
    query = query.eq("status", status);
  }

  // Full-text search dari URL param
  if (search) {
    query = query.or(
      `title.ilike.%${search}%,owner.ilike.%${search}%,institution.ilike.%${search}%`
    );
  }

  const { data, error } = await query;

  if (error) {
    console.error("Supabase GET error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}
