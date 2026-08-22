"use client";

import React, { useState } from "react";
import { SquareNav } from "./SquareNav";
import { SquareLeftSidebar } from "./SquareLeftSidebar";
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
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-black">
      {/* Top Header Navigation (Mobile & Tablet) */}
      <div className="block md:hidden">
        <SquareNav
          onOpenCompose={() => setIsComposeOpen(true)}
          onOpenSchedule={() => setIsScheduleOpen(true)}
        />
      </div>

      {/* Main 3-Column Layout Container */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6 items-start justify-center">
          {/* Left Sidebar (Twitter-style nav) */}
          <SquareLeftSidebar onOpenCompose={() => setIsComposeOpen(true)} />

          {/* Main Content Area */}
          <main className="flex-1 max-w-2xl min-w-0">{children}</main>

          {/* Right Trending & Spotlight Sidebar */}
          <TrendingSidebar />
        </div>
      </div>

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
