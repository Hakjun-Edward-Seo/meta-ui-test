import React, { useCallback, useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import type { PlacedControl, DragItem, Size, Position } from '../types';
import { DRAG_TYPES } from '../types';
import { CONTROL_DEFINITIONS } from '../constants/controls';
import { ControlPreview } from './ControlPreview';
import { ResizeHandle } from './ResizeHandle';

interface CanvasControlProps {
  control: PlacedControl;
  isSelected: boolean;
  children?: PlacedControl[];
  onSelect: (id: string) => void;
  onResize: (id: string, size: Size) => void;
  onRemove: (id: string) => void;
  onAddChild: (controlType: string, position: Position, parentId: string) => void;
  onMoveChild: (id: string, position: Position) => void;
  onResizeChild: (id: string, size: Size) => void;
  onSelectChild: (id: string) => void;
  selectedControlId: string | null;
}

export const CanvasControl: React.FC<CanvasControlProps> = ({
  control,
  isSelected,
  children,
  onSelect,
  onResize,
  onRemove,
  onAddChild,
  onMoveChild,
  onResizeChild,
  onSelectChild,
  selectedControlId,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const def = CONTROL_DEFINITIONS[control.type];

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: DRAG_TYPES.CANVAS_CONTROL,
      item: () => {
        return { type: DRAG_TYPES.CANVAS_CONTROL, id: control.id, offsetX: 0, offsetY: 0 };
      },
      collect: monitor => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [control.id]
  );

  // GroupBox drop target for receiving child controls
  const [{ isOverGroupbox }, drop] = useDrop(
    () => ({
      accept: [DRAG_TYPES.TOOLBOX_CONTROL, DRAG_TYPES.CANVAS_CONTROL],
      canDrop: () => control.type === 'groupbox',
      drop: (item: DragItem | { type: string; id: string }, monitor) => {
        if (control.type !== 'groupbox') return;
        if (monitor.didDrop()) return;

        const clientOffset = monitor.getClientOffset();
        if (!clientOffset || !ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const x = clientOffset.x - rect.left;
        const y = clientOffset.y - rect.top;

        if ('controlType' in item) {
          onAddChild(item.controlType, { x, y }, control.id);
        } else if ('id' in item && item.id !== control.id) {
          onMoveChild(item.id, { x, y });
        }
      },
      collect: monitor => ({
        isOverGroupbox: control.type === 'groupbox' && monitor.isOver({ shallow: true }) && monitor.canDrop(),
      }),
    }),
    [control.id, control.type, onAddChild, onMoveChild]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(control.id);
    },
    [control.id, onSelect]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        onRemove(control.id);
      }
    },
    [control.id, onRemove]
  );

  const handleResize = useCallback(
    (size: Size) => onResize(control.id, size),
    [control.id, onResize]
  );

  const combinedRef = (node: HTMLDivElement | null) => {
    (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    drag(node);
    if (control.type === 'groupbox') {
      drop(node);
    }
  };

  const isGroupbox = control.type === 'groupbox';

  return (
    <div
      ref={combinedRef}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`absolute outline-none group ${isDragging ? 'opacity-40' : ''}`}
      style={{
        left: control.position.x,
        top: control.position.y,
        width: control.size.width,
        height: control.size.height,
      }}
    >
      {/* Selection border */}
      <div
        className={`absolute inset-0 rounded pointer-events-none transition-all ${
          isSelected
            ? 'ring-2 ring-indigo-500 ring-offset-1'
            : 'ring-1 ring-transparent group-hover:ring-indigo-300'
        }`}
      />

      {isGroupbox ? (
        <div
          className={`w-full h-full rounded-lg border-2 border-dashed ${
            isOverGroupbox ? 'border-indigo-500 bg-indigo-50/50' : 'border-gray-300 bg-white/80'
          }`}
        >
          {/* GroupBox title */}
          <div className="absolute -top-3 left-3 bg-white px-2">
            <span className="text-xs font-bold text-indigo-600">{control.label}</span>
          </div>
          {/* GroupBox content area - render children */}
          <div className="relative w-full h-full pt-3">
            {children?.map(child => (
              <CanvasControl
                key={child.id}
                control={child}
                isSelected={selectedControlId === child.id}
                children={[]}
                onSelect={onSelectChild}
                onResize={onResizeChild}
                onRemove={onRemove}
                onAddChild={onAddChild}
                onMoveChild={onMoveChild}
                onResizeChild={onResizeChild}
                onSelectChild={onSelectChild}
                selectedControlId={selectedControlId}
              />
            ))}
          </div>
        </div>
      ) : (
        <ControlPreview control={control} />
      )}

      {/* Resize handle */}
      {isSelected && (
        <ResizeHandle
          onResize={handleResize}
          currentSize={control.size}
          minWidth={def.minWidth}
          minHeight={def.minHeight}
        />
      )}
    </div>
  );
};
