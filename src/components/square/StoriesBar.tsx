"use client";

import React from "react";
import Link from "next/link";
import { Story } from "@/lib/mock-data/types";
import { currentUser } from "@/lib/mock-data/users";

interface StoriesBarProps {
  stories: Story[];
  onAddStory?: () => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({ stories, onAddStory }) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-3 px-1">
      <div className="flex items-center gap-4 min-w-max">
        {/* Current user Add Story button */}
        <button
          onClick={onAddStory}
          className="flex flex-col items-center gap-1.5 group cursor-pointer"
        >
          <div className="relative w-15 h-15 rounded-full p-0.5 border-2 border-dashed border-white/20 group-hover:border-white/50 transition-all flex items-center justify-center bg-white/5">
            <img
              src={currentUser.avatar}
              alt="Your Story"
              className="w-12 h-12 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 m-auto w-6 h-6 rounded-full bg-white text-black font-bold flex items-center justify-center text-xs shadow-md">
              +
            </div>
          </div>
          <span className="text-[11px] text-white/60 font-medium group-hover:text-white transition-colors">
            Your Story
          </span>
        </button>

        {/* Stories list */}
        {stories.map((story) => (
          <Link
            key={story.id}
            href={`/dashboard/square/profile/${story.user.id}`}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
          >
            <div
              className={`relative w-15 h-15 rounded-full p-[2px] transition-transform duration-200 group-hover:scale-105 ${
                story.isLive
                  ? "bg-gradient-to-tr from-red-600 via-rose-500 to-amber-500 animate-pulse"
                  : story.hasUnwatched
                  ? "bg-gradient-to-tr from-emerald-500 via-teal-400 to-blue-500"
                  : "bg-white/10"
              }`}
            >
              <img
                src={story.user.avatar}
                alt={story.user.name}
                className="w-full h-full rounded-full object-cover bg-black p-[2px]"
              />
              {story.isLive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full border border-black uppercase tracking-wider">
                  LIVE
                </span>
              )}
            </div>
            <span className="text-[11px] text-white/80 font-medium truncate max-w-[68px] group-hover:text-white">
              {story.user.name.split(" ")[0]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
