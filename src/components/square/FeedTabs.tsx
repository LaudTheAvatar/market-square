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
    <div className="flex items-center border-b border-white/12 px-2 bg-black/40 backdrop-blur-md sticky top-0 z-30">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium transition-all relative cursor-pointer ${
              isActive ? "text-white font-bold" : "text-white/50 hover:text-white/80"
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge && (
              <span className="bg-red-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full">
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
