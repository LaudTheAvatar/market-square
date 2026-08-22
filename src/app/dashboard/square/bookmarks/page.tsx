"use client";

import React from "react";
import { SquareLayout } from "@/components/square/SquareLayout";
import { FeedCard } from "@/components/square/FeedCard";
import { posts } from "@/lib/mock-data/posts";

export default function BookmarksPage() {
  const bookmarkedPosts = posts.filter((p) => p.isBookmarked);

  return (
    <SquareLayout>
      <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-5 backdrop-blur-[14px] shadow-xl space-y-4">
        <div className="border-b border-white/12 pb-3">
          <h2 className="font-bold text-lg text-white">Saved Bookmarks</h2>
          <p className="text-xs text-white/50 font-light mt-0.5">
            Posts, streams, and activities you saved for later.
          </p>
        </div>

        <div className="space-y-4">
          {bookmarkedPosts.length > 0 ? (
            bookmarkedPosts.map((post) => <FeedCard key={post.id} post={post} />)
          ) : (
            <div className="py-12 text-center text-white/40 text-xs">
              No bookmarked posts yet. Click the bookmark icon on any post to save it here!
            </div>
          )}
        </div>
      </div>
    </SquareLayout>
  );
}
