"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Post } from "@/lib/mock-data/types";
import { StatusBadge } from "./StatusBadge";
import { ReactionBar } from "./ReactionBar";
import { CommentThread } from "./CommentThread";

interface FeedCardProps {
  post: Post;
}

export const FeedCard: React.FC<FeedCardProps> = ({ post }) => {
  const [showComments, setShowComments] = useState(false);

  const contentTypeBadge = {
    announcement: { label: "Announcement", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
    live: { label: "🔴 Native Stream", color: "bg-red-500/20 text-red-300 border-red-500/30 animate-pulse" },
    update: { label: "Market Update", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
    event: { label: "Scheduled Event", color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
    product: { label: "ARK Store Item", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
    post: null,
  }[post.contentType];

  return (
    <article className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_18px_50px_-20px_rgba(0,0,0,0.9)] hover:border-white/25 transition-all duration-200">
      {/* Pinned banner */}
      {post.isPinned && (
        <div className="flex items-center gap-1.5 text-xs text-white/50 mb-3 font-medium">
          <svg className="w-3.5 h-3.5 fill-current text-amber-400" viewBox="0 0 24 24">
            <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
          </svg>
          <span>Pinned Announcement</span>
        </div>
      )}

      {/* Author Header */}
      <div className="flex items-start justify-between gap-3">
        <Link href={`/dashboard/square/profile/${post.author.id}`} className="flex items-center gap-3 group min-w-0">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-11 h-11 rounded-full bg-white/10 border border-white/15 shrink-0 group-hover:border-white/40 transition-colors"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-bold text-sm text-white group-hover:underline truncate">
                {post.author.name}
              </span>
              <StatusBadge status={post.author.status} size="sm" />
            </div>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="truncate">{post.author.handle}</span>
              <span>•</span>
              <time>{post.createdAt}</time>
            </div>
          </div>
        </Link>

        {contentTypeBadge && (
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${contentTypeBadge.color} shrink-0`}>
            {contentTypeBadge.label}
          </span>
        )}
      </div>

      {/* Content Text */}
      <p className="mt-3.5 text-sm text-white/90 leading-relaxed whitespace-pre-line font-light">
        {post.content}
      </p>

      {/* Media Attachment */}
      {post.media && (
        <div className="mt-3.5 rounded-2xl overflow-hidden border border-white/15 max-h-96 relative bg-black/40">
          {post.media.type === "image" ? (
            <img
              src={post.media.url}
              alt={post.media.alt || "Post attachment"}
              className="w-full h-full object-cover max-h-96 hover:scale-[1.01] transition-transform duration-300"
            />
          ) : (
            <video
              src={post.media.url}
              controls
              className="w-full max-h-96"
            />
          )}
        </div>
      )}

      {/* CTA Button Link */}
      {post.cta && (
        <div className="mt-3.5 p-3 rounded-2xl bg-white/[0.04] border border-white/12 flex items-center justify-between gap-3 hover:bg-white/[0.08] transition-colors">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="text-xs text-white/80 font-medium truncate">
              Direct Transaction / Access Action
            </span>
          </div>
          <Link
            href={post.cta.href}
            className="px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 transition-all shrink-0 shadow-sm"
          >
            {post.cta.label} →
          </Link>
        </div>
      )}

      {/* Reaction Bar */}
      <ReactionBar
        likesCount={post.likes}
        commentsCount={post.comments}
        repostsCount={post.reposts}
        bookmarksCount={post.bookmarks}
        initialLiked={post.isLiked}
        initialReposted={post.isReposted}
        initialBookmarked={post.isBookmarked}
        onCommentClick={() => setShowComments(!showComments)}
        onShareClick={() => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
            alert("Post link copied to clipboard!");
          }
        }}
      />

      {/* Comment Thread */}
      {showComments && <CommentThread postId={post.id} />}
    </article>
  );
};
