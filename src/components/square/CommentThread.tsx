"use client";

import React, { useState } from "react";
import { Comment } from "@/lib/mock-data/types";
import { currentUser, users } from "@/lib/mock-data/users";

interface CommentThreadProps {
  postId: string;
}

const mockComments: Comment[] = [
  {
    id: "c1",
    author: users[1], // Kwame
    content: "This is exactly what Market needed. The direct line from feed into ARK Store is smooth!",
    likes: 12,
    isLiked: false,
    createdAt: "15m ago",
  },
  {
    id: "c2",
    author: users[4], // Chidi
    content: "Can't wait for the live trading stream tonight 🔥",
    likes: 5,
    isLiked: true,
    createdAt: "8m ago",
  },
];

export const CommentThread: React.FC<CommentThreadProps> = ({ postId }) => {
  const [commentList, setCommentList] = useState<Comment[]>(mockComments);
  const [newCommentText, setNewCommentText] = useState("");

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      author: currentUser,
      content: newCommentText.trim(),
      likes: 0,
      isLiked: false,
      createdAt: "Just now",
    };

    setCommentList([newComment, ...commentList]);
    setNewCommentText("");
  };

  return (
    <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
      {/* Input box */}
      <form onSubmit={handleAddComment} className="flex gap-2 items-center">
        <img
          src={currentUser.avatar}
          alt="You"
          className="w-8 h-8 rounded-full border border-white/20 bg-white/10 shrink-0"
        />
        <input
          type="text"
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          placeholder="Post your reply..."
          className="w-full bg-white/[0.05] border border-white/15 rounded-full px-4 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/30"
        />
        <button
          type="submit"
          disabled={!newCommentText.trim()}
          className="px-3.5 py-1.5 rounded-full bg-white text-black font-semibold text-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
        >
          Reply
        </button>
      </form>

      {/* List */}
      <div className="space-y-3 pt-2">
        {commentList.map((comment) => (
          <div key={comment.id} className="flex items-start gap-2.5 text-xs">
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              className="w-7 h-7 rounded-full bg-white/10 shrink-0 mt-0.5"
            />
            <div className="flex-1 bg-white/[0.03] p-2.5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{comment.author.name}</span>
                <span className="text-[10px] text-white/40">{comment.createdAt}</span>
              </div>
              <p className="text-white/80 mt-1 font-light leading-snug">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
