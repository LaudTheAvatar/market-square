import { Conversation } from "./types";
import { users, currentUser } from "./users";

export const initialConversations: Conversation[] = [
  {
    id: "conv1",
    participant: users[0], // Adejoke
    lastMessage: "The Market Square architecture looks super clean! Great work on the feed implementation.",
    lastMessageTime: "12m ago",
    unreadCount: 1,
    messages: [
      {
        id: "m1",
        senderId: users[0].id,
        text: "Hey! Did you check out the new Market Square PRD?",
        timestamp: "10:15 AM",
      },
      {
        id: "m2",
        senderId: currentUser.id,
        text: "Yes, reviewing it now! We're building out the social feed, streaming, and DMs.",
        timestamp: "10:18 AM",
      },
      {
        id: "m3",
        senderId: users[0].id,
        text: "The Market Square architecture looks super clean! Great work on the feed implementation.",
        timestamp: "10:20 AM",
      },
    ],
  },
  {
    id: "conv2",
    participant: users[2], // Amara Obi
    lastMessage: "Are you joining the live AfroBeats studio stream later?",
    lastMessageTime: "1h ago",
    unreadCount: 0,
    messages: [
      {
        id: "m4",
        senderId: users[2].id,
        text: "Hey! Streaming live studio production at 8 PM.",
        timestamp: "Yesterday",
      },
      {
        id: "m5",
        senderId: currentUser.id,
        text: "Awesome! Got my $1 access ticket ready 🎟️",
        timestamp: "Yesterday",
      },
      {
        id: "m6",
        senderId: users[2].id,
        text: "Are you joining the live AfroBeats studio stream later?",
        timestamp: "1h ago",
      },
    ],
  },
  {
    id: "conv3",
    participant: users[1], // Kwame Mensah
    lastMessage: "Gold prices breaking resistance. Check the trading panel!",
    lastMessageTime: "3h ago",
    unreadCount: 2,
    messages: [
      {
        id: "m7",
        senderId: users[1].id,
        text: "Gold prices breaking resistance. Check the trading panel!",
        timestamp: "3h ago",
      },
    ],
  },
  {
    id: "conv4",
    participant: users[4], // Chidi
    lastMessage: "Let's trade on the prediction markets tournament!",
    lastMessageTime: "1d ago",
    unreadCount: 0,
    messages: [
      {
        id: "m8",
        senderId: users[4].id,
        text: "Let's trade on the prediction markets tournament!",
        timestamp: "1d ago",
      },
    ],
  },
];
