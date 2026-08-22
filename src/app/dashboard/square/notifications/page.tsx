"use client";

import React, { useState } from "react";
import { SquareLayout } from "@/components/square/SquareLayout";
import { notifications as initialNotifications } from "@/lib/mock-data/trending";

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "mentions" | "live">("all");

  const filteredNotifs = notifs.filter((n) => {
    if (filter === "mentions") return n.type === "comment" || n.type === "mention";
    if (filter === "live") return n.type === "live" || n.type === "event_reminder";
    return true;
  });

  return (
    <SquareLayout>
      <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px] shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/12 pb-3">
          <h2 className="font-bold text-lg text-white">Notifications</h2>
          <button
            onClick={() => setNotifs(notifs.map((n) => ({ ...n, read: true })))}
            className="text-xs text-amber-400 font-semibold hover:underline"
          >
            Mark all as read
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2">
          {(["all", "mentions", "live"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                filter === tab ? "bg-white text-black" : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notification items */}
        <div className="space-y-3 pt-2">
          {filteredNotifs.length > 0 ? (
            filteredNotifs.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                  n.read ? "bg-white/[0.02] border-white/5 opacity-75" : "bg-white/[0.06] border-white/15 shadow-md"
                }`}
              >
                <img
                  src={n.actor.avatar}
                  alt={n.actor.name}
                  className="w-10 h-10 rounded-full bg-white/10 shrink-0 border border-white/20"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/90 leading-snug">
                    <strong className="font-bold text-white">{n.actor.name}</strong>{" "}
                    {n.type === "live" && "started a live stream broadcast."}
                    {n.type === "follow" && "is now following your updates."}
                    {n.type === "like" && "liked your post."}
                    {n.type === "event_reminder" && "reminded you about an upcoming event."}
                  </p>
                  {n.target?.preview && (
                    <div className="mt-2 text-xs text-white/60 bg-white/5 p-2 rounded-xl border border-white/10">
                      "{n.target.preview}"
                    </div>
                  )}
                  <span className="text-xs text-white/40 block mt-2">{n.createdAt}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-white/40 text-xs">
              No notifications for this filter.
            </div>
          )}
        </div>
      </div>
    </SquareLayout>
  );
}
