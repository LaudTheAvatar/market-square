import { Post } from "./types";
import { users } from "./users";

export const posts: Post[] = [
  {
    id: "p1",
    author: users[0], // Adejoke
    content: "🚀 Welcome to Market Square! This is the core social and discovery layer for the Market ecosystem. Follow creators, join live streams, discover products in the ARK Store, and trade seamlessly.",
    contentType: "announcement",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80",
      alt: "Market Square banner",
    },
    cta: {
      label: "Explore ARK Store",
      href: "/dashboard/square/discover",
    },
    likes: 1240,
    comments: 189,
    reposts: 312,
    bookmarks: 450,
    isLiked: true,
    isReposted: false,
    isBookmarked: true,
    createdAt: "10m ago",
    isPinned: true,
  },
  {
    id: "p2",
    author: users[2], // Amara Obi
    content: "🔴 LIVE NOW: Production breakdown of the upcoming Afro-beats synth album! Streaming direct on Market Square. Grab your stream access below or watch the replay anytime. 🎶✨",
    contentType: "live",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80",
      alt: "Live Studio Session",
    },
    cta: {
      label: "Watch Live Stream ($1 Ticket)",
      href: "#stream-player",
    },
    likes: 890,
    comments: 64,
    reposts: 120,
    bookmarks: 88,
    isLiked: false,
    isReposted: true,
    isBookmarked: false,
    createdAt: "25m ago",
  },
  {
    id: "p3",
    author: users[1], // Kwame Mensah
    content: "Gold is breaking out past resistance levels today 📊 $PAXG and tokenized real-world assets are looking super strong. What are your positions for the week? Let's discuss in the comments.",
    contentType: "post",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80",
      alt: "Gold chart breakout",
    },
    likes: 412,
    comments: 98,
    reposts: 45,
    bookmarks: 112,
    isLiked: true,
    isReposted: false,
    isBookmarked: false,
    createdAt: "1h ago",
  },
  {
    id: "p4",
    author: users[4], // Chidi Nwosu
    content: "Just locked in +145% on the US Elections prediction market on Ark! 🎯 Predict outcomes, manage your portfolio in Naira, and take full control of your self-custody assets.",
    contentType: "update",
    cta: {
      label: "View Prediction Markets",
      href: "#prediction-markets",
    },
    likes: 670,
    comments: 142,
    reposts: 89,
    bookmarks: 204,
    isLiked: false,
    isReposted: false,
    isBookmarked: true,
    createdAt: "2h ago",
  },
  {
    id: "p5",
    author: users[7], // Nneka Eze
    content: "Episode 42 of 'Market Moves' podcast goes live at 8:00 PM GMT! 🎙️ We have a special guest discussing KASH utility, non-custodial financial sovereignty, and cross-border bank funding.",
    contentType: "event",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&q=80",
      alt: "Podcast episode banner",
    },
    cta: {
      label: "Set Event Reminder",
      href: "#schedule-event",
    },
    likes: 340,
    comments: 31,
    reposts: 58,
    bookmarks: 95,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    createdAt: "4h ago",
  },
  {
    id: "p6",
    author: users[3], // Fatima Bello
    content: "Shoutout to the 12,000+ citizens on the Ark waitlist! Self-sovereign money means no freezes, no middlemen, and instant bank-transfer funding. Market Square is where we build together. 🔥🌐",
    contentType: "post",
    likes: 980,
    comments: 77,
    reposts: 210,
    bookmarks: 140,
    isLiked: true,
    isReposted: true,
    isBookmarked: false,
    createdAt: "6h ago",
  },
];
