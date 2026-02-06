import React from 'react';
import type { PlacedControl } from '../types';

interface ControlPreviewProps {
  control: PlacedControl;
}

export const ControlPreview: React.FC<ControlPreviewProps> = ({ control }) => {
  const { type, label, size } = control;

  switch (type) {
    case 'text-input':
      return (
        <div className="w-full h-full flex flex-col justify-center gap-1 p-1">
          <label className="text-xs text-gray-600 font-medium truncate">{label}</label>
          <div className="flex-1 min-h-0 border border-gray-300 rounded bg-white px-2 flex items-center">
            <span className="text-sm text-gray-400 truncate">텍스트 입력...</span>
          </div>
        </div>
      );

    case 'combobox':
      return (
        <div className="w-full h-full flex flex-col justify-center gap-1 p-1">
          <label className="text-xs text-gray-600 font-medium truncate">{label}</label>
          <div className="flex-1 min-h-0 border border-gray-300 rounded bg-white px-2 flex items-center justify-between">
            <span className="text-sm text-gray-400 truncate">선택하세요...</span>
            <svg className="w-3 h-3 text-gray-500 shrink-0 ml-1" viewBox="0 0 12 12" fill="currentColor">
              <path d="M3 5 L6 8 L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        </div>
      );

    case 'checkbox':
      return (
        <div className="w-full h-full flex items-center gap-2 px-2">
          <div className="w-4 h-4 shrink-0 border-2 border-indigo-500 rounded bg-white flex items-center justify-center">
            <svg className="w-3 h-3 text-indigo-500" viewBox="0 0 12 12" fill="none">
              <path d="M2 6 L5 9 L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-sm text-gray-700 truncate">{label}</span>
        </div>
      );

    case 'radio':
      return (
        <div className="w-full h-full flex items-center gap-2 px-2">
          <div className="w-4 h-4 shrink-0 border-2 border-indigo-500 rounded-full bg-white flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
          </div>
          <span className="text-sm text-gray-700 truncate">{label}</span>
        </div>
      );

    case 'date-picker':
      return (
        <div className="w-full h-full flex flex-col justify-center gap-1 p-1">
          <label className="text-xs text-gray-600 font-medium truncate">{label}</label>
          <div className="flex-1 min-h-0 border border-gray-300 rounded bg-white px-2 flex items-center justify-between">
            <span className="text-sm text-gray-400 truncate">YYYY-MM-DD</span>
            <svg className="w-4 h-4 text-gray-500 shrink-0 ml-1" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <line x1="1" y1="7" x2="15" y2="7" stroke="currentColor" strokeWidth="1.5" />
              <line x1="5" y1="1" x2="5" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="11" y1="1" x2="11" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      );

    case 'calendar':
      return (
        <div className="w-full h-full flex flex-col border border-gray-300 rounded bg-white overflow-hidden">
          <div className="bg-indigo-500 text-white text-center py-1.5 text-sm font-medium flex items-center justify-between px-2">
            <span className="cursor-pointer">&lt;</span>
            <span>2026년 2월</span>
            <span className="cursor-pointer">&gt;</span>
          </div>
          <div className="grid grid-cols-7 text-center text-xs py-1 border-b border-gray-200">
            {['일', '월', '화', '수', '목', '금', '토'].map(d => (
              <span key={d} className="text-gray-500 font-medium">{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 text-center text-xs flex-1 gap-px p-1">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                className={`flex items-center justify-center rounded text-gray-700 ${
                  i === 5 ? 'bg-indigo-500 text-white' : 'hover:bg-gray-100'
                }`}
                style={{ minHeight: size.height > 200 ? '20px' : '14px' }}
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>
      );

    case 'label':
      return (
        <div className="w-full h-full flex items-center px-1">
          <span className="text-sm text-gray-800 font-medium truncate">{label}</span>
        </div>
      );

    case 'button':
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="bg-indigo-500 text-white text-sm font-medium rounded-md px-4 py-1.5 w-full h-full flex items-center justify-center">
            {label}
          </div>
        </div>
      );

    case 'textarea':
      return (
        <div className="w-full h-full flex flex-col gap-1 p-1">
          <label className="text-xs text-gray-600 font-medium truncate">{label}</label>
          <div className="flex-1 border border-gray-300 rounded bg-white p-2">
            <span className="text-xs text-gray-400">여러 줄 텍스트...</span>
          </div>
        </div>
      );

    case 'groupbox':
      return null; // GroupBox renders its own wrapper

    default:
      return (
        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
          {label}
        </div>
      );
  }
};
