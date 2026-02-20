import React from 'react';
import { TOOLBOX_CONTROLS } from '../constants/controls';
import { ToolboxItem } from './ToolboxItem';

export const ControlToolbox: React.FC = () => {
  return (
    <div className="w-64 min-w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
          컨트롤 도구상자
        </h2>
        <p className="text-xs text-gray-500 mt-1">드래그하여 캔버스에 배치하세요</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2">
          {TOOLBOX_CONTROLS.map(type => (
            <ToolboxItem key={type} controlType={type} />
          ))}
        </div>
      </div>
    </div>
  );
};
