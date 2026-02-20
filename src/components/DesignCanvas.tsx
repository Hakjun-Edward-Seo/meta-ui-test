import React, { useCallback, useRef } from 'react';
import { useDrop } from 'react-dnd';
import type { ControlType, DragItem, PlacedControl, Position, Size } from '../types';
import { DRAG_TYPES } from '../types';
import { CanvasControl } from './CanvasControl';

interface DesignCanvasProps {
  controls: PlacedControl[];
  selectedControlId: string | null;
  onSelectControl: (id: string | null) => void;
  onAddControl: (controlType: ControlType, position: Position, parentId?: string | null) => void;
  onMoveControl: (id: string, position: Position) => void;
  onResizeControl: (id: string, size: Size) => void;
  onRemoveControl: (id: string) => void;
  onReparentControl: (id: string, parentId: string | null) => void;
  getRootControls: () => PlacedControl[];
  getChildControls: (parentId: string) => PlacedControl[];
}

export const DesignCanvas: React.FC<DesignCanvasProps> = ({
  selectedControlId,
  onSelectControl,
  onAddControl,
  onMoveControl,
  onResizeControl,
  onRemoveControl,
  getRootControls,
  getChildControls,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);

  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: [DRAG_TYPES.TOOLBOX_CONTROL, DRAG_TYPES.CANVAS_CONTROL],
      drop: (item: DragItem | { type: string; id: string }, monitor) => {
        if (monitor.didDrop()) return;

        const clientOffset = monitor.getClientOffset();
        if (!clientOffset || !canvasRef.current) return;

        const rect = canvasRef.current.getBoundingClientRect();
        const scrollLeft = canvasRef.current.scrollLeft;
        const scrollTop = canvasRef.current.scrollTop;
        const x = clientOffset.x - rect.left + scrollLeft;
        const y = clientOffset.y - rect.top + scrollTop;

        if ('controlType' in item) {
          onAddControl(item.controlType as ControlType, { x: x - 40, y: y - 16 });
        } else if ('id' in item) {
          onMoveControl(item.id, { x: x - 40, y: y - 16 });
        }
      },
      collect: monitor => ({
        isOver: monitor.isOver({ shallow: true }),
        canDrop: monitor.canDrop(),
      }),
    }),
    [onAddControl, onMoveControl]
  );

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === canvasRef.current || (e.target as HTMLElement).dataset.canvas) {
        onSelectControl(null);
      }
    },
    [onSelectControl]
  );

  const combinedRef = (node: HTMLDivElement | null) => {
    (canvasRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    drop(node);
  };

  const handleAddChild = useCallback(
    (controlType: string, position: Position, parentId: string) => {
      onAddControl(controlType as ControlType, position, parentId);
    },
    [onAddControl]
  );

  const rootControls = getRootControls();

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-100">
      {/* Canvas header */}
      <div className="px-4 py-3 bg-white border-b border-gray-200 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
            폼 디자인 캔버스
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            컨트롤을 드래그하여 배치하세요 &middot; 선택 후 Delete 키로 삭제
          </p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
          {rootControls.length}개 컨트롤
        </span>
      </div>

      {/* Canvas area */}
      <div className="flex-1 overflow-auto p-4">
        <div
          ref={combinedRef}
          onClick={handleCanvasClick}
          data-canvas="true"
          className={`relative bg-white rounded-lg shadow-sm border-2 transition-colors ${
            isOver && canDrop
              ? 'border-indigo-400 bg-indigo-50/30'
              : 'border-dashed border-gray-300'
          }`}
          style={{ minWidth: 800, minHeight: 600, width: '100%', height: '100%' }}
        >
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" data-canvas="true">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Drop hint */}
          {rootControls.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" data-canvas="true">
              <div className="text-center" data-canvas="true">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-3" viewBox="0 0 48 48" fill="none">
                  <rect x="4" y="4" width="40" height="40" rx="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M24 16 v16 M16 24 h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-gray-400 text-sm font-medium">
                  왼쪽 도구상자에서 컨트롤을 드래그하여 여기에 놓으세요
                </p>
              </div>
            </div>
          )}

          {/* Render placed controls */}
          {rootControls.map(control => (
            <CanvasControl
              key={control.id}
              control={control}
              isSelected={selectedControlId === control.id}
              children={getChildControls(control.id)}
              onSelect={onSelectControl}
              onResize={onResizeControl}
              onRemove={onRemoveControl}
              onAddChild={handleAddChild}
              onMoveChild={onMoveControl}
              onResizeChild={onResizeControl}
              onSelectChild={onSelectControl}
              selectedControlId={selectedControlId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
