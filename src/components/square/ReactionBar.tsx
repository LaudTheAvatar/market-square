"use client";

import React, { useState } from "react";

interface ReactionBarProps {
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  bookmarksCount: number;
  initialLiked?: boolean;
  initialReposted?: boolean;
  initialBookmarked?: boolean;
  onCommentClick?: () => void;
  onShareClick?: () => void;
}

export const ReactionBar: React.FC<ReactionBarProps> = ({
  likesCount: defaultLikes,
  commentsCount,
  repostsCount: defaultReposts,
  bookmarksCount: defaultBookmarks,
  initialLiked = false,
  initialReposted = false,
  initialBookmarked = false,
  onCommentClick,
  onShareClick,
}) => {
  const [liked, setLiked] = useState(initialLiked);
  const [likes, setLikes] = useState(defaultLikes);

  const [reposted, setReposted] = useState(initialReposted);
  const [reposts, setReposts] = useState(defaultReposts);

  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [bookmarks, setBookmarks] = useState(defaultBookmarks);

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (liked) {
      setLikes((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setLiked(true);
    }
  };

  const toggleRepost = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (reposted) {
      setReposts((prev) => prev - 1);
      setReposted(false);
    } else {
      setReposts((prev) => prev + 1);
      setReposted(true);
    }
  };

  const toggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      setBookmarks((prev) => prev - 1);
      setBookmarked(false);
    } else {
      setBookmarks((prev) => prev + 1);
      setBookmarked(true);
    }
  };

  return (
    <div className="flex items-center justify-between text-xs text-white/50 pt-3 border-t border-white/10 mt-3">
      {/* Comment */}
      <button
        onClick={onCommentClick}
        className="flex items-center gap-1.5 hover:text-blue-400 transition-colors group cursor-pointer"
        title="Reply"
      >
        <div className="p-1.5 rounded-full group-hover:bg-blue-500/10 transition-colors">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM4 16V4h16v12H4z" />
          </svg>
        </div>
        <span>{commentsCount}</span>
      </button>

      {/* Repost */}
      <button
        onClick={toggleRepost}
        className={`flex items-center gap-1.5 transition-colors group cursor-pointer ${
          reposted ? "text-emerald-400 font-semibold" : "hover:text-emerald-400"
        }`}
        title="Repost"
      >
        <div className="p-1.5 rounded-full group-hover:bg-emerald-500/10 transition-colors">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19 7v4H5.83l2.58-2.59L7 7l-5 5 5 5 1.41-1.41L5.83 13H21V7h-2z" />
          </svg>
        </div>
        <span>{reposts}</span>
      </button>

      {/* Like */}
      <button
        onClick={toggleLike}
        className={`flex items-center gap-1.5 transition-colors group cursor-pointer ${
          liked ? "text-rose-500 font-semibold" : "hover:text-rose-400"
        }`}
        title="Like"
      >
        <div className="p-1.5 rounded-full group-hover:bg-rose-500/10 transition-colors">
          <svg
            className={`w-4 h-4 transition-transform ${
              liked ? "fill-current scale-110" : "fill-current"
            }`}
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <span>{likes}</span>
      </button>

      {/* Bookmark */}
      <button
        onClick={toggleBookmark}
        className={`flex items-center gap-1.5 transition-colors group cursor-pointer ${
          bookmarked ? "text-amber-400 font-semibold" : "hover:text-amber-400"
        }`}
        title="Save Bookmark"
      >
        <div className="p-1.5 rounded-full group-hover:bg-amber-500/10 transition-colors">
          <svg
            className={`w-4 h-4 ${bookmarked ? "fill-current" : "fill-current"}`}
            viewBox="0 0 24 24"
          >
            <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
          </svg>
        </div>
        <span>{bookmarks}</span>
      </button>

      {/* Share */}
      <button
        onClick={onShareClick}
        className="flex items-center gap-1.5 hover:text-white transition-colors group cursor-pointer"
        title="Share Post"
      >
        <div className="p-1.5 rounded-full group-hover:bg-white/10 transition-colors">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
          </svg>
        </div>
      </button>
    </div>
  );
};
