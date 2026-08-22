"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SquareHeaderNavProps {
  onOpenCompose?: () => void;
  onOpenSchedule?: () => void;
}

export const SquareHeaderNav: React.FC<SquareHeaderNavProps> = ({
  onOpenCompose,
  onOpenSchedule,
}) => {
  const pathname = usePathname();

  const tabs = [
    { name: "Feed", href: "/dashboard/square" },
    { name: "Discover", href: "/dashboard/square/discover" },
    { name: "Messages", href: "/dashboard/square/messages", badge: "3" },
    { name: "Notifications", href: "/dashboard/square/notifications", badge: "2" },
    { name: "Bookmarks", href: "/dashboard/square/bookmarks" },
  ];

  return (
    <div className="hidden sm:flex rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.92)] p-2.5 backdrop-blur-xl shadow-xl mb-4 items-center justify-between gap-3 sticky top-14 z-30">
      {/* Sub-nav tabs (Desktop/Tablet only, hidden on mobile since bottom nav is active) */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar w-full sm:w-auto">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-white text-black shadow-md font-bold"
                  : "text-white/70 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <span>{tab.name}</span>
              {tab.badge && (
                <span
                  className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-black text-white" : "bg-red-500 text-white animate-pulse"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Quick Action CTAs */}
      <div className="flex items-center gap-2 shrink-0">
        {onOpenSchedule && (
          <button
            onClick={onOpenSchedule}
            className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all cursor-pointer"
          >
            📅 Schedule Stream
          </button>
        )}
        {onOpenCompose && (
          <button
            onClick={onOpenCompose}
            className="px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 transition-all shadow-sm cursor-pointer"
          >
            + Create Post
          </button>
        )}
      </div>
    </div>
  );
};
