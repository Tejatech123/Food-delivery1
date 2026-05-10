import { supabase, isMockMode } from "@/lib/supabase";
import { NextResponse } from "next/server";

async function getAdminUser() {
  if (isMockMode) return "mock-user-id";
  const { data: user } = await supabase
    .from("users")
    .select("id")
    .eq("username", "admin")
    .single();
  return user?.id;
}

export async function GET() {
  const userId = await getAdminUser();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isMockMode) {
    return NextResponse.json([
      {
        id: "mock-cart-1",
        quantity: 2,
        food_items: {
          id: "1",
          name: "Truffle Risotto",
          price: 28.50,
          image_url: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800"
        }
      }
    ]);
  }

  const { data, error } = await supabase
    .from("cart")
    .select(`
      id,
      quantity,
      food_items (
        id,
        name,
        price,
        image_url
      )
    `)
    .eq("user_id", userId);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const userId = await getAdminUser();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { foodId, quantity } = await req.json();
  if (isMockMode) return NextResponse.json({ success: true });

  // Check if item exists in cart
  const { data: existing } = await supabase
    .from("cart")
    .select("*")
    .eq("user_id", userId)
    .eq("food_id", foodId)
    .single();

  if (existing) {
    const { error } = await supabase
      .from("cart")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const { error } = await supabase
      .from("cart")
      .insert({ user_id: userId, food_id: foodId, quantity });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function PATCH(req: Request) {
  const { cartId, quantity } = await req.json();
  if (isMockMode) return NextResponse.json({ success: true });
  if (quantity <= 0) {
    const { error } = await supabase.from("cart").delete().eq("id", cartId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const { error } = await supabase.from("cart").update({ quantity }).eq("id", cartId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { cartId } = await req.json();
  if (isMockMode) return NextResponse.json({ success: true });
  const { error } = await supabase.from("cart").delete().eq("id", cartId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
