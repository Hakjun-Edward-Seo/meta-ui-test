import React from 'react';
import type { ControlType } from '../../types';

interface IconProps {
  className?: string;
}

const TextInputIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="4" width="46" height="24" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <line x1="8" y1="12" x2="8" y2="22" stroke="#6366f1" strokeWidth="2" />
    <text x="12" y="21" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">텍스트...</text>
  </svg>
);

const ComboboxIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="4" width="46" height="24" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <text x="6" y="21" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">선택...</text>
    <path d="M38 13 L42 19 L34 19 Z" fill="#6366f1" />
  </svg>
);

const CheckboxIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="6" width="20" height="20" rx="3" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <path d="M9 16 L13 20 L21 11" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <text x="28" y="21" fontSize="10" fill="#475569" fontFamily="sans-serif">항목</text>
  </svg>
);

const RadioIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="14" cy="16" r="10" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <circle cx="14" cy="16" r="5" fill="#6366f1" />
    <text x="28" y="21" fontSize="10" fill="#475569" fontFamily="sans-serif">항목</text>
  </svg>
);

const DatePickerIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="4" width="46" height="24" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <text x="6" y="21" fontSize="10" fill="#94a3b8" fontFamily="sans-serif">YYYY-MM-DD</text>
    <rect x="35" y="9" width="8" height="8" rx="1" stroke="#6366f1" strokeWidth="1.5" fill="none" />
    <line x1="37" y1="9" x2="37" y2="7" stroke="#6366f1" strokeWidth="1.5" />
    <line x1="41" y1="9" x2="41" y2="7" stroke="#6366f1" strokeWidth="1.5" />
    <line x1="35" y1="13" x2="43" y2="13" stroke="#6366f1" strokeWidth="1" />
  </svg>
);

const CalendarIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="6" width="44" height="38" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <line x1="2" y1="16" x2="46" y2="16" stroke="#6366f1" strokeWidth="2" />
    <line x1="12" y1="6" x2="12" y2="3" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
    <line x1="36" y1="6" x2="36" y2="3" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map(row =>
      [0, 1, 2, 3, 4, 5, 6].map(col => (
        <rect
          key={`${row}-${col}`}
          x={5 + col * 5.7}
          y={19 + row * 4.5}
          width="3.5"
          height="2.5"
          rx="0.5"
          fill={row === 1 && col === 3 ? '#6366f1' : '#c7d2fe'}
        />
      ))
    )}
  </svg>
);

const GroupboxIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="44" height="28" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" strokeDasharray="4 2" />
    <rect x="8" y="3" width="32" height="12" rx="2" fill="white" stroke="none" />
    <text x="10" y="12" fontSize="9" fill="#6366f1" fontWeight="bold" fontFamily="sans-serif">그룹박스</text>
    <rect x="8" y="20" width="16" height="6" rx="2" stroke="#a5b4fc" strokeWidth="1" fill="#f5f3ff" />
    <rect x="28" y="20" width="12" height="6" rx="2" stroke="#a5b4fc" strokeWidth="1" fill="#f5f3ff" />
    <rect x="8" y="29" width="20" height="4" rx="1" stroke="#a5b4fc" strokeWidth="1" fill="#f5f3ff" />
  </svg>
);

const LabelIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="4" y="20" fontSize="16" fill="#6366f1" fontWeight="bold" fontFamily="sans-serif">Aa</text>
    <text x="26" y="18" fontSize="9" fill="#94a3b8" fontFamily="sans-serif">라벨</text>
  </svg>
);

const ButtonIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="44" height="24" rx="6" fill="#6366f1" />
    <text x="24" y="20" fontSize="11" fill="white" fontFamily="sans-serif" textAnchor="middle">버튼</text>
  </svg>
);

const TextareaIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="2" width="46" height="36" rx="4" stroke="#6366f1" strokeWidth="2" fill="#eef2ff" />
    <line x1="6" y1="10" x2="32" y2="10" stroke="#c7d2fe" strokeWidth="2" />
    <line x1="6" y1="17" x2="38" y2="17" stroke="#c7d2fe" strokeWidth="2" />
    <line x1="6" y1="24" x2="26" y2="24" stroke="#c7d2fe" strokeWidth="2" />
    <path d="M38 30 L42 34 L42 30 Z" fill="#a5b4fc" />
  </svg>
);

export const controlIconMap: Record<ControlType, React.FC<IconProps>> = {
  'text-input': TextInputIcon,
  combobox: ComboboxIcon,
  checkbox: CheckboxIcon,
  radio: RadioIcon,
  'date-picker': DatePickerIcon,
  calendar: CalendarIcon,
  groupbox: GroupboxIcon,
  label: LabelIcon,
  button: ButtonIcon,
  textarea: TextareaIcon,
};
