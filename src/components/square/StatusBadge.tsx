"use client";

import React from "react";
import { UserStatus } from "@/lib/mock-data/types";

interface StatusBadgeProps {
  status: UserStatus;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "md",
  showLabel = false,
}) => {
  if (!status) return null;

  const config = {
    verified: {
      label: "Verified Citizen",
      bg: "bg-blue-500/15 border-blue-500/30 text-blue-400",
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      ),
      badgeColor: "#3b82f6",
    },
    creator: {
      label: "Creator",
      bg: "bg-purple-500/15 border-purple-500/30 text-purple-400",
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
        </svg>
      ),
      badgeColor: "#a855f7",
    },
    ambassador: {
      label: "Ambassador",
      bg: "bg-amber-500/15 border-amber-500/30 text-amber-400",
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      ),
      badgeColor: "#f59e0b",
    },
    high_performer: {
      label: "High Performer",
      bg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M7 2v11h3v9l7-12h-4l4-8z" />
        </svg>
      ),
      badgeColor: "#10b981",
    },
  }[status];

  const sizeClasses = {
    sm: "px-1.5 py-0.5 text-[11px] gap-1",
    md: "px-2 py-0.5 text-xs gap-1.5",
    lg: "px-2.5 py-1 text-xs gap-1.5",
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${config.bg} ${sizeClasses}`}
      title={config.label}
    >
      {config.icon}
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};
