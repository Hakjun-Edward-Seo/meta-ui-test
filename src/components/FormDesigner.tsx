import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useFormDesigner } from '../hooks/useFormDesigner';
import { ControlToolbox } from './ControlToolbox';
import { DesignCanvas } from './DesignCanvas';
import { PropertyPanel } from './PropertyPanel';

export const FormDesigner: React.FC = () => {
  const {
    controls,
    selectedControlId,
    selectedControl,
    setSelectedControlId,
    addControl,
    moveControl,
    resizeControl,
    removeControl,
    updateControlLabel,
    reparentControl,
    getRootControls,
    getChildControls,
  } = useFormDesigner();

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-screen bg-gray-100">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm10 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">메타UI 폼 디자이너</h1>
              <p className="text-xs text-gray-500">드래그 앤 드롭으로 폼 화면을 설계하세요</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">
              총 {controls.length}개 컨트롤
            </span>
          </div>
        </header>

        {/* Main content */}
        <div className="flex flex-1 min-h-0">
          {/* Left: Control Toolbox */}
          <ControlToolbox />

          {/* Center: Design Canvas */}
          <DesignCanvas
            controls={controls}
            selectedControlId={selectedControlId}
            onSelectControl={setSelectedControlId}
            onAddControl={addControl}
            onMoveControl={moveControl}
            onResizeControl={resizeControl}
            onRemoveControl={removeControl}
            onReparentControl={reparentControl}
            getRootControls={getRootControls}
            getChildControls={getChildControls}
          />

          {/* Right: Property Panel */}
          <PropertyPanel
            control={selectedControl}
            onUpdateLabel={updateControlLabel}
            onResize={resizeControl}
            onRemove={removeControl}
          />
        </div>
      </div>
    </DndProvider>
  );
};
