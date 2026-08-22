"use client";

import React from "react";
import Link from "next/link";
import { trendingTopics, categories } from "@/lib/mock-data/trending";
import { users } from "@/lib/mock-data/users";
import { SpotlightSection } from "./SpotlightSection";
import { SearchBar } from "./SearchBar";

export const TrendingSidebar: React.FC = () => {
  const spotlightUsers = users.filter((u) => u.status === "high_performer" || u.status === "ambassador").slice(0, 2);

  return (
    <aside className="w-80 shrink-0 space-y-4 hidden lg:block sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto no-scrollbar pb-8">
      {/* Search */}
      <SearchBar />

      {/* Citizen Spotlight */}
      <SpotlightSection spotlightUsers={spotlightUsers} />

      {/* Trending Topics */}
      <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-4 backdrop-blur-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_18px_50px_-20px_rgba(0,0,0,0.9)]">
        <h3 className="font-bold text-sm text-white mb-3 flex items-center justify-between">
          <span>Trending in Ecosystem</span>
          <span className="text-[10px] text-white/40 font-normal">Real-time</span>
        </h3>

        <div className="space-y-3">
          {trendingTopics.map((topic) => (
            <Link
              key={topic.id}
              href={`/dashboard/square/search?q=${topic.name}`}
              className="block group p-1.5 rounded-xl hover:bg-white/[0.04] transition-colors"
            >
              <div className="text-[11px] text-white/40">{topic.category}</div>
              <div className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                #{topic.name}
              </div>
              <div className="text-[11px] text-white/50">
                {topic.postCount.toLocaleString()} posts
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Ecosystem Categories */}
      <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-4 backdrop-blur-[14px]">
        <h3 className="font-bold text-sm text-white mb-3">Explore Categories</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors cursor-pointer text-xs"
            >
              <span className="flex items-center gap-2 text-white/80">
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </span>
              <span className="text-[11px] text-white/40 font-mono">
                {cat.count.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Info Footer */}
      <div className="px-2 text-[11px] text-white/40 leading-relaxed font-light space-y-1">
        <p>© 2026 WorldStreet Ecosystem • Market Square v1.0</p>
        <p>Non-custodial • Self-sovereign • Powered by Tsion</p>
      </div>
    </aside>
  );
};
