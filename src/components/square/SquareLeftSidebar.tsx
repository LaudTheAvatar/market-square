"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { currentUser } from "@/lib/mock-data/users";

interface SquareLeftSidebarProps {
  onOpenCompose?: () => void;
}

export const SquareLeftSidebar: React.FC<SquareLeftSidebarProps> = ({ onOpenCompose }) => {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Home",
      href: "/dashboard/square",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      ),
    },
    {
      label: "Discover",
      href: "/dashboard/square/discover",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5l-3.5-2 3.5-2v4zm1.5-4.5l-5-5 1.41-1.41L14.5 10.5z" />
        </svg>
      ),
    },
    {
      label: "Notifications",
      href: "/dashboard/square/notifications",
      badge: "2",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
      ),
    },
    {
      label: "Messages",
      href: "/dashboard/square/messages",
      badge: "3",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
    },
    {
      label: "Bookmarks",
      href: "/dashboard/square/bookmarks",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
        </svg>
      ),
    },
    {
      label: "Profile",
      href: `/dashboard/square/profile/${currentUser.id}`,
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-64 shrink-0 space-y-4 hidden md:block sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto no-scrollbar">
      {/* Brand logo */}
      <div className="p-3">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center font-bold text-lg text-white group-hover:bg-white/20 transition-all shadow-md">
            M
          </div>
          <div>
            <span className="font-extrabold text-sm text-white tracking-wider block font-mono">
              MARKET <span className="text-amber-400">SQUARE</span>
            </span>
            <span className="text-[10px] text-white/40 block font-light">tsionark.com</span>
          </div>
        </Link>
      </div>

      {/* Nav List */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold text-sm transition-all ${
                isActive
                  ? "bg-white text-black shadow-md font-bold"
                  : "text-white/70 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3.5">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? "bg-black text-white" : "bg-red-500 text-white animate-pulse"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Post Action Button */}
      {onOpenCompose && (
        <button
          onClick={onOpenCompose}
          className="w-full py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-white/90 transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2"
        >
          <span>+ Create Post</span>
        </button>
      )}

      {/* Current User Card */}
      <div className="pt-4 border-t border-white/10">
        <Link
          href={`/dashboard/square/profile/${currentUser.id}`}
          className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-9 h-9 rounded-full bg-white/10 border border-white/20 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <span className="font-bold text-xs text-white block truncate">{currentUser.name}</span>
            <span className="text-[11px] text-white/40 block truncate">{currentUser.handle}</span>
          </div>
        </Link>
      </div>
    </aside>
  );
};
