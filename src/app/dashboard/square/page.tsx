"use client";

import React, { useState } from "react";
import { SquareLayout } from "@/components/square/SquareLayout";
import { StoriesBar } from "@/components/square/StoriesBar";
import { LiveActivityBanner } from "@/components/square/LiveActivityBanner";
import { FeedTabs } from "@/components/square/FeedTabs";
import { FeedCard } from "@/components/square/FeedCard";
import { posts as initialPosts } from "@/lib/mock-data/posts";
import { stories, activities } from "@/lib/mock-data/activities";
import { FeedTab, Post } from "@/lib/mock-data/types";

export default function MarketSquareFeedPage() {
  const [activeTab, setActiveTab] = useState<FeedTab>("for_you");
  const [postList, setPostList] = useState<Post[]>(initialPosts);

  const liveActivity = activities.find((a) => a.state === "live");

  const handlePostCreated = (newPost: Post) => {
    setPostList([newPost, ...postList]);
  };

  // Filter posts based on active tab
  const filteredPosts = postList.filter((post) => {
    if (activeTab === "following") return post.author.isFollowing || post.author.id === "me";
    if (activeTab === "live") return post.contentType === "live";
    if (activeTab === "trending") return post.likes > 500;
    return true; // for_you
  });

  return (
    <SquareLayout onPostCreated={handlePostCreated}>
      <div className="space-y-5">
        {/* Stories Strip */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-2 backdrop-blur-[14px]">
          <StoriesBar stories={stories} />
        </div>

        {/* Live Native Stream Banner (if live stream active) */}
        {liveActivity && <LiveActivityBanner activity={liveActivity} />}

        {/* Feed Navigation Tabs */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] overflow-hidden backdrop-blur-[14px]">
          <FeedTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Posts Timeline */}
          <div className="p-4 space-y-4">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => <FeedCard key={post.id} post={post} />)
            ) : (
              <div className="py-12 text-center text-white/50 text-sm">
                No posts found for this tab yet. Be the first to share an update!
              </div>
            )}
          </div>
        </div>
      </div>
    </SquareLayout>
  );
}
