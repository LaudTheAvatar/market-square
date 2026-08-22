"use client";

import React from "react";
import Link from "next/link";
import { User } from "@/lib/mock-data/types";
import { StatusBadge } from "./StatusBadge";
import { FollowButton } from "./FollowButton";

interface SpotlightSectionProps {
  spotlightUsers: User[];
}

export const SpotlightSection: React.FC<SpotlightSectionProps> = ({ spotlightUsers }) => {
  return (
    <div className="rounded-[22px] border border-amber-500/30 bg-gradient-to-b from-amber-500/10 via-[rgba(16,16,18,0.62)] to-[rgba(16,16,18,0.62)] p-4 backdrop-blur-[14px] shadow-lg">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-amber-400 font-bold text-sm">⭐ Citizen Spotlight</span>
        <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full uppercase font-semibold">
          Featured
        </span>
      </div>

      <p className="text-xs text-white/60 mb-3 font-light">
        High performers & verified ambassadors making moves across Market Square.
      </p>

      <div className="space-y-3">
        {spotlightUsers.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all">
            <Link href={`/dashboard/square/profile/${user.id}`} className="flex items-center gap-2.5 min-w-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full bg-white/10 shrink-0 border border-white/20"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-xs text-white truncate">{user.name}</span>
                  <StatusBadge status={user.status} size="sm" />
                </div>
                <span className="text-[11px] text-white/50 block truncate">{user.followers.toLocaleString()} followers</span>
              </div>
            </Link>
            <FollowButton initialIsFollowing={user.isFollowing} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
};
