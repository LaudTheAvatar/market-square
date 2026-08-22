// ─── Market Square Types ────────────────────────────────────────────

export type UserStatus = "verified" | "creator" | "ambassador" | "high_performer" | null;

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  status: UserStatus;
  followers: number;
  following: number;
  posts: number;
  joinedAt: string;
  isFollowing: boolean;
  coverImage?: string;
}

export type ContentType = "post" | "update" | "live" | "event" | "product" | "announcement";

export interface Post {
  id: string;
  author: User;
  content: string;
  contentType: ContentType;
  media?: {
    type: "image" | "video";
    url: string;
    alt?: string;
  };
  cta?: {
    label: string;
    href: string;
  };
  likes: number;
  comments: number;
  reposts: number;
  bookmarks: number;
  isLiked: boolean;
  isReposted: boolean;
  isBookmarked: boolean;
  createdAt: string;
  isPinned?: boolean;
}

export interface Story {
  id: string;
  user: User;
  thumbnail: string;
  isLive: boolean;
  hasUnwatched: boolean;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  host: User;
  thumbnail: string;
  type: "stream" | "game" | "event" | "programme";
  state: "upcoming" | "live" | "ended" | "replay_available";
  startsAt: string;
  endsAt?: string;
  viewerCount?: number;
  accessType: "free" | "ticketed" | "kash";
  price?: string;
}

export interface TrendingTopic {
  id: string;
  name: string;
  category: string;
  postCount: number;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  likes: number;
  isLiked: boolean;
  createdAt: string;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  type: "follow" | "like" | "comment" | "repost" | "live" | "event_reminder" | "mention";
  actor: User;
  target?: {
    type: "post" | "activity" | "profile";
    id: string;
    preview?: string;
  };
  read: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export type FeedTab = "for_you" | "following" | "live" | "trending";

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
