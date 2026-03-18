import React, { useState } from 'react';
import WidgetsPanel from './WidgetsPanel';
import Canvas from './Canvas';
import PropertiesPanel from './PropertiesPanel';
import { WIDGET_REGISTRY } from '../widgets';

const ElementorEditor = () => {
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const addElement = (widgetType) => {
    const widget = WIDGET_REGISTRY[widgetType];
    const defaultSettings = {};
    
    if (widget && widget.controls) {
      Object.entries(widget.controls).forEach(([key, control]) => {
        defaultSettings[key] = control.default;
      });
    }
    
    const newElement = {
      id: `element_${Date.now()}`,
      type: widgetType,
      settings: defaultSettings
    };
    
    const updatedElements = [...elements, newElement];
    setElements(updatedElements);
    setSelectedElement(newElement);
  };

  const updateElement = (elementId, newSettings) => {
    const updatedElements = elements.map(el => 
      el.id === elementId ? { ...el, settings: { ...el.settings, ...newSettings } } : el
    );
    setElements(updatedElements);
    
    // Update selected element if it's the one being updated
    if (selectedElement?.id === elementId) {
      setSelectedElement({ ...selectedElement, settings: { ...selectedElement.settings, ...newSettings } });
    }
  };

  const deleteElement = (elementId) => {
    setElements(elements.filter(el => el.id !== elementId));
    if (selectedElement?.id === elementId) {
      setSelectedElement(null);
    }
  };

  const selectElement = (element) => {
    setSelectedElement(element);
  };

  if (isPreviewMode) {
    return (
      <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
        <div style={{
          background: 'white',
          padding: '15px 20px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0, color: '#1e293b' }}>Preview Mode</h2>
          <button
            onClick={() => setIsPreviewMode(false)}
            style={{
              padding: '8px 16px',
              background: '#6366f1',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Back to Editor
          </button>
        </div>
        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
          {elements.map(element => {
            const widget = WIDGET_REGISTRY[element.type];
            if (!widget) return null;
            const Component = widget.component;
            return (
              <div key={element.id} style={{ marginBottom: '20px' }}>
                <Component {...element.settings} />
              </div>
            );
          })}
          {elements.length === 0 && (
            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '18px' }}>
              No content to preview. Go back to editor to add widgets.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="elementor-editor">
      <WidgetsPanel onAddElement={addElement} />
      <Canvas 
        elements={elements}
        selectedElement={selectedElement}
        onSelectElement={selectElement}
        onDeleteElement={deleteElement}
        onAddElement={addElement}
      />
      <PropertiesPanel 
        selectedElement={selectedElement}
        onUpdateElement={updateElement}
        onPublish={() => setIsPreviewMode(true)}
      />
    </div>
  );
};

export default ElementorEditor;