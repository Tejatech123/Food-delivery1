import { NextResponse } from "next/server";
import { supabase, isMockMode } from "@/lib/supabase";

const MOCK_FOOD_ITEMS = [
  {
    id: "1",
    name: "Truffle Risotto",
    description: "Creamy arborio rice infused with black truffle oil and parmesan.",
    price: 28.50,
    image_url: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800",
    category: "Main Course"
  },
  {
    id: "2",
    name: "Wagyu Beef Burger",
    description: "Premium wagyu beef with caramelized onions and brioche bun.",
    price: 32.00,
    image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800",
    category: "Main Course"
  },
  {
    id: "3",
    name: "Artisan Pizza",
    description: "Hand-stretched dough with san marzano tomatoes and fresh mozzarella.",
    price: 22.00,
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800",
    category: "Main Course"
  },
  {
    id: "4",
    name: "Pan-Seared Scallops",
    description: "Jumbo Hokkaido scallops, pea purée, crispy prosciutto, and lemon butter sauce.",
    price: 26.00,
    image_url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800",
    category: "Appetizers"
  },
  {
    id: "5",
    name: "Lobster Thermidor",
    description: "Creamy lobster meat baked in its shell with cognac, mustard, and parmesan crust.",
    price: 45.00,
    image_url: "https://images.unsplash.com/photo-1533682805518-48d1f5b8cd3a?q=80&w=800",
    category: "Main Course"
  },
  {
    id: "6",
    name: "Filet Mignon",
    description: "Center-cut tenderloin, red wine reduction, truffle mashed potatoes, and asparagus.",
    price: 42.00,
    image_url: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800",
    category: "Steaks"
  },
  {
    id: "7",
    name: "Matcha Tiramisu",
    description: "Ceremonial grade matcha, mascarpone cream, ladyfingers, and gold leaf finish.",
    price: 12.50,
    image_url: "https://images.unsplash.com/photo-1558326567-98ae2405596b?q=80&w=800",
    category: "Desserts"
  },
  {
    id: "8",
    name: "Burrata & Prosciutto",
    description: "Creamy burrata, 24-month aged prosciutto di Parma, balsamic glaze, and arugula.",
    price: 18.00,
    image_url: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800",
    category: "Appetizers"
  },
  {
    id: "9",
    name: "Peking Duck",
    description: "Crispy skin roasted duck, thin pancakes, scallions, cucumber, and hoisin sauce.",
    price: 32.00,
    image_url: "https://images.unsplash.com/photo-1512058560366-cd24295980df?q=80&w=800",
    category: "Asian"
  },
  {
    id: "10",
    name: "Herb-Crusted Lamb Chops",
    description: "New Zealand lamb chops, mint pesto, roasted vegetables, and pomegranate seeds.",
    price: 38.00,
    image_url: "https://images.unsplash.com/photo-1602853183950-843e1d68366d?q=80&w=800",
    category: "Main Course"
  },
  {
    id: "11",
    name: "Greek Mezze Platter",
    description: "Hummus, tzatziki, dolmades, kalamata olives, and warm pita bread.",
    price: 16.00,
    image_url: "https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=800",
    category: "Appetizers"
  },
  {
    id: "12",
    name: "Pistachio Baklava",
    description: "Layers of phyllo pastry, crushed pistachios, and orange blossom honey syrup.",
    price: 9.50,
    image_url: "https://images.unsplash.com/photo-1519676867240-f031ee04da16?q=80&w=800",
    category: "Desserts"
  }
];

export async function GET() {
  if (isMockMode) {
    return NextResponse.json(MOCK_FOOD_ITEMS);
  }

  const { data, error } = await supabase
    .from("food_items")
    .select("*")
    .order("category", { ascending: true });

  if (error || !data || data.length === 0) {
    // Fallback to mock items if the connected database is empty or restricted by RLS
    return NextResponse.json(MOCK_FOOD_ITEMS);
  }

  return NextResponse.json(data);
}
