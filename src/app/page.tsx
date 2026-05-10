import { UtensilsCrossed, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] px-4 text-center">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px]" />
      
      <div className="relative space-y-8 max-w-2xl">
        <div className="inline-flex items-center justify-center p-4 bg-amber-500/10 rounded-3xl border border-amber-500/20 mb-4">
          <UtensilsCrossed className="w-12 h-12 text-amber-500" />
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter">
          Gourmet<span className="text-amber-500">Dash</span>
        </h1>
        
        <p className="text-xl text-zinc-400 max-w-lg mx-auto leading-relaxed">
          Experience world-class cuisine delivered with precision and elegance. 
          Your culinary journey begins here.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/dashboard" className="btn-primary px-10 py-4 text-lg flex items-center gap-2 group">
            Explore Menu 
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/login" className="btn-secondary px-10 py-4 text-lg border border-white/5">
            Admin Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
