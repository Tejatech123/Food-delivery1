import { NextResponse } from "next/server";
import { isMockMode } from "@/lib/supabase";

export async function GET() {
  if (isMockMode) {
    return NextResponse.json([
      {
        id: "order-12345",
        total_price: 57.00,
        status: "preparing",
        created_at: new Date().toISOString(),
        order_items: [
          {
            id: "item-1",
            quantity: 2,
            price_at_time: 28.50,
            food_items: { name: "Truffle Risotto" }
          }
        ]
      },
      {
        id: "order-67890",
        total_price: 32.00,
        status: "completed",
        created_at: new Date(Date.now() - 86400000).toISOString(),
        order_items: [
          {
            id: "item-2",
            quantity: 1,
            price_at_time: 32.00,
            food_items: { name: "Wagyu Beef Burger" }
          }
        ]
      }
    ]);
  }

  // Real Supabase logic would go here
  return NextResponse.json([]);
}
