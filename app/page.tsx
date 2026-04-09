"use client";
import { useState } from "react";
import { UsernameGenerator } from "@/components/UsernameGenerator";
import { PasswordGenerator } from "@/components/PasswordGenerator";
import { AvatarGenerator } from "@/components/AvatarGenerator";
import { CoverGenerator } from "@/components/CoverGenerator";

export default function Home() {
  const [activeTab, setActiveTab] = useState("avatar");

  const tabs = [
    { id: "username", label: "Username" },
    { id: "password", label: "Password" },
    { id: "avatar", label: "Avatar Studio" },
    { id: "cover", label: "Cover Maker" }
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto p-4 sm:p-8 flex flex-col items-center py-6 min-h-[80vh]">
      <h1 className="text-4xl font-black text-cyan-400 mb-8 animate-pulse">NexusGen Workspace</h1>
      
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 w-full bg-[#12161f] p-2 rounded-2xl border border-white/10 shadow-lg">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 rounded-xl font-bold text-sm md:text-base transition-all duration-300 ${
              activeTab === tab.id 
                ? "bg-cyan-500 text-white shadow-[0_0_20px_var(--tw-shadow-color)] shadow-cyan-500/40 scale-105" 
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="w-full bg-[#0a0c10] border border-slate-800 rounded-3xl p-6 md:p-12 min-h-[600px] shadow-2xl shadow-cyan-500/10 animate-in fade-in zoom-in-95 duration-500">
        {activeTab === "username" && <UsernameGenerator />}
        {activeTab === "password" && <PasswordGenerator />}
        {activeTab === "avatar" && <AvatarGenerator />}
        {activeTab === "cover" && <CoverGenerator />}
      </div>
    </div>
  );
}