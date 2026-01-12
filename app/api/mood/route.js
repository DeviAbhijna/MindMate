import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

// ✅ Supabase client with service role key for server-side operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// 🟢 Get all moods for the current user
export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase
      .from("moods")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });
    console.log("Supabase data:", data, "Error:", error);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ entries: data });
  } catch (err) {
    console.error("GET moods error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 🟡 Save or replace today’s mood
export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { mood, note, date } = await req.json();

    // Upsert = replace if exists, else insert
    const { error } = await supabase
      .from("moods")
      .upsert([{ user_id: user.id, mood, note, date }], { onConflict: "user_id,date" });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("POST moods error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 🔴 Delete mood for a specific date
export async function DELETE(req) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { date } = await req.json();

    const { error } = await supabase
      .from("moods")
      .delete()
      .eq("user_id", user.id)
      .eq("date", date);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE moods error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
