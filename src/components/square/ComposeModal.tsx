"use client";

import React, { useState } from "react";
import { currentUser } from "@/lib/mock-data/users";
import { ContentType, Post } from "@/lib/mock-data/types";

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated: (post: Post) => void;
  onScheduleClick?: () => void;
}

export const ComposeModal: React.FC<ComposeModalProps> = ({
  isOpen,
  onClose,
  onPostCreated,
  onScheduleClick,
}) => {
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState<ContentType>("post");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaHref, setCtaHref] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const newPost: Post = {
      id: `p_${Date.now()}`,
      author: currentUser,
      content: content.trim(),
      contentType,
      cta: ctaLabel ? { label: ctaLabel, href: ctaHref || "#" } : undefined,
      likes: 0,
      comments: 0,
      reposts: 0,
      bookmarks: 0,
      isLiked: false,
      isReposted: false,
      isBookmarked: false,
      createdAt: "Just now",
    };

    onPostCreated(newPost);
    setContent("");
    setCtaLabel("");
    setCtaHref("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-[24px] border border-white/20 bg-[rgba(16,16,18,0.95)] p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">Create Market Post</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 text-white/70 hover:text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="flex items-start gap-3">
            <img
              src={currentUser.avatar}
              alt="You"
              className="w-10 h-10 rounded-full border border-white/20 shrink-0"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's happening in Market Square? Share updates, trades, or streams..."
              rows={4}
              className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none resize-none"
              autoFocus
            />
          </div>

          {/* Content Type Selection */}
          <div className="flex items-center gap-2 pt-2 border-t border-white/10 overflow-x-auto no-scrollbar">
            <span className="text-xs text-white/50 shrink-0">Category:</span>
            {(["post", "update", "announcement", "live"] as ContentType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setContentType(type)}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                  contentType === type
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/60 hover:bg-white/10"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Optional Direct Transaction CTA */}
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <label className="text-xs font-semibold text-white/60 block">
              Attach Direct Transaction CTA (Optional)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                placeholder="Button text (e.g. Buy Gold)"
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none"
              />
              <input
                type="text"
                value={ctaHref}
                onChange={(e) => setCtaHref(e.target.value)}
                placeholder="Link destination"
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none"
              />
            </div>
          </div>

          {/* Actions Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={onScheduleClick}
              className="text-xs text-amber-400 font-semibold hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <span>📅 Schedule Stream / Event</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs text-white/70 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!content.trim()}
                className="px-6 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg"
              >
                Publish Post
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
