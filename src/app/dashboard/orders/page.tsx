"use client";

import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Package, Clock, CheckCircle2, ChevronRight, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Order {
  id: string;
  total_price: number;
  status: string;
  created_at: string;
  order_items: {
    id: string;
    quantity: number;
    price_at_time: number;
    food_items: {
      name: string;
    };
  }[];
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then(res => res.json())
      .then(data => {
        setOrders(Array.isArray(data) ? data : []);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  if (isLoading) return <div className="text-center py-20 text-zinc-500">Loading your culinary history...</div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
          <Package className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">My Orders</h1>
          <p className="text-zinc-500">A timeline of your exquisite dining experiences.</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="glass rounded-[40px] p-16 text-center">
          <ShoppingBag className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
          <h2 className="text-xl font-bold text-white mb-2">No orders yet</h2>
          <p className="text-zinc-500 mb-8">Start your journey by exploring our menu.</p>
          <Link href="/dashboard" className="btn-primary px-8 py-3">Explore Menu</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order, idx) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-white/5"
            >
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-900 rounded-2xl border border-white/5">
                    {order.status === 'completed' ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Clock className="w-6 h-6 text-amber-500 animate-pulse" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Order ID</p>
                    <p className="text-sm font-mono text-white">#{order.id.slice(0, 8)}</p>
                  </div>
                </div>

                <div className="flex-grow md:px-8">
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Items</p>
                  <p className="text-sm text-zinc-300">
                    {order.order_items.map(item => `${item.quantity}x ${item.food_items.name}`).join(", ")}
                  </p>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Total</p>
                    <p className="text-lg font-bold text-amber-500">{formatCurrency(order.total_price)}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-700" />
                </div>
              </div>
              <div className="px-6 py-3 bg-white/5 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
                  Ordered on {new Date(order.created_at).toLocaleDateString()}
                </span>
                <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${
                  order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                }`}>
                  {order.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
