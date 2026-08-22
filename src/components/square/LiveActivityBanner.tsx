"use client";

import React from "react";
import Link from "next/link";
import { Activity } from "@/lib/mock-data/types";
import { StatusBadge } from "./StatusBadge";

interface LiveActivityBannerProps {
  activity: Activity;
}

export const LiveActivityBanner: React.FC<LiveActivityBannerProps> = ({ activity }) => {
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-red-500/30 bg-gradient-to-r from-red-950/40 via-black to-neutral-900/80 p-5 shadow-2xl backdrop-blur-[14px]">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
        <div className="flex items-start gap-4">
          <Link href={`/dashboard/square/stream/${activity.id}`} className="relative shrink-0 rounded-2xl overflow-hidden w-28 h-20 border border-white/20 shadow-md group">
            <img
              src={activity.thumbnail}
              alt={activity.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="w-8 h-8 rounded-full bg-white/90 text-black flex items-center justify-center font-bold text-xs pl-0.5 shadow-lg">
                ▶
              </span>
            </div>
            <span className="absolute top-1.5 left-1.5 bg-red-600 text-white font-extrabold text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
              LIVE
            </span>
          </Link>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-red-400 tracking-wide uppercase">
                TikTok Live & Arcade Arena
              </span>
              {activity.viewerCount && (
                <span className="text-xs text-white/50 bg-white/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                  {activity.viewerCount.toLocaleString()} watching
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold text-white mt-1 leading-snug">
              {activity.title}
            </h3>

            <div className="flex items-center gap-2 mt-2">
              <img
                src={activity.host.avatar}
                alt={activity.host.name}
                className="w-5 h-5 rounded-full border border-white/20"
              />
              <span className="text-xs text-white/80 font-medium">
                Hosted by {activity.host.name}
              </span>
              <StatusBadge status={activity.host.status} size="sm" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
          <Link
            href={`/dashboard/square/stream/${activity.id}`}
            className="w-full md:w-auto px-6 py-2.5 rounded-full bg-red-600 text-white font-bold text-sm hover:bg-red-500 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse"
          >
            <span>▶ Join TikTok Live Arena</span>
            {activity.accessType === "ticketed" && activity.price && (
              <span className="bg-black/20 px-2 py-0.5 rounded-full text-xs font-bold">
                {activity.price}
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};
