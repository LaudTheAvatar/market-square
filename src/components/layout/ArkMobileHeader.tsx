"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { currentUser } from "@/lib/mock-data/users";

interface ArkMobileHeaderProps {
  onOpenCompose: () => void;
}

export const ArkMobileHeader: React.FC<ArkMobileHeaderProps> = ({ onOpenCompose }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const mainNavItems = [
    { name: "Portfolio", href: "/dashboard/portfolio", icon: "📊" },
    { name: "Feed (Market Square)", href: "/dashboard/square", icon: "🌐", active: pathname.startsWith("/dashboard/square") || pathname === "/" },
    { name: "Predictions", href: "/dashboard/predictions", icon: "🎯" },
    { name: "Earn", href: "/dashboard/earn", icon: "💰" },
    { name: "Arcade", href: "/dashboard/arcade", icon: "🎮" },
    { name: "History", href: "/dashboard/history", icon: "📜" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0c0c0e]/95 backdrop-blur-xl border-b border-white/10 lg:hidden px-4 h-14 flex items-center justify-between">
        {/* Left: Hamburger & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 rounded-xl bg-white/5 border border-white/12 text-white hover:bg-white/10 transition-all cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>

          <Link href="/dashboard/square" className="flex items-center gap-1.5">
            <span className="font-extrabold text-sm text-white font-mono tracking-wider">
              MARKET <span className="text-amber-400">SQUARE</span>
            </span>
          </Link>
        </div>

        {/* Right: Clean + Post Button */}
        <button
          onClick={onOpenCompose}
          className="px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 shadow-md cursor-pointer"
        >
          + Post
        </button>
      </header>

      {/* Mobile Drawer Menu with Global Viewport Blur Backdrop */}
      {isMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
          }}
          className="flex"
        >
          {/* Backdrop covering full screen with blur */}
          <div
            onClick={() => setIsMenuOpen(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
            className="transition-all animate-fadeIn"
          />

          {/* Slide-over Menu Panel */}
          <div className="relative w-72 max-w-[80vw] bg-[#0c0c0e] border-r border-white/15 h-full p-5 flex flex-col justify-between z-10 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-extrabold text-base text-white tracking-widest font-mono">
                  MARKET <span className="text-amber-400">NAV</span>
                </span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white/20"
                >
                  ✕
                </button>
              </div>

              {/* Ark Main Nav Items */}
              <nav className="mt-5 space-y-1.5">
                {mainNavItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                      item.active
                        ? "bg-white text-black shadow-md font-bold"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Bottom User Card */}
            <div className="pt-4 border-t border-white/10">
              <Link
                href={`/dashboard/square/profile/${currentUser.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.05] border border-white/12"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/20"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-bold text-xs text-white block truncate">
                    {currentUser.name}
                  </span>
                  <span className="text-[11px] text-white/50 block truncate">
                    {currentUser.handle}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
