import React, { useRef } from 'react';
import { useDrag } from 'react-dnd';
import type { ControlType } from '../types';
import { DRAG_TYPES } from '../types';
import { CONTROL_DEFINITIONS } from '../constants/controls';
import { controlIconMap } from './icons/ControlIcons';

interface ToolboxItemProps {
  controlType: ControlType;
}

export const ToolboxItem: React.FC<ToolboxItemProps> = ({ controlType }) => {
  const def = CONTROL_DEFINITIONS[controlType];
  const IconComponent = controlIconMap[controlType];
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: DRAG_TYPES.TOOLBOX_CONTROL,
      item: { type: DRAG_TYPES.TOOLBOX_CONTROL, controlType },
      collect: monitor => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [controlType]
  );

  drag(ref);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg border-2 border-gray-200 bg-white cursor-grab active:cursor-grabbing transition-all hover:border-indigo-400 hover:shadow-md ${
        isDragging ? 'opacity-40 scale-95' : 'opacity-100'
      }`}
    >
      <div className="w-12 h-10 flex items-center justify-center">
        <IconComponent className="w-full h-full" />
      </div>
      <span className="text-xs text-gray-600 font-medium whitespace-nowrap">
        {def.label}
      </span>
    </div>
  );
};
