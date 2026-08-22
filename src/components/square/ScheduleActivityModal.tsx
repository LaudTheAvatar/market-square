"use client";

import React, { useState } from "react";

interface ScheduleActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduled?: () => void;
}

export const ScheduleActivityModal: React.FC<ScheduleActivityModalProps> = ({
  isOpen,
  onClose,
  onScheduled,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"stream" | "game" | "event">("stream");
  const [accessType, setAccessType] = useState<"free" | "ticketed">("free");
  const [price, setPrice] = useState("1.00");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    alert(`Activity "${title}" scheduled successfully! It will surface on Market Square.`);
    if (onScheduled) onScheduled();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-md rounded-[24px] border border-white/20 bg-[rgba(16,16,18,0.95)] p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">Schedule Activity / Stream</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 text-white/70 hover:text-white flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="text-xs font-semibold text-white/70 block mb-1">
              Activity Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Live Trading Session or Podcast Episode"
              className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-white/70 block mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell viewers what to expect..."
              rows={3}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-neutral-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="stream">Native Stream 🔴</option>
                <option value="event">Scheduled Event 📅</option>
                <option value="game">Prediction Game 🎯</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">
                Access Tier
              </label>
              <select
                value={accessType}
                onChange={(e) => setAccessType(e.target.value as any)}
                className="w-full bg-neutral-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="free">Free Access</option>
                <option value="ticketed">Ticketed ($1.00 Tier)</option>
              </select>
            </div>
          </div>

          {accessType === "ticketed" && (
            <div>
              <label className="text-xs font-semibold text-white/70 block mb-1">
                Ticket Price ($)
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="1.00"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          )}

          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs text-white/70 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 shadow-lg cursor-pointer"
            >
              Confirm Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
