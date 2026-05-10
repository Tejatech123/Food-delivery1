"use client";

import { CheckCircle2, ArrowRight, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SuccessPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass rounded-[40px] p-12 max-w-lg w-full text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-orange-600" />
        
        <div className="flex justify-center mb-8">
          <div className="relative">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="bg-emerald-500/20 p-6 rounded-full"
            >
              <CheckCircle2 className="w-16 h-16 text-emerald-500" />
            </motion.div>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-white mb-4">Order Confirmed!</h1>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          Your gourmet feast is being prepared with love and will be at your doorstep shortly. 
          A confirmation has been sent to your dashboard.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
          <div className="bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
            <p className="text-zinc-500 mb-1">Estimated Delivery</p>
            <p className="text-white font-bold">25-35 Mins</p>
          </div>
          <div className="bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
            <p className="text-zinc-500 mb-1">Order Status</p>
            <p className="text-amber-500 font-bold">Preparing</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Link href="/dashboard" className="btn-primary flex items-center justify-center gap-2 py-4">
            Order More Delicacies <UtensilsCrossed className="w-4 h-4" />
          </Link>
          <Link href="/db-viewer" className="text-zinc-500 hover:text-white transition-colors text-sm flex items-center justify-center gap-1">
            Check Database Records <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
