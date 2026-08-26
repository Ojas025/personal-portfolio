import React from "react";

type MessageCardProps = {
  text: string;
};

/**
 * A sent harness message rendered in the same visual language as the
 * identity title cards (black border, white fill, hard offset shadow),
 * minus the typewriter animation.
 */
const MessageCard = ({ text }: MessageCardProps) => {
  return (
    <div className="relative w-max max-w-full">
      <div className="absolute inset-0 transform translate-x-1 translate-y-1 bg-black"></div>
      <p className="relative z-10 break-words border-2 border-black bg-white px-4 py-2.5 shadow-lg">
        {text}
      </p>
    </div>
  );
};

export default MessageCard;
