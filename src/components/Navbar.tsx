"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ShoppingCart, LogOut, UtensilsCrossed, Database, ShoppingBag, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const { totalItems } = useCart();

  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Using a micro-task or timeout to avoid synchronous setState during effect execution
    // which triggers cascading renders in some React versions.
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted || !user) return null;

  const navItems = [
    { name: "Menu", href: "/dashboard", icon: UtensilsCrossed },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Add Dish", href: "/dashboard/add-menu", icon: Plus },
    { name: "Cart", href: "/cart", icon: ShoppingCart },
    { name: "Profile", href: "/dashboard/profile", icon: Database },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <UtensilsCrossed className="w-8 h-8 text-amber-500 transition-transform group-hover:rotate-12" />
            <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
              GourmetDash
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-amber-500",
                    pathname === item.href ? "text-amber-500" : "text-zinc-400"
                  )}
                >
                  <div className="relative">
                    <Icon className="w-4 h-4" />
                    {item.name === "Cart" && totalItems > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-black text-[8px] font-bold w-3 h-3 flex items-center justify-center rounded-full">
                        {totalItems}
                      </span>
                    )}
                  </div>
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Gourmet Member</span>
              <span className="text-sm text-white font-medium">{user.username}</span>
            </div>
            
            <button
              onClick={logout}
              className="p-2 text-zinc-400 hover:text-red-500 transition-colors bg-white/5 rounded-xl border border-white/5"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={cn("w-full h-0.5 bg-current transition-all", isMenuOpen && "rotate-45 translate-y-2")} />
                <span className={cn("w-full h-0.5 bg-current transition-all", isMenuOpen && "opacity-0")} />
                <span className={cn("w-full h-0.5 bg-current transition-all", isMenuOpen && "-rotate-45 -translate-y-2")} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass border-t border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-2xl transition-all",
                    pathname === item.href 
                      ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" 
                      : "text-zinc-400 hover:bg-white/5 border border-transparent"
                  )}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {item.name === "Cart" && totalItems > 0 && (
                      <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                        {totalItems}
                      </span>
                    )}
                  </div>
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
