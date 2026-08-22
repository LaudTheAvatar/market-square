"use client";

import React, { useState } from "react";
import { notifications as initialNotifications } from "@/lib/mock-data/trending";

export const NotificationsFeed: React.FC = () => {
  const [notifs, setNotifs] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifs(notifs.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.95)] p-4 backdrop-blur-xl shadow-2xl space-y-3 w-80">
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <h4 className="font-bold text-sm text-white">Notifications</h4>
        <button
          onClick={markAllRead}
          className="text-xs text-white/50 hover:text-white transition-colors"
        >
          Mark read
        </button>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto no-scrollbar">
        {notifs.map((n) => (
          <div
            key={n.id}
            className={`p-2.5 rounded-xl border transition-colors flex items-start gap-2.5 text-xs ${
              n.read
                ? "bg-white/[0.02] border-white/5 opacity-70"
                : "bg-white/[0.06] border-white/15"
            }`}
          >
            <img
              src={n.actor.avatar}
              alt={n.actor.name}
              className="w-7 h-7 rounded-full bg-white/10 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white/90 leading-tight">
                <strong className="font-semibold text-white">{n.actor.name}</strong>{" "}
                {n.type === "live" && "is streaming live now!"}
                {n.type === "follow" && "started following you."}
                {n.type === "like" && "liked your post."}
                {n.type === "event_reminder" && "reminded you about an upcoming event."}
              </p>
              {n.target?.preview && (
                <p className="text-[11px] text-white/50 mt-1 truncate bg-white/5 p-1 rounded-md">
                  "{n.target.preview}"
                </p>
              )}
              <span className="text-[10px] text-white/40 block mt-1">{n.createdAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
