"use client";

import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";

interface DraggableWrapperProps {
  id: string;
  children: React.ReactNode;
  dragHandleSelector: string;
}

const DraggableWrapper = ({ id, children, dragHandleSelector }: DraggableWrapperProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const filteredListeners: Record<string, (event: any) => void> = {};
  const [position, setPosition] = useState({ x: 0, y: 0 });  

    for (const key in listeners) {
    filteredListeners[key] = (event) => {
        if (event.target.id === "close-btn") return;
        if ((event.target as Element).closest(dragHandleSelector)) {
        listeners[key]?.(event);
        }
    };
    }

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    touchAction: "none",
    left: position.x,
    top: position.y,
    position: "absolute" as const,
  };

  const handleDragEnd = () => {
    if (transform) {
        setPosition(prev => ({
            x: prev.x + transform.x,
            y: prev.y + transform.y,
        }))
    }
  }

  return (
    <div ref={setNodeRef} {...filteredListeners} {...attributes} style={style} onPointerCancel={handleDragEnd} onPointerUp={handleDragEnd} tabIndex={-1}>
      {children}
    </div>
  );
};

export default DraggableWrapper;
