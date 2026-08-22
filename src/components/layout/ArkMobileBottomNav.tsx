"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const ArkMobileBottomNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Feed",
      href: "/dashboard/square",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      ),
      active: pathname === "/dashboard/square" || pathname === "/",
    },
    {
      label: "Discover",
      href: "/dashboard/square/discover",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5l-3.5-2 3.5-2v4zm1.5-4.5l-5-5 1.41-1.41L14.5 10.5z" />
        </svg>
      ),
      active: pathname === "/dashboard/square/discover",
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
      active: pathname === "/dashboard/square/messages",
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
      active: pathname === "/dashboard/square/notifications",
    },
    {
      label: "Bookmarks",
      href: "/dashboard/square/bookmarks",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
        </svg>
      ),
      active: pathname === "/dashboard/square/bookmarks",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0c0c0e]/95 border-t border-white/10 backdrop-blur-xl flex items-center justify-around h-14 lg:hidden px-2">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`flex flex-col items-center justify-center flex-1 h-full relative transition-colors ${
            item.active ? "text-white font-bold" : "text-white/40 hover:text-white/80"
          }`}
        >
          <div className="relative">
            {item.icon}
            {item.badge && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
          {item.active && (
            <span className="absolute top-0 w-8 h-0.5 bg-white rounded-full" />
          )}
        </Link>
      ))}
    </nav>
  );
};
