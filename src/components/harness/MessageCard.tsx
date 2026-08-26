import React from "react";

type MessageCardProps = {
  text: string;
};

/**
 * The harness reply, reusing the white message-card style (black border,
 * white fill, hard offset shadow) with bold text.
 */
const MessageCard = ({ text }: MessageCardProps) => {
  return (
    <div className="relative w-max max-w-full">
      <div className="absolute inset-0 translate-x-1 translate-y-1 bg-black" />
      <p className="relative z-10 break-words border-2 border-black bg-white px-4 py-2.5 text-sm font-bold shadow-lg">
        <span className="text-[var(--accent-orange)]">❯ </span>
        {text}
      </p>
    </div>
  );
};

export default MessageCard;
