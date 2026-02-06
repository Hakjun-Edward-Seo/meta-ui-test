import React, { useCallback } from 'react';
import type { Size } from '../types';

interface ResizeHandleProps {
  onResize: (size: Size) => void;
  currentSize: Size;
  minWidth: number;
  minHeight: number;
}

export const ResizeHandle: React.FC<ResizeHandleProps> = ({
  onResize,
  currentSize,
  minWidth,
  minHeight,
}) => {
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const startW = currentSize.width;
      const startH = currentSize.height;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const newW = Math.max(minWidth, startW + (moveEvent.clientX - startX));
        const newH = Math.max(minHeight, startH + (moveEvent.clientY - startY));
        onResize({ width: newW, height: newH });
      };

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [onResize, currentSize, minWidth, minHeight]
  );

  return (
    <div
      onMouseDown={handleMouseDown}
      className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-10"
      style={{
        background: 'linear-gradient(135deg, transparent 50%, #6366f1 50%)',
        borderBottomRightRadius: '2px',
      }}
    />
  );
};
