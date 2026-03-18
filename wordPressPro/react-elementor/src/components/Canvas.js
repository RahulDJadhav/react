import React, { useState } from 'react';
import { WIDGET_REGISTRY } from '../widgets';

const Canvas = ({ elements, selectedElement, onSelectElement, onDeleteElement, onAddElement }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const widgetType = e.dataTransfer.getData('text/plain');
    if (widgetType && onAddElement) {
      onAddElement(widgetType);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const renderWidget = (element) => {
    const widget = WIDGET_REGISTRY[element.type];
    if (!widget) return <div>Widget not found: {element.type}</div>;

    const Component = widget.component;
    return <Component {...element.settings} />;
  };

  return (
    <div className="elementor-canvas">
      <div className="canvas-header">
        <div className="canvas-title">Edit Page</div>
      </div>
      <div className="canvas-content">
        <div className="elementor-section">
          {elements.length === 0 && (
            <div 
              className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              Drag widgets here to start building
            </div>
          )}
          
          {elements.map(element => (
            <div
              key={element.id}
              className={`elementor-element ${selectedElement?.id === element.id ? 'selected' : ''}`}
              onClick={() => onSelectElement(element)}
            >
              <div className="element-controls">
                <button 
                  className="control-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteElement(element.id);
                  }}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
              {renderWidget(element)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Canvas;