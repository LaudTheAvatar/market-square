"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SquareLayout } from "@/components/square/SquareLayout";
import { initialConversations } from "@/lib/mock-data/messages";
import { currentUser, users, getUserById } from "@/lib/mock-data/users";
import { Conversation, Message, User } from "@/lib/mock-data/types";
import { StatusBadge } from "@/components/square/StatusBadge";

function MessagesContent() {
  const searchParams = useSearchParams();
  const targetUserId = searchParams.get("user");

  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConvId, setActiveConvId] = useState<string>(initialConversations[0].id);
  const [showMobileChat, setShowMobileChat] = useState<boolean>(false);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewDmOpen, setIsNewDmOpen] = useState(false);

  useEffect(() => {
    if (targetUserId) {
      const existing = conversations.find((c) => c.participant.id === targetUserId);
      if (existing) {
        setActiveConvId(existing.id);
        setShowMobileChat(true);
      } else {
        const targetUser = getUserById(targetUserId);
        if (targetUser) {
          const newConv: Conversation = {
            id: `conv_${Date.now()}`,
            participant: targetUser,
            lastMessage: "Started direct conversation",
            lastMessageTime: "Just now",
            unreadCount: 0,
            messages: [
              {
                id: `m_init_${Date.now()}`,
                senderId: currentUser.id,
                text: `Hi ${targetUser.name}! Connected via Market Square.`,
                timestamp: "Just now",
              },
            ],
          };
          setConversations((prev) => [newConv, ...prev]);
          setActiveConvId(newConv.id);
          setShowMobileChat(true);
        }
      }
    }
  }, [targetUserId]);

  const activeConv = conversations.find((c) => c.id === activeConvId) || conversations[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMsg: Message = {
      id: `m_${Date.now()}`,
      senderId: currentUser.id,
      text: messageInput.trim(),
      timestamp: "Just now",
    };

    const updatedConvs = conversations.map((c) => {
      if (c.id === activeConv.id) {
        return {
          ...c,
          lastMessage: newMsg.text,
          lastMessageTime: "Just now",
          messages: [...c.messages, newMsg],
        };
      }
      return c;
    });

    setConversations(updatedConvs);
    setMessageInput("");
  };

  const handleStartNewDm = (targetUser: User) => {
    const existing = conversations.find((c) => c.participant.id === targetUser.id);
    if (existing) {
      setActiveConvId(existing.id);
    } else {
      const newConv: Conversation = {
        id: `conv_${Date.now()}`,
        participant: targetUser,
        lastMessage: "Direct conversation started",
        lastMessageTime: "Just now",
        unreadCount: 0,
        messages: [],
      };
      setConversations([newConv, ...conversations]);
      setActiveConvId(newConv.id);
    }
    setShowMobileChat(true);
    setIsNewDmOpen(false);
  };

  const filteredConversations = conversations.filter((c) =>
    c.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.participant.handle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="rounded-[24px] border border-white/18 bg-[rgba(16,16,18,0.62)] backdrop-blur-[14px] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[680px]">
      {/* Left: Conversations List (Hidden on mobile if chat active) */}
      <div className={`w-full md:w-80 border-r border-white/12 flex-col h-full bg-black/40 ${showMobileChat ? "hidden md:flex" : "flex"}`}>
        <div className="p-4 border-b border-white/12 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-white">Direct Messages</h2>
            <button
              onClick={() => setIsNewDmOpen(true)}
              className="w-7 h-7 rounded-full bg-white text-black font-bold text-xs flex items-center justify-center hover:bg-white/90 transition-all cursor-pointer shadow-sm"
              title="New Message"
            >
              +
            </button>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full bg-white/[0.05] border border-white/12 rounded-full px-3.5 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none"
          />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-white/5">
          {filteredConversations.map((c) => {
            const isActive = c.id === activeConv?.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveConvId(c.id);
                  setShowMobileChat(true);
                }}
                className={`w-full p-3.5 flex items-start gap-3 transition-colors text-left cursor-pointer ${
                  isActive ? "bg-white/10" : "hover:bg-white/[0.04]"
                }`}
              >
                <img
                  src={c.participant.avatar}
                  alt={c.participant.name}
                  className="w-10 h-10 rounded-full bg-white/10 shrink-0 border border-white/15"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-white truncate">{c.participant.name}</span>
                    <span className="text-[10px] text-white/40 shrink-0">{c.lastMessageTime}</span>
                  </div>
                  <p className="text-xs text-white/60 truncate mt-0.5 font-light">{c.lastMessage}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Chat Area (Hidden on mobile if chat not active) */}
      <div className={`flex-1 flex-col h-full bg-black/20 ${showMobileChat ? "flex" : "hidden md:flex"}`}>
        {/* Chat Header */}
        <div className="p-3.5 border-b border-white/12 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            {/* Mobile Back Button */}
            <button
              onClick={() => setShowMobileChat(false)}
              className="md:hidden p-1.5 rounded-lg bg-white/10 text-white text-xs font-bold"
            >
              ← Back
            </button>
            <img
              src={activeConv.participant.avatar}
              alt={activeConv.participant.name}
              className="w-9 h-9 rounded-full bg-white/10 border border-white/20"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs text-white">{activeConv.participant.name}</span>
                <StatusBadge status={activeConv.participant.status} size="sm" />
              </div>
              <span className="text-[11px] text-white/50">{activeConv.participant.handle}</span>
            </div>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </span>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 p-4 overflow-y-auto no-scrollbar space-y-3">
          {activeConv.messages.length > 0 ? (
            activeConv.messages.map((m) => {
              const isMe = m.senderId === currentUser.id;
              return (
                <div key={m.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-xs leading-relaxed ${
                      isMe
                        ? "bg-white text-black font-medium rounded-br-none shadow-md"
                        : "bg-white/10 text-white border border-white/10 rounded-bl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-white/40 mt-1 px-1">{m.timestamp}</span>
                </div>
              );
            })
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-white/40">
              No messages yet. Send a message to start chatting!
            </div>
          )}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-white/12 flex items-center gap-2 bg-white/[0.02]">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder={`Message ${activeConv.participant.name}...`}
            className="flex-1 bg-white/[0.06] border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/30"
          />
          <button
            type="submit"
            disabled={!messageInput.trim()}
            className="px-5 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 disabled:opacity-40 cursor-pointer shadow-md"
          >
            Send
          </button>
        </form>
      </div>

      {/* New DM Modal */}
      {isNewDmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-[24px] border border-white/20 bg-[rgba(16,16,18,0.95)] p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-sm text-white">New Direct Message</h3>
              <button onClick={() => setIsNewDmOpen(false)} className="text-white/60 hover:text-white">
                ✕
              </button>
            </div>
            <div className="mt-3 space-y-2 max-h-60 overflow-y-auto no-scrollbar">
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => handleStartNewDm(u)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-all text-left"
                >
                  <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full bg-white/10" />
                  <div>
                    <span className="font-bold text-xs text-white block">{u.name}</span>
                    <span className="text-[10px] text-white/50 block">{u.handle}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MessagesPage() {
  return (
    <SquareLayout>
      <Suspense fallback={<div className="py-12 text-center text-white/50 text-xs">Loading conversations...</div>}>
        <MessagesContent />
      </Suspense>
    </SquareLayout>
  );
}
