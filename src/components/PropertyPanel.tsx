import React from 'react';
import type { PlacedControl, Size } from '../types';
import { CONTROL_DEFINITIONS } from '../constants/controls';

interface PropertyPanelProps {
  control: PlacedControl | null;
  onUpdateLabel: (id: string, label: string) => void;
  onResize: (id: string, size: Size) => void;
  onRemove: (id: string) => void;
}

export const PropertyPanel: React.FC<PropertyPanelProps> = ({
  control,
  onUpdateLabel,
  onResize,
  onRemove,
}) => {
  if (!control) {
    return (
      <div className="w-60 min-w-60 bg-gray-50 border-l border-gray-200 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
            속성
          </h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-4">
          <p className="text-sm text-gray-400 text-center">
            컨트롤을 선택하면<br />속성을 편집할 수 있습니다
          </p>
        </div>
      </div>
    );
  }

  const def = CONTROL_DEFINITIONS[control.type];

  return (
    <div className="w-60 min-w-60 bg-gray-50 border-l border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
          속성
        </h2>
        <p className="text-xs text-indigo-600 font-medium mt-1">{def.label}</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Label */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">라벨</label>
          <input
            type="text"
            value={control.label}
            onChange={e => onUpdateLabel(control.id, e.target.value)}
            className="w-full text-sm border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>

        {/* Position */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">위치</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-xs text-gray-400">X</span>
              <input
                type="number"
                value={Math.round(control.position.x)}
                readOnly
                className="w-full text-xs border border-gray-200 rounded px-2 py-1 bg-gray-100"
              />
            </div>
            <div>
              <span className="text-xs text-gray-400">Y</span>
              <input
                type="number"
                value={Math.round(control.position.y)}
                readOnly
                className="w-full text-xs border border-gray-200 rounded px-2 py-1 bg-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Size */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">크기</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-xs text-gray-400">너비</span>
              <input
                type="number"
                value={Math.round(control.size.width)}
                min={def.minWidth}
                onChange={e =>
                  onResize(control.id, {
                    width: Number(e.target.value),
                    height: control.size.height,
                  })
                }
                className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <span className="text-xs text-gray-400">높이</span>
              <input
                type="number"
                value={Math.round(control.size.height)}
                min={def.minHeight}
                onChange={e =>
                  onResize(control.id, {
                    width: control.size.width,
                    height: Number(e.target.value),
                  })
                }
                className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>
        </div>

        {/* Type info */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">타입</label>
          <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">
            {control.type}
          </span>
        </div>

        {/* ID */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">ID</label>
          <span className="text-xs text-gray-400 font-mono break-all">{control.id}</span>
        </div>

        {/* Delete */}
        <div className="pt-2 border-t border-gray-200">
          <button
            onClick={() => onRemove(control.id)}
            className="w-full text-sm bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded px-3 py-2 transition-colors font-medium"
          >
            컨트롤 삭제
          </button>
        </div>
      </div>
    </div>
  );
};
