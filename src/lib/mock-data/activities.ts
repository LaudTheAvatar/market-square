import { Activity, Story } from "./types";
import { users } from "./users";

export const stories: Story[] = [
  {
    id: "s1",
    user: users[2], // Amara
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
    isLive: true,
    hasUnwatched: true,
  },
  {
    id: "s2",
    user: users[0], // Adejoke
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    isLive: false,
    hasUnwatched: true,
  },
  {
    id: "s3",
    user: users[7], // Nneka
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80",
    isLive: true,
    hasUnwatched: true,
  },
  {
    id: "s4",
    user: users[1], // Kwame
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    isLive: false,
    hasUnwatched: false,
  },
  {
    id: "s5",
    user: users[4], // Chidi
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    isLive: false,
    hasUnwatched: false,
  },
];

export const activities: Activity[] = [
  {
    id: "act1",
    title: "The Last Man Stand: Live Trading Challenge",
    description: "Watch top traders compete live on Market Square for a $5,000 pool prize. Ticket includes full stream access and replay.",
    host: users[0],
    thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80",
    type: "stream",
    state: "live",
    startsAt: "Started 30m ago",
    viewerCount: 3420,
    accessType: "ticketed",
    price: "$1.00",
  },
  {
    id: "act2",
    title: "AfroBeats Studio Sessions: Live Production",
    description: "Exclusive behind-the-scenes stream making a track live with Amara Obi.",
    host: users[2],
    thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
    type: "stream",
    state: "live",
    startsAt: "Started 10m ago",
    viewerCount: 1890,
    accessType: "free",
  },
  {
    id: "act3",
    title: "Market Moves Episode 43: KASH Utility & Web3 Banking",
    description: "Weekly deep dive with Nneka Eze and special guests.",
    host: users[7],
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&q=80",
    type: "programme",
    state: "upcoming",
    startsAt: "Today, 8:00 PM GMT",
    accessType: "free",
  },
  {
    id: "act4",
    title: "Weekly Prediction Arcade Tournament",
    description: "Compete against fellow citizens on political and sports event predictions.",
    host: users[4],
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    type: "game",
    state: "upcoming",
    startsAt: "Tomorrow, 6:00 PM GMT",
    accessType: "kash",
    price: "10 KASH",
  },
  {
    id: "act5",
    title: "Real World Assets Workshop: Tokenized Gold & Bonds",
    description: "Replay available: Complete masterclass on owning physical gold and US Treasuries via self-custody.",
    host: users[1],
    thumbnail: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=80",
    type: "event",
    state: "replay_available",
    startsAt: "Ended Yesterday",
    viewerCount: 5210,
    accessType: "free",
  },
];
