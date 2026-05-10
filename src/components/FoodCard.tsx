"use client";

import Image from "next/image";
import { Plus, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
}

export default function FoodCard({ item }: { item: FoodItem }) {
  const [isAdding, setIsAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    setIsAdding(true);
    // Add to client-side cart immediately
    addToCart(item, quantity);
    
    // Also hit the API for future Supabase sync compatibility
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId: item.id, quantity }),
      });
      setQuantity(1); // Reset quantity
    } catch {
      // API failure is okay in mock mode as long as context works
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass rounded-3xl overflow-hidden group food-card-hover"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={item.image_url || "/placeholder-food.jpg"}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-amber-500 border border-white/10">
          {item.category}
        </div>
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-white border border-white/10">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          4.8
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-1">{item.name}</h3>
          <span className="text-amber-500 font-bold">{formatCurrency(item.price)}</span>
        </div>
        <p className="text-zinc-400 text-sm line-clamp-2 mb-4 min-h-[40px]">
          {item.description}
        </p>

        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center bg-zinc-900 rounded-xl p-1 border border-white/5">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-zinc-400 hover:text-amber-500 transition-colors"
            >
              <Plus className="w-4 h-4 rotate-45" />
            </button>
            <span className="w-8 text-center text-white font-bold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 text-zinc-400 hover:text-amber-500 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="text-right">
            <span className="text-xs text-zinc-500 block uppercase font-bold tracking-widest">Total</span>
            <span className="text-white font-bold">{formatCurrency(item.price * quantity)}</span>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          {isAdding ? (
            <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
