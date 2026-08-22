"use client";

import React, { useState } from "react";
import Link from "next/link";
import { currentUser } from "@/lib/mock-data/users";
import { NotificationsFeed } from "./NotificationsFeed";

interface SquareNavProps {
  onOpenCompose: () => void;
  onOpenSchedule: () => void;
}

export const SquareNav: React.FC<SquareNavProps> = ({ onOpenCompose, onOpenSchedule }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/12 bg-[rgba(10,10,10,0.85)] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="font-extrabold text-lg text-white tracking-wider uppercase font-mono">
              MARKET <span className="text-amber-400 text-xs px-2 py-0.5 rounded-full border border-amber-500/30 bg-amber-500/10">SQUARE</span>
            </span>
          </Link>
          <span className="text-xs text-white/40 hidden sm:inline-block">
            Connective Social Layer
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Post button */}
          <button
            onClick={onOpenCompose}
            className="px-4 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <span>+ Create Post</span>
          </button>

          {/* Schedule button */}
          <button
            onClick={onOpenSchedule}
            className="px-3.5 py-2 rounded-full border border-white/18 bg-white/5 hover:bg-white/10 text-white font-medium text-xs transition-all hidden md:flex items-center gap-1.5 cursor-pointer"
          >
            <span>📅 Schedule Event</span>
          </button>

          {/* Notifications bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center relative cursor-pointer"
              title="Notifications"
            >
              🔔
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-red-500 border border-black animate-pulse" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 z-50">
                <NotificationsFeed />
              </div>
            )}
          </div>

          {/* Current user profile link */}
          <Link
            href={`/dashboard/square/profile/${currentUser.id}`}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full border border-white/20 bg-white/10"
            />
          </Link>
        </div>
      </div>
    </header>
  );
};
