export type ControlType =
  | 'text-input'
  | 'combobox'
  | 'checkbox'
  | 'date-picker'
  | 'calendar'
  | 'groupbox'
  | 'label'
  | 'button'
  | 'radio'
  | 'textarea';

export interface ControlDefinition {
  type: ControlType;
  label: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  canContainChildren: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface PlacedControl {
  id: string;
  type: ControlType;
  label: string;
  position: Position;
  size: Size;
  parentId: string | null;
  properties: Record<string, string>;
}

export interface DragItem {
  type: 'TOOLBOX_CONTROL';
  controlType: ControlType;
}

export interface CanvasDragItem {
  type: 'CANVAS_CONTROL';
  id: string;
  offsetX: number;
  offsetY: number;
}

export const DRAG_TYPES = {
  TOOLBOX_CONTROL: 'TOOLBOX_CONTROL',
  CANVAS_CONTROL: 'CANVAS_CONTROL',
} as const;
