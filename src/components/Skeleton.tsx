import React from "react";

interface SkeletonProps {
  className?: string;
}

/**
 * Skeleton placeholder for async content.
 * Neo-brutalist styled: hard edges, no rounded corners, subtle pulse.
 */
const Skeleton = ({ className = "" }: SkeletonProps) => {
  return (
    <div
      className={`animate-pulse border-2 border-black bg-neutral-200 ${className}`}
      aria-hidden
    />
  );
};

export default Skeleton;
