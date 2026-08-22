"use client";

import React from "react";
import Link from "next/link";
import { SquareLayout } from "@/components/square/SquareLayout";
import { activities } from "@/lib/mock-data/activities";
import { categories, trendingTopics } from "@/lib/mock-data/trending";
import { users } from "@/lib/mock-data/users";
import { ProfileCard } from "@/components/square/ProfileCard";

export default function DiscoverPage() {
  return (
    <SquareLayout>
      <div className="space-y-6">
        {/* Banner */}
        <div className="rounded-[24px] border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-neutral-900 to-black p-6 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-lg">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Market Square Discovery & ARK Store
            </span>
            <h2 className="text-2xl font-bold text-white mt-1 leading-snug">
              Discover Products, Streams & Creators Across the Ecosystem
            </h2>
            <p className="text-xs text-white/70 mt-2 font-light leading-relaxed">
              Move seamlessly from discovering content to joining streams or transacting in the ARK Store in 1 click.
            </p>
          </div>
        </div>

        {/* Live & Upcoming Streams */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px]">
          <h3 className="text-base font-bold text-white mb-3">Live Streams & Activities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activities.map((act) => (
              <div
                key={act.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-28 rounded-xl overflow-hidden mb-2">
                    <img src={act.thumbnail} alt={act.title} className="w-full h-full object-cover" />
                    {act.state === "live" && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-full animate-pulse uppercase">
                        LIVE
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-xs text-white line-clamp-1">{act.title}</h4>
                  <p className="text-[11px] text-white/50 line-clamp-2 mt-1 font-light">{act.description}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-amber-400 font-semibold">{act.startsAt}</span>
                  <button className="px-3 py-1 rounded-full bg-white text-black font-bold text-[11px]">
                    Join Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Creators */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px]">
          <h3 className="text-base font-bold text-white mb-3">Top Creators & High Performers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {users.slice(0, 4).map((u) => (
              <ProfileCard key={u.id} user={u} compact />
            ))}
          </div>
        </div>

        {/* Trending Categories */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px]">
          <h3 className="text-base font-bold text-white mb-3">Explore Categories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-colors cursor-pointer text-center"
              >
                <div className="text-2xl mb-1">{cat.icon}</div>
                <div className="font-semibold text-xs text-white">{cat.name}</div>
                <div className="text-[10px] text-white/40 mt-0.5">{cat.count.toLocaleString()} items</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SquareLayout>
  );
}
