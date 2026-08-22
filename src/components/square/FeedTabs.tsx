"use client";

import React from "react";
import { FeedTab } from "@/lib/mock-data/types";

interface FeedTabsProps {
  activeTab: FeedTab;
  onTabChange: (tab: FeedTab) => void;
}

export const FeedTabs: React.FC<FeedTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: FeedTab; label: string; badge?: string }[] = [
    { id: "for_you", label: "For You" },
    { id: "following", label: "Following" },
    { id: "live", label: "Live Streams", badge: "2" },
    { id: "trending", label: "Trending" },
  ];

  return (
    <div
      style={{
        position: "sticky",
        top: "3.5rem", // top-14 (56px)
        zIndex: 30,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
      className="flex items-center justify-around sm:justify-start border border-white/18 rounded-[20px] bg-[rgba(10,10,10,0.92)] px-2 shadow-xl mb-4 transition-all"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-1.5 px-3.5 py-3 text-xs sm:text-sm font-semibold transition-all relative cursor-pointer ${
              isActive ? "text-white font-bold" : "text-white/50 hover:text-white/80"
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="bg-red-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full animate-pulse">
                {tab.badge}
              </span>
            )}

            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full shadow-sm" />
            )}
          </button>
        );
      })}
    </div>
  );
};
