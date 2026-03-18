import React from 'react';
import { WIDGET_REGISTRY, TabsEditor } from '../widgets';

const PropertiesPanel = ({ selectedElement, onUpdateElement, onPublish }) => {
  if (!selectedElement) {
    return (
      <div className="elementor-properties">
        <div className="properties-header">
          <div className="panel-title">Edit Element</div>
        </div>
        <div className="properties-content">
          <p style={{ color: '#999', textAlign: 'center' }}>
            Select an element to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const widget = WIDGET_REGISTRY[selectedElement.type];
  if (!widget) return null;

  const handleInputChange = (property, value) => {
    onUpdateElement(selectedElement.id, { [property]: value });
  };

  const renderControl = (key, control) => {
    const currentValue = selectedElement.settings[key] || control.default || '';
    const [imageMode, setImageMode] = React.useState(currentValue && currentValue.startsWith('data:image/') ? 'upload' : 'url');

    switch (control.type) {
      case 'color':
        return (
          <div className="color-control">
            <input
              type="color"
              className="color-input"
              value={currentValue}
              onChange={(e) => handleInputChange(key, e.target.value)}
            />
            <input
              type="text"
              className="control-input"
              value={currentValue}
              onChange={(e) => handleInputChange(key, e.target.value)}
            />
          </div>
        );

      case 'slider':
        const numValue = parseFloat(currentValue) || parseFloat(control.default) || 16;
        const step = control.step || 1;
        const unit = control.step ? '' : 'px';
        return (
          <div className="range-control">
            <input
              type="range"
              className="range-input"
              min={parseFloat(control.min) || 0}
              max={parseFloat(control.max) || 100}
              step={step}
              value={numValue}
              onChange={(e) => handleInputChange(key, e.target.value + unit)}
            />
            <span className="range-value">{numValue}{unit}</span>
          </div>
        );

      case 'select':
        return (
          <select
            className="control-input"
            value={currentValue}
            onChange={(e) => handleInputChange(key, e.target.value)}
          >
            {Object.entries(control.options || {}).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        );

      case 'number':
        return (
          <input
            type="number"
            className="control-input"
            value={currentValue}
            onChange={(e) => handleInputChange(key, e.target.value)}
            placeholder={control.label}
          />
        );

      case 'textarea':
        return (
          <textarea
            className="control-input"
            value={currentValue}
            onChange={(e) => handleInputChange(key, e.target.value)}
            placeholder={control.label}
            rows="3"
            style={{
              resize: 'vertical',
              minHeight: '60px'
            }}
          />
        );

      case 'image':
        const isBase64 = currentValue && currentValue.startsWith('data:image/');
        
        return (
          <div>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
              <button
                onClick={() => setImageMode('upload')}
                style={{
                  flex: 1,
                  padding: '6px 8px',
                  background: imageMode === 'upload' ? '#6366f1' : '#e2e8f0',
                  color: imageMode === 'upload' ? 'white' : '#64748b',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-upload" style={{ marginRight: '4px' }}></i>
                Upload
              </button>
              <button
                onClick={() => setImageMode('url')}
                style={{
                  flex: 1,
                  padding: '6px 8px',
                  background: imageMode === 'url' ? '#6366f1' : '#e2e8f0',
                  color: imageMode === 'url' ? 'white' : '#64748b',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-link" style={{ marginRight: '4px' }}></i>
                URL
              </button>
            </div>
            
            {imageMode === 'upload' ? (
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      handleInputChange(key, event.target.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '2px dashed #6366f1',
                  borderRadius: '8px',
                  background: '#f8fafc',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              />
            ) : (
              <input
                type="text"
                className="control-input"
                value={isBase64 ? '' : currentValue}
                onChange={(e) => handleInputChange(key, e.target.value)}
                placeholder="Enter image URL"
              />
            )}
            
            {currentValue && (
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '8px',
                  marginBottom: '4px'
                }}>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>
                    {isBase64 ? 'Uploaded Image' : 'URL Image'}
                  </span>
                  <button
                    onClick={() => handleInputChange(key, '')}
                    style={{
                      padding: '2px 6px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      fontSize: '10px',
                      cursor: 'pointer'
                    }}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <img 
                  src={currentValue} 
                  alt="Preview" 
                  style={{ 
                    width: '100%', 
                    maxHeight: '100px', 
                    objectFit: 'cover', 
                    borderRadius: '4px'
                  }} 
                />
              </div>
            )}
          </div>
        );

      case 'dual-color':
        const bgKey = key.replace('Colors', 'BackgroundColor');
        const textKey = key.replace('Colors', 'TextColor');
        const bgValue = selectedElement.settings[bgKey] || control.defaultBg || '#ffffff';
        const textValue = selectedElement.settings[textKey] || control.defaultText || '#000000';
        return (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '2px' }}>BG</div>
              <input
                type="color"
                className="color-input"
                value={bgValue}
                onChange={(e) => handleInputChange(bgKey, e.target.value)}
                style={{ width: '40px', height: '24px', padding: '0', border: 'none' }}
              />
            </div>
            <div>
              <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '2px' }}>Text</div>
              <input
                type="color"
                className="color-input"
                value={textValue}
                onChange={(e) => handleInputChange(textKey, e.target.value)}
                style={{ width: '40px', height: '24px', padding: '0', border: 'none' }}
              />
            </div>
          </div>
        );

      case 'height':
        const heightValue = parseInt(currentValue) || parseInt(control.default) || 200;
        return (
          <div style={{ position: 'relative' }}>
            <input
              type="number"
              className="control-input"
              value={heightValue}
              onChange={(e) => handleInputChange(key, e.target.value + 'px')}
              min={control.min || 50}
              max={control.max || 800}
              style={{ 
                paddingRight: '30px',
                MozAppearance: 'textfield'
              }}
            />
            <div style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1px'
            }}>
              <button
                onClick={() => handleInputChange(key, Math.min((heightValue + 10), parseInt(control.max) || 800) + 'px')}
                style={{
                  width: '16px',
                  height: '12px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: '8px',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <i className="fas fa-chevron-up"></i>
              </button>
              <button
                onClick={() => handleInputChange(key, Math.max((heightValue - 10), parseInt(control.min) || 50) + 'px')}
                style={{
                  width: '16px',
                  height: '12px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: '8px',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <i className="fas fa-chevron-down"></i>
              </button>
            </div>
          </div>
        );

      default:
        return (
          <input
            type="text"
            className="control-input"
            value={currentValue}
            onChange={(e) => handleInputChange(key, e.target.value)}
            placeholder={control.label}
          />
        );
    }
  };

  return (
    <div className="elementor-properties">
      <div className="properties-header">
        <div className="panel-title">Edit Element</div>
        <button
          onClick={onPublish}
          style={{
            marginTop: '12px',
            width: '100%',
            padding: '10px 16px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-1px)';
            e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          <i className="fas fa-rocket" style={{ marginRight: '8px' }}></i>
          Publish & Preview
        </button>
      </div>
      <div className="properties-content">
        <div className="control-group">
          <div className="control-label">Element: {widget.title}</div>
        </div>
        
        {selectedElement.type === 'tabs' ? (
          <div className="control-group">
            <div className="control-label">Edit Tabs</div>
            <TabsEditor
              tabs={selectedElement.settings.tabs || []}
              onUpdate={(updates) => onUpdateElement(selectedElement.id, updates)}
            />
          </div>
        ) : selectedElement.type === 'flipkart-card' ? (
          <div>
            <div style={{
              background: 'linear-gradient(135deg, #ff6b35, #f39c12)',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              marginBottom: '12px',
              textAlign: 'center'
            }}>
              <i className="fas fa-image" style={{ marginRight: '6px' }}></i>
              FRONT SIDE SETTINGS
            </div>
            {Object.entries(widget.controls || {}).filter(([key]) => 
              key.startsWith('front') || ['title'].includes(key)
            ).map(([key, control]) => (
              <div key={key} className="control-group">
                <div className="control-label">{control.label}</div>
                {renderControl(key, control)}
              </div>
            ))}
            
            <div style={{
              background: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              margin: '16px 0 12px 0',
              textAlign: 'center'
            }}>
              <i className="fas fa-flip-horizontal" style={{ marginRight: '6px' }}></i>
              BACK SIDE SETTINGS
            </div>
            {Object.entries(widget.controls || {}).filter(([key]) => 
              key.startsWith('back')
            ).map(([key, control]) => (
              <div key={key} className="control-group">
                <div className="control-label">{control.label}</div>
                {renderControl(key, control)}
              </div>
            ))}
          </div>
        ) : (
          Object.entries(widget.controls || {}).map(([key, control]) => (
            <div key={key} className="control-group">
              <div className="control-label">{control.label}</div>
              {renderControl(key, control)}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PropertiesPanel;