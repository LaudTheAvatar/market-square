"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SquareLayout } from "@/components/square/SquareLayout";
import { FeedCard } from "@/components/square/FeedCard";
import { ProfileCard } from "@/components/square/ProfileCard";
import { posts } from "@/lib/mock-data/posts";
import { users } from "@/lib/mock-data/users";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"top" | "people" | "posts">("top");

  const matchingUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.handle.toLowerCase().includes(query.toLowerCase()) ||
      u.bio.toLowerCase().includes(query.toLowerCase())
  );

  const matchingPosts = posts.filter(
    (p) =>
      p.content.toLowerCase().includes(query.toLowerCase()) ||
      p.author.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Search Header */}
      <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-4 backdrop-blur-[14px]">
        <div className="relative w-full mb-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts, citizens, topics..."
            className="w-full bg-white/[0.06] border border-white/15 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none"
          />
        </div>

        <div className="flex border-b border-white/10">
          {(["top", "people", "posts"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-semibold capitalize cursor-pointer transition-colors relative ${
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
      </div>

      {/* Results */}
      <div className="space-y-4">
        {(activeTab === "top" || activeTab === "people") && matchingUsers.length > 0 && (
          <div className="rounded-[22px] border border-white/18 bg-[rgba(16,16,18,0.62)] p-4 backdrop-blur-[14px] space-y-3">
            <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider">People</h3>
            <div className="space-y-2">
              {matchingUsers.map((u) => (
                <ProfileCard key={u.id} user={u} compact />
              ))}
            </div>
          </div>
        )}

        {(activeTab === "top" || activeTab === "posts") && (
          <div className="space-y-4">
            {matchingPosts.length > 0 ? (
              matchingPosts.map((p) => <FeedCard key={p.id} post={p} />)
            ) : (
              <div className="py-12 text-center text-white/40 text-xs">
                No matching posts found for "{query}". Try another search term!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <SquareLayout>
      <Suspense fallback={<div className="py-12 text-center text-white/50 text-xs">Loading search results...</div>}>
        <SearchContent />
      </Suspense>
    </SquareLayout>
  );
}
