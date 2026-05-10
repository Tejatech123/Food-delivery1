import { NextResponse } from "next/server";
import { supabase, isMockMode } from "@/lib/supabase";

export async function GET() {
  const tables = ["users", "food_items", "cart", "orders", "order_items", "payments"];
  const results: Record<string, unknown[]> = {};

  if (isMockMode) {
    tables.forEach(t => results[t] = []);
    return NextResponse.json(results);
  }

  for (const table of tables) {
    const { data } = await supabase.from(table).select("*");
    results[table] = data || [];
  }

  return NextResponse.json(results);
}
