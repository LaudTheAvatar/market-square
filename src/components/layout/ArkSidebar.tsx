"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { currentUser } from "@/lib/mock-data/users";

export const ArkSidebar: React.FC = () => {
  const pathname = usePathname();

  const mainNavItems = [
    {
      name: "Portfolio",
      href: "/dashboard/portfolio",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z" />
        </svg>
      ),
      active: false,
    },
    {
      name: "Feed (Market Square)",
      href: "/dashboard/square",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
        </svg>
      ),
      active: pathname.startsWith("/dashboard/square") || pathname === "/",
    },
    {
      name: "Predictions",
      href: "/dashboard/predictions",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
      ),
      active: false,
    },
    {
      name: "Earn",
      href: "/dashboard/earn",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
        </svg>
      ),
      active: false,
    },
    {
      name: "Arcade",
      href: "/dashboard/arcade",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v2H6v-2H4v-2h2V9h2v2h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
      ),
      active: false,
    },
    {
      name: "History",
      href: "/dashboard/history",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.25 2.52.77-1.28-3.52-2.09V8z" />
        </svg>
      ),
      active: false,
    },
  ];

  return (
    <aside className="w-56 shrink-0 bg-[#0c0c0e] border-r border-white/10 flex flex-col justify-between h-screen sticky top-0 py-5 px-3 z-40 hidden lg:flex">
      <div>
        {/* Ark Logo matching screenshot */}
        <div className="px-3 pb-6 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="font-extrabold text-base text-white tracking-widest uppercase font-mono">
              MARKET
            </span>
          </Link>
        </div>

        {/* Main Ark Navigation */}
        <nav className="mt-4 space-y-1">
          {mainNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                item.active
                  ? "bg-white/10 text-white font-semibold border border-white/15 shadow-sm"
                  : "text-white/60 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className={item.active ? "text-amber-400" : "text-white/40"}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* User Card at bottom matching screenshot */}
      <div className="pt-4 border-t border-white/10">
        <Link
          href={`/dashboard/square/profile/${currentUser.id}`}
          className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full bg-white/10 border border-white/20 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-xs text-white block truncate">
              {currentUser.name}
            </span>
            <span className="text-[10px] text-white/40 block truncate">
              {currentUser.handle}
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
};
