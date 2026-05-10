"use client";

import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";


export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const subtotal = totalPrice;

  if (!isClient) return <div className="text-center py-20 text-zinc-500">Loading cart...</div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Your Culinary Selection</h1>

      {cartItems.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center flex flex-col items-center gap-6">
          <div className="p-6 bg-zinc-900 rounded-full">
            <ShoppingBag className="w-12 h-12 text-zinc-700" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Your cart is empty</h2>
            <p className="text-zinc-500 mt-2">Looks like you haven&apos;t added any delicacies yet.</p>
          </div>
          <Link href="/dashboard" className="btn-primary flex items-center gap-2">
            Explore Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={item.food_items.image_url}
                    alt={item.food_items.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-white">{item.food_items.name}</h3>
                  <p className="text-amber-500 text-sm">{formatCurrency(item.food_items.price)}</p>
                </div>
                <div className="flex items-center gap-3 bg-zinc-900 rounded-lg p-1 border border-white/5">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 hover:text-amber-500 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:text-amber-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="glass rounded-3xl p-6 sticky top-24">
              <h2 className="text-lg font-bold text-white mb-6">Order Summary</h2>
              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Delivery</span>
                  <span className="text-emerald-500">FREE</span>
                </div>
                <div className="pt-4 border-t border-white/5 flex justify-between text-lg font-bold text-white">
                  <span>Total</span>
                  <span className="text-amber-500">{formatCurrency(subtotal)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
