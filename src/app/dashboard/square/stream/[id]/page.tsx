"use client";

import React from "react";
import { useParams } from "next/navigation";
import { LiveStreamRoom } from "@/components/square/LiveStreamRoom";
import { activities } from "@/lib/mock-data/activities";

export default function StreamRoomPage() {
  const params = useParams();
  const streamId = (params?.id as string) || "act1";
  const activity = activities.find((a) => a.id === streamId) || activities[0];

  return <LiveStreamRoom activity={activity} />;
}
