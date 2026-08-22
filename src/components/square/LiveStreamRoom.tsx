"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Activity, User } from "@/lib/mock-data/types";
import { currentUser, users } from "@/lib/mock-data/users";
import { StatusBadge } from "./StatusBadge";

interface LiveStreamRoomProps {
  activity: Activity;
  onClose?: () => void;
}

interface StreamComment {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

const initialStreamComments: StreamComment[] = [
  { id: "sc1", user: users[1], text: "Kwame's knight sac on f7 was brilliant!! 🔥", timestamp: "Just now" },
  { id: "sc2", user: users[3], text: "Putting 50 KASH on Chidi to turn this around!", timestamp: "Just now" },
  { id: "sc3", user: users[4], text: "Watch out for the rook file pin! ♟️", timestamp: "Just now" },
  { id: "sc4", user: users[5], text: "This Arcade chess staking match is crazy intense 🎯", timestamp: "1m ago" },
  { id: "sc5", user: users[0], text: "Welcome everyone to The Last Man Live Arena!", timestamp: "2m ago" },
];

export const LiveStreamRoom: React.FC<LiveStreamRoomProps> = ({ activity, onClose }) => {
  const [viewMode, setViewMode] = useState<"chess" | "video">("chess");
  const [comments, setComments] = useState<StreamComment[]>(initialStreamComments);
  const [chatInput, setChatInput] = useState("");
  const [likeCount, setLikeCount] = useState(1420);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; left: number }[]>([]);
  const [userStake, setUserStake] = useState<{ player: string; amount: number } | null>(null);

