import { useCallback, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { ControlType, PlacedControl, Position, Size } from '../types';
import { CONTROL_DEFINITIONS } from '../constants/controls';

export function useFormDesigner() {
  const [controls, setControls] = useState<PlacedControl[]>([]);
  const [selectedControlId, setSelectedControlId] = useState<string | null>(null);

  const addControl = useCallback(
    (controlType: ControlType, position: Position, parentId: string | null = null) => {
      const def = CONTROL_DEFINITIONS[controlType];
      const newControl: PlacedControl = {
        id: uuidv4(),
        type: controlType,
        label: def.label,
        position,
        size: { width: def.defaultWidth, height: def.defaultHeight },
        parentId,
        properties: {},
      };
      setControls(prev => [...prev, newControl]);
      setSelectedControlId(newControl.id);
      return newControl;
    },
    []
  );

  const moveControl = useCallback((id: string, position: Position) => {
    setControls(prev =>
      prev.map(c => (c.id === id ? { ...c, position } : c))
    );
  }, []);

  const resizeControl = useCallback((id: string, size: Size) => {
    setControls(prev =>
      prev.map(c => {
        if (c.id !== id) return c;
        const def = CONTROL_DEFINITIONS[c.type];
        return {
          ...c,
          size: {
            width: Math.max(size.width, def.minWidth),
            height: Math.max(size.height, def.minHeight),
          },
        };
      })
    );
  }, []);

  const removeControl = useCallback((id: string) => {
    setControls(prev => prev.filter(c => c.id !== id && c.parentId !== id));
    setSelectedControlId(prev => (prev === id ? null : prev));
  }, []);

  const updateControlProperty = useCallback(
    (id: string, key: string, value: string) => {
      setControls(prev =>
        prev.map(c =>
          c.id === id ? { ...c, properties: { ...c.properties, [key]: value } } : c
        )
      );
    },
    []
  );

  const updateControlLabel = useCallback((id: string, label: string) => {
    setControls(prev => prev.map(c => (c.id === id ? { ...c, label } : c)));
  }, []);

  const reparentControl = useCallback(
    (controlId: string, newParentId: string | null) => {
      setControls(prev =>
        prev.map(c => (c.id === controlId ? { ...c, parentId: newParentId } : c))
      );
    },
    []
  );

  const getRootControls = useCallback(() => {
    return controls.filter(c => c.parentId === null);
  }, [controls]);

  const getChildControls = useCallback(
    (parentId: string) => {
      return controls.filter(c => c.parentId === parentId);
    },
    [controls]
  );

  const selectedControl = controls.find(c => c.id === selectedControlId) ?? null;

  return {
    controls,
    selectedControlId,
    selectedControl,
    setSelectedControlId,
    addControl,
    moveControl,
    resizeControl,
    removeControl,
    updateControlProperty,
    updateControlLabel,
    reparentControl,
    getRootControls,
    getChildControls,
  };
}
