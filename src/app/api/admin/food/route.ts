import { NextResponse } from "next/server";
import { supabase, isMockMode } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, description, price, category, image_url } = body;

    if (isMockMode) {
      console.log("Mock Mode: Added dish", body);
      return NextResponse.json({ success: true });
    }

    const { data, error } = await supabase
      .from("food_items")
      .insert({
        name,
        description,
        price,
        category,
        image_url
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