  const commentsEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  // Simulate incoming live chat comments periodically like TikTok Live
  useEffect(() => {
    const randomMessages = [
      "Checkmate incoming in 3 moves!!",
      "Kwame is playing bullet speed ⚡",
      "Who's winning the $500 stake pool?",
      "Market Square live streams are top tier 🔥",
      "Chidi needs a queen trade now!",
    ];

    const interval = setInterval(() => {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomText = randomMessages[Math.floor(Math.random() * randomMessages.length)];
      const newComment: StreamComment = {
        id: `sc_${Date.now()}`,
        user: randomUser,
        text: randomText,
        timestamp: "Just now",
      };
      setComments((prev) => [...prev.slice(-20), newComment]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newComment: StreamComment = {
      id: `sc_${Date.now()}`,
      user: currentUser,
      text: chatInput.trim(),
      timestamp: "Just now",
    };

    setComments((prev) => [...prev, newComment]);
    setChatInput("");
  };

  const handleLike = () => {
    setLikeCount((prev) => prev + 1);
    const newHeart = { id: Date.now(), left: Math.random() * 60 + 20 };
    setFloatingHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1500);
  };

  const handlePlaceStake = (player: string, amount: number) => {
    setUserStake({ player, amount });
    alert(`Successfully staked $${amount} on ${player}! Winner receives payout from $500 Pool.`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col lg:flex-row overflow-hidden font-sans">
      {/* LEFT / CENTER: Stream Player & Chess Arena */}
      <div className="flex-1 relative bg-neutral-950 flex flex-col justify-between overflow-hidden">
        {/* Stream Top Floating Controls */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
          {/* Host Info & Viewer Pill */}
          <div className="flex items-center gap-3 bg-black/60 backdrop-blur-md p-1.5 pr-4 rounded-full border border-white/15">
            <img
              src={activity.host.avatar}
              alt={activity.host.name}
              className="w-9 h-9 rounded-full border border-white/20"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs text-white">{activity.host.name}</span>
                <StatusBadge status={activity.host.status} size="sm" />
              </div>
              <span className="text-[10px] text-red-400 font-bold flex items-center gap-1 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                LIVE • {activity.viewerCount?.toLocaleString() || 3420} Viewers
              </span>
            </div>
          </div>

          {/* Mode Switcher & Close */}
          <div className="flex items-center gap-2">
            <div className="bg-black/60 backdrop-blur-md p-1 rounded-full border border-white/15 flex text-xs font-semibold">
              <button
                onClick={() => setViewMode("chess")}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  viewMode === "chess" ? "bg-white text-black font-bold" : "text-white/60 hover:text-white"
                }`}
              >
                🎮 Chess Arena
              </button>
              <button
                onClick={() => setViewMode("video")}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  viewMode === "video" ? "bg-white text-black font-bold" : "text-white/60 hover:text-white"
                }`}
              >
                📺 Video Stream
              </button>
            </div>

            {onClose ? (
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white flex items-center justify-center cursor-pointer hover:bg-white/20"
              >
                ✕
              </button>
            ) : (
              <Link
                href="/dashboard/square"
                className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-white/20"
              >
                ✕
              </Link>
            )}
          </div>
        </div>

        {/* Floating Heart Animations */}
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            style={{ left: `${heart.left}%` }}
            className="absolute bottom-20 z-30 text-2xl animate-bounce pointer-events-none transition-all duration-1000 opacity-90"
          >
            ❤️
          </div>
        ))}

        {/* Viewport Content: Chess Arcade vs Video */}
        <div className="flex-1 flex items-center justify-center p-4 relative pt-16">
          {viewMode === "chess" ? (
            /* GAMIFIED CHESS ARENA STAKING MATCH */
            <div className="w-full max-w-lg bg-neutral-900/90 border border-white/18 rounded-[24px] p-5 shadow-2xl backdrop-blur-xl flex flex-col items-center gap-4">
              {/* Match Header & Clocks */}
              <div className="w-full flex items-center justify-between bg-black/50 p-3 rounded-2xl border border-white/10">
                {/* Player 1 */}
                <div className="flex items-center gap-2">
                  <img src={users[1].avatar} alt="Kwame" className="w-8 h-8 rounded-full border border-amber-400" />
                  <div>
                    <span className="font-bold text-xs text-white block">{users[1].name}</span>
                    <span className="text-[10px] text-amber-400 font-mono font-bold">⏱️ 02:45</span>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider block">
                    VS STAKE MATCH
                  </span>
                  <span className="text-xs font-bold text-amber-400 mt-0.5 block">$500 Pool</span>
                </div>

                {/* Player 2 */}
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <span className="font-bold text-xs text-white block">{users[4].name}</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">⏱️ 03:12</span>
                  </div>
                  <img src={users[4].avatar} alt="Chidi" className="w-8 h-8 rounded-full border border-emerald-400" />
                </div>
              </div>

              {/* Interactive 8x8 Chess Board Representation */}
              <div className="w-72 h-72 border-2 border-amber-500/40 rounded-xl overflow-hidden grid grid-cols-8 grid-rows-8 shadow-2xl bg-neutral-950">
                {Array.from({ length: 64 }).map((_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const isDark = (row + col) % 2 === 1;

                  // Chess Piece Layout Simulation
                  let piece = "";
                  if (i === 0) piece = "♜";
                  if (i === 1) piece = "♞";
                  if (i === 2) piece = "♝";
                  if (i === 3) piece = "♛";
                  if (i === 4) piece = "♚";
                  if (i === 5) piece = "♝";
                  if (i === 6) piece = "♞";
                  if (i === 7) piece = "♜";
                  if (row === 1) piece = "♟";

                  if (i === 56) piece = "♖";
                  if (i === 57) piece = "♘";
                  if (i === 58) piece = "♗";
                  if (i === 59) piece = "♕";
                  if (i === 60) piece = "♔";
                  if (i === 61) piece = "♗";
                  if (i === 62) piece = "♘";
                  if (i === 63) piece = "♖";
                  if (row === 6) piece = "♙";
                  if (i === 27) piece = "♟"; // active pawn move
                  if (i === 35) piece = "♙";

                  return (
                    <div
                      key={i}
                      className={`flex items-center justify-center text-lg font-bold select-none transition-colors ${
                        isDark ? "bg-[#b58863]/80 text-[#f0d9b5]" : "bg-[#f0d9b5]/80 text-[#b58863]"
                      } ${i === 27 || i === 35 ? "bg-amber-400/40" : ""}`}
                    >
                      {piece}
                    </div>
                  );
                })}
              </div>

              {/* Live Staking Buttons */}
              <div className="w-full space-y-2">
                <div className="text-center text-xs text-white/70 font-medium">
                  Predict Winner & Stake KASH:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handlePlaceStake(users[1].name, 25)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      userStake?.player === users[1].name
                        ? "bg-amber-500 text-black border-amber-400"
                        : "bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25"
                    }`}
                  >
                    Stake on {users[1].name.split(" ")[0]} (1.85x)
                  </button>
                  <button
                    onClick={() => handlePlaceStake(users[4].name, 25)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      userStake?.player === users[4].name
                        ? "bg-emerald-500 text-black border-emerald-400"
                        : "bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25"
                    }`}
                  >
                    Stake on {users[4].name.split(" ")[0]} (2.10x)
                  </button>
                </div>
                {userStake && (
                  <p className="text-[11px] text-center text-emerald-400 font-semibold mt-1">
                    ✓ Active Stake: ${userStake.amount} on {userStake.player}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* VIDEO CAMERA STREAM VIEW */
            <div className="w-full h-full max-h-[500px] rounded-[24px] overflow-hidden border border-white/15 relative bg-black flex items-center justify-center shadow-2xl">
              <img
                src={activity.thumbnail}
                alt="Stream Preview"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 p-6 flex flex-col justify-between">
                <span className="self-start bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                  HD NATIVE STREAM
                </span>
                <div className="text-center">
                  <h2 className="text-xl font-bold text-white">{activity.title}</h2>
                  <p className="text-xs text-white/70 mt-1">{activity.description}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Bar */}
        <div className="p-4 bg-black/80 border-t border-white/10 flex items-center justify-between gap-3 relative z-20">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-400 font-bold text-xs hover:bg-rose-500/30 transition-all cursor-pointer"
          >
            <span>❤️ Like Stream</span>
            <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
              {likeCount}
            </span>
          </button>

          <div className="text-xs text-white/50 font-light">
            Tap ❤️ to send hearts • 12,000+ citizens watching
          </div>
        </div>
      </div>

      {/* RIGHT: TikTok-Style Live Chat Comments Feed */}
      <div className="w-full lg:w-96 bg-neutral-900 border-t lg:border-t-0 lg:border-l border-white/15 flex flex-col h-80 lg:h-full relative z-20">
        {/* Chat Header */}
        <div className="p-3.5 border-b border-white/12 flex items-center justify-between bg-black/40">
          <span className="font-bold text-xs text-white flex items-center gap-2">
            <span>💬 Live Chat</span>
            <span className="bg-white/10 text-white/70 text-[10px] px-2 py-0.5 rounded-full">
              TikTok Mode
            </span>
          </span>
          <span className="text-[10px] text-white/40 font-mono">Real-Time Stream</span>
        </div>

        {/* Scrolling TikTok Live Comments List */}
        <div className="flex-1 p-3 overflow-y-auto no-scrollbar space-y-2.5 bg-black/20">
          {comments.map((c) => (
            <div
              key={c.id}
              className="flex items-start gap-2 text-xs animate-fadeIn bg-white/[0.03] p-2 rounded-xl border border-white/5"
            >
              <img
                src={c.user.avatar}
                alt={c.user.name}
                className="w-6 h-6 rounded-full bg-white/10 shrink-0 border border-white/15 mt-0.5"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white text-[11px]">{c.user.name}</span>
                  <StatusBadge status={c.user.status} size="sm" />
                </div>
                <p className="text-white/80 font-light text-xs leading-snug mt-0.5">{c.text}</p>
              </div>
            </div>
          ))}
          <div ref={commentsEndRef} />
        </div>

        {/* Real-time Comment Input Box */}
        <form onSubmit={handleSendComment} className="p-3 border-t border-white/12 bg-black/60 flex items-center gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Send a comment to the live stream..."
            className="flex-1 bg-white/[0.06] border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/30"
          />
          <button
            type="submit"
            disabled={!chatInput.trim()}
            className="px-4 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-white/90 disabled:opacity-40 cursor-pointer shadow-md"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
