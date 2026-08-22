"use client";

import React, { useState } from "react";
import { ArkSidebar } from "../layout/ArkSidebar";
import { ArkMobileHeader } from "../layout/ArkMobileHeader";
import { ArkMobileBottomNav } from "../layout/ArkMobileBottomNav";
import { SquareHeaderNav } from "./SquareHeaderNav";
import { TrendingSidebar } from "./TrendingSidebar";
import { ComposeModal } from "./ComposeModal";
import { ScheduleActivityModal } from "./ScheduleActivityModal";
import { Post } from "@/lib/mock-data/types";

interface SquareLayoutProps {
  children: React.ReactNode;
  onPostCreated?: (post: Post) => void;
}

export const SquareLayout: React.FC<SquareLayoutProps> = ({ children, onPostCreated }) => {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex selection:bg-white selection:text-black">
      {/* 1. Main Ark Left Navigation Sidebar (Desktop) */}
      <ArkSidebar />

      {/* Main App Content Container */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen pb-16 lg:pb-0">
        {/* Mobile Header with Hamburger Drawer */}
        <ArkMobileHeader onOpenCompose={() => setIsComposeOpen(true)} />

        {/* Desktop Top Header Bar */}
        <header className="hidden lg:flex h-14 border-b border-white/10 px-6 items-center justify-between bg-black/40 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/50 uppercase tracking-widest font-mono">
              Ark Ecosystem / <span className="text-white font-bold">Market Square</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/70">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Naira Ramp Active
            </span>
          </div>
        </header>

        {/* 2. Main Market Square Content Area */}
        <div className="max-w-7xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-5 flex-1">
          {/* Sub-Nav Bar (Feed | Discover | Messages | Notifs | Bookmarks) */}
          <SquareHeaderNav
            onOpenCompose={() => setIsComposeOpen(true)}
            onOpenSchedule={() => setIsScheduleOpen(true)}
          />

          <div className="flex gap-6 items-start justify-center">
            {/* Main Center Content (Feed / DMs / Profile / etc.) */}
            <main className="flex-1 max-w-2xl min-w-0">{children}</main>

            {/* Right Trending & Spotlight Sidebar */}
            <TrendingSidebar />
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <ArkMobileBottomNav />

      {/* Modals */}
      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onPostCreated={(post) => {
          if (onPostCreated) onPostCreated(post);
        }}
        onScheduleClick={() => {
          setIsComposeOpen(false);
          setIsScheduleOpen(true);
        }}
      />

      <ScheduleActivityModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
      />
    </div>
  );
};
