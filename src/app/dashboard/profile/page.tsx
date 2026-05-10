"use client";

import { useAuth } from "@/context/AuthContext";
import { User, Mail, Shield, Settings, Bell, CreditCard, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const sections = [
    { icon: Bell, title: "Notifications", desc: "Manage your alerts and updates" },
    { icon: Shield, title: "Security", desc: "Password and account protection" },
    { icon: CreditCard, title: "Payment Methods", desc: "Manage your saved cards" },
    { icon: Settings, title: "Preferences", desc: "App settings and customization" },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Sidebar */}
        <div className="w-full md:w-80 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-[40px] p-8 text-center border border-amber-500/10"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <User className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{user.username}</h2>
            <p className="text-zinc-500 text-sm mb-6 uppercase tracking-widest font-bold">Gourmet Member</p>
            
            <button 
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold border border-red-500/20"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </motion.div>

          <div className="glass rounded-[32px] p-6 space-y-4">
            <div className="flex items-center gap-3 text-zinc-400">
              <Mail className="w-5 h-5" />
              <span className="text-sm">{user.username}@gourmetdash.com</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Verified Account</span>
            </div>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-[32px] border border-white/5 hover:border-amber-500/20 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4 border border-white/5 group-hover:bg-amber-500/10 group-hover:border-amber-500/20 transition-all">
                  <Icon className="w-6 h-6 text-zinc-400 group-hover:text-amber-500 transition-all" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{section.title}</h3>
                <p className="text-zinc-500 text-sm">{section.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
