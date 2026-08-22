"use client";

import React, { useState } from "react";

interface FollowButtonProps {
  initialIsFollowing?: boolean;
  onToggle?: (isFollowing: boolean) => void;
  size?: "sm" | "md";
}

export const FollowButton: React.FC<FollowButtonProps> = ({
  initialIsFollowing = false,
  onToggle,
  size = "md",
}) => {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    if (onToggle) onToggle(nextState);
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-xs font-medium",
    md: "px-4 py-1.5 text-xs font-semibold",
  }[size];

  if (isFollowing) {
    return (
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`rounded-full border transition-all duration-200 cursor-pointer ${
          isHovered
            ? "border-red-500/40 bg-red-500/10 text-red-400"
            : "border-white/20 bg-white/5 text-white/90 hover:bg-white/10"
        } ${sizeClasses}`}
      >
        {isHovered ? "Unfollow" : "Following"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all duration-200 shadow-sm cursor-pointer ${sizeClasses}`}
    >
      Follow
    </button>
  );
};
