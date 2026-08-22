"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { SquareLayout } from "@/components/square/SquareLayout";
import { ProfileCard } from "@/components/square/ProfileCard";
import { FeedCard } from "@/components/square/FeedCard";
import { getUserById } from "@/lib/mock-data/users";
import { posts } from "@/lib/mock-data/posts";

export default function UserProfilePage() {
  const params = useParams();
  const userId = (params?.id as string) || "u1";
  const user = getUserById(userId) || getUserById("u1")!;

  const [activeTab, setActiveTab] = useState<"posts" | "activities" | "likes">("posts");

  const userPosts = posts.filter((p) => p.author.id === user.id);

  return (
    <SquareLayout>
      <div className="space-y-4">
        {/* Profile Card Header */}
        <ProfileCard user={user} />

        {/* Profile Navigation Tabs */}
        <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] overflow-hidden backdrop-blur-[14px]">
          <div className="flex border-b border-white/12 px-2">
            {(["posts", "activities", "likes"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3.5 text-sm font-semibold capitalize transition-all cursor-pointer relative ${
                  activeTab === tab ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-4 space-y-4">
            {activeTab === "posts" && (
              userPosts.length > 0 ? (
                userPosts.map((post) => <FeedCard key={post.id} post={post} />)
              ) : (
                <div className="py-8 text-center text-white/50 text-xs">
                  No posts from this user yet.
                </div>
              )
            )}

            {activeTab === "activities" && (
              <div className="py-8 text-center text-white/50 text-xs">
                Scheduled activities and streams will appear here.
              </div>
            )}

            {activeTab === "likes" && (
              <div className="py-8 text-center text-white/50 text-xs">
                Liked posts are private to the user.
              </div>
            )}
          </div>
        </div>
      </div>
    </SquareLayout>
  );
}
