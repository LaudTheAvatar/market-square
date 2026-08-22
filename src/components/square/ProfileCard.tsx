"use client";

import React from "react";
import Link from "next/link";
import { User } from "@/lib/mock-data/types";
import { StatusBadge } from "./StatusBadge";
import { FollowButton } from "./FollowButton";

interface ProfileCardProps {
  user: User;
  compact?: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ user, compact = false }) => {
  if (compact) {
    return (
      <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all">
        <Link href={`/dashboard/square/profile/${user.id}`} className="flex items-center gap-3 min-w-0">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full bg-white/10 shrink-0 border border-white/10"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-semibold text-sm text-white truncate">{user.name}</span>
              <StatusBadge status={user.status} size="sm" />
            </div>
            <span className="text-xs text-white/50 truncate block">{user.handle}</span>
          </div>
        </Link>
        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href={`/dashboard/square/messages?user=${user.id}`}
            className="p-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs"
            title="Direct Message"
          >
            💬
          </Link>
          <FollowButton initialIsFollowing={user.isFollowing} size="sm" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_18px_50px_-20px_rgba(0,0,0,0.9)]">
      {user.coverImage && (
        <div className="h-24 -mx-5 -mt-5 mb-4 rounded-t-[22px] overflow-hidden relative">
          <img src={user.coverImage} alt="Cover" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(16,16,18,0.9)] to-transparent" />
        </div>
      )}
      <div className="flex items-start justify-between">
        <Link href={`/dashboard/square/profile/${user.id}`}>
          <img
            src={user.avatar}
            alt={user.name}
            className={`rounded-full bg-white/10 border-2 border-white/20 shadow-md ${
              user.coverImage ? "-mt-10 relative z-10 w-16 h-16" : "w-14 h-14"
            }`}
          />
        </Link>
        <div className="flex items-center gap-2">
          {user.id !== "me" && (
            <Link
              href={`/dashboard/square/messages?user=${user.id}`}
              className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-white font-semibold text-xs hover:bg-white/10 transition-all flex items-center gap-1.5"
            >
              <span>💬 Message</span>
            </Link>
          )}
          <FollowButton initialIsFollowing={user.isFollowing} />
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/square/profile/${user.id}`} className="font-bold text-lg text-white hover:underline">
            {user.name}
          </Link>
          <StatusBadge status={user.status} showLabel />
        </div>
        <p className="text-sm text-white/50">{user.handle}</p>
      </div>

      <p className="mt-3 text-sm text-white/80 leading-relaxed font-light">{user.bio}</p>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-4 text-xs text-white/60">
        <div>
          <strong className="text-white font-semibold">{user.following.toLocaleString()}</strong> Following
        </div>
        <div>
          <strong className="text-white font-semibold">{user.followers.toLocaleString()}</strong> Followers
        </div>
        <div>
          <strong className="text-white font-semibold">{user.posts}</strong> Posts
        </div>
      </div>
    </div>
  );
};
