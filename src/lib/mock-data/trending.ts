import { Category, Notification, TrendingTopic } from "./types";
import { users } from "./users";

export const trendingTopics: TrendingTopic[] = [
  { id: "t1", name: "TheLastMan", category: "Streams & Events", postCount: 4820 },
  { id: "t2", name: "ArkNairaRamp", category: "Ecosystem", postCount: 3190 },
  { id: "t3", name: "GoldTokens", category: "Real World Assets", postCount: 2450 },
  { id: "t4", name: "KASHEngine", category: "Token Utility", postCount: 1820 },
  { id: "t5", name: "PredictionArcade", category: "Gaming", postCount: 1290 },
  { id: "t6", name: "AfroBeatsLive", category: "Creators", postCount: 940 },
];

export const categories: Category[] = [
  { id: "c1", name: "All Posts", icon: "🌐", count: 12400 },
  { id: "c2", name: "Live Streams", icon: "🔴", count: 42 },
  { id: "c3", name: "Real-World Assets", icon: "🪙", count: 320 },
  { id: "c4", name: "Prediction Markets", icon: "🎯", count: 180 },
  { id: "c5", name: "Creators & Audio", icon: "🎙️", count: 640 },
  { id: "c6", name: "ARK Store Products", icon: "🛍️", count: 95 },
];

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "live",
    actor: users[2], // Amara
    target: {
      type: "activity",
      id: "act2",
      preview: "AfroBeats Studio Sessions is live now!",
    },
    read: false,
    createdAt: "10m ago",
  },
  {
    id: "n2",
    type: "follow",
    actor: users[0], // Adejoke
    target: {
      type: "profile",
      id: "me",
    },
    read: false,
    createdAt: "1h ago",
  },
  {
    id: "n3",
    type: "like",
    actor: users[1], // Kwame
    target: {
      type: "post",
      id: "p1",
      preview: "Welcome to Market Square!",
    },
    read: true,
    createdAt: "3h ago",
  },
  {
    id: "n4",
    type: "event_reminder",
    actor: users[7], // Nneka
    target: {
      type: "activity",
      id: "act3",
      preview: "Market Moves Episode 43 starts in 2 hours",
    },
    read: true,
    createdAt: "5h ago",
  },
];
