import { NextResponse } from "next/server";
import { supabase, isMockMode } from "@/lib/supabase";

async function getAdminUser() {
  if (isMockMode) return "mock-user-id";
  const { data: user } = await supabase
    .from("users")
    .select("id")
    .eq("username", "admin")
    .single();
  return user?.id;
}

export async function POST(req: Request) {
  const userId = await getAdminUser();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { cardLast4, nameOnCard, total, phone, cartItems } = await req.json();

  if (isMockMode) {
    console.log("Mock Checkout:", { cardLast4, nameOnCard, total, phone });
    return NextResponse.json({ success: true, orderId: "mock-order-id" });
  }

  if (!cartItems || cartItems.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // 2. Create Order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({ 
      user_id: userId, 
      total_price: total, 
      status: "completed",
      phone: phone
    })
    .select()
    .single();

  if (orderError) return NextResponse.json({ error: orderError.message }, { status: 500 });

  interface ClientCartItem {
    id: string;
    quantity: number;
    food_items: {
      id: string;
      price: number;
    };
  }

  // 3. Create Order Items
  const orderItemsData = (cartItems as ClientCartItem[]).map((item) => ({
    order_id: order.id,
    food_id: item.food_items.id,
    quantity: item.quantity,
    price_at_time: item.food_items.price
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(orderItemsData);
  if (itemsError) return NextResponse.json({ error: itemsError.message }, { status: 500 });

  // 4. Create Payment
  const { error: paymentError } = await supabase.from("payments").insert({
    order_id: order.id,
    card_last4: cardLast4,
    name_on_card: nameOnCard,
    status: "completed"
  });
  if (paymentError) return NextResponse.json({ error: paymentError.message }, { status: 500 });

  // 5. Clear Cart
  await supabase.from("cart").delete().eq("user_id", userId);

  return NextResponse.json({ success: true, orderId: order.id });
}
