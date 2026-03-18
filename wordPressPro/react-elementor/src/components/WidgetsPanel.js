import React, { useState } from 'react';
import { WIDGET_REGISTRY } from '../widgets';

const WidgetsPanel = ({ onAddElement }) => {
  const [expandedCategories, setExpandedCategories] = useState({ basic: true });
  const [searchTerm, setSearchTerm] = useState('');

  // Group widgets by category with subcategories
  const categories = {
    basic: {
      title: 'Basic Elements',
      icon: 'fas fa-tools',
      widgets: []
    },
    text: {
      title: 'Text & Headings',
      icon: 'fas fa-font',
      widgets: []
    },
    advanced: {
      title: 'Advanced',
      icon: 'fas fa-bolt',
      widgets: []
    },
    ecommerce: {
      title: 'E-Commerce',
      icon: 'fas fa-shopping-cart',
      widgets: []
    },
    layout: {
      title: 'Layout',
      icon: 'fas fa-th-large',
      widgets: []
    }
  };

  // Organize widgets into categories
  Object.values(WIDGET_REGISTRY).forEach(widget => {
    if (widget.name.includes('heading')) {
      categories.text.widgets.push(widget);
    } else if (widget.name === 'text') {
      categories.text.widgets.push(widget);
    } else if (widget.name === 'spacer' || widget.name === 'divider') {
      categories.layout.widgets.push(widget);
    } else if (widget.category === 'ecommerce') {
      categories.ecommerce.widgets.push(widget);
    } else if (widget.category === 'advanced') {
      categories.advanced.widgets.push(widget);
    } else {
      categories.basic.widgets.push(widget);
    }
  });

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }));
  };

  const handleDragStart = (e, widgetType) => {
    e.dataTransfer.setData('text/plain', widgetType);
  };

  const getWidgetIcon = (widgetName) => {
    const iconMap = {
      'text': 'fas fa-font',
      'button': 'fas fa-hand-pointer',
      'image': 'fas fa-image',
      'heading-h1': 'fas fa-heading',
      'heading-h2': 'fas fa-heading',
      'heading-h3': 'fas fa-heading',
      'heading-h4': 'fas fa-heading',
      'heading-h5': 'fas fa-heading',
      'heading-h6': 'fas fa-heading',
      'tabs': 'fas fa-folder-open',
      'product-card': 'fas fa-shopping-bag',
      'flipkart-card': 'fas fa-sync-alt',
      'spacer': 'fas fa-arrows-alt-v',
      'divider': 'fas fa-minus'
    };
    return iconMap[widgetName] || 'fas fa-cube';
  };

  const filteredCategories = Object.entries(categories).filter(([key, category]) => {
    if (!searchTerm) return category.widgets.length > 0;
    return category.widgets.some(widget => 
      widget.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getFilteredWidgets = (widgets) => {
    if (!searchTerm) return widgets;
    return widgets.filter(widget => 
      widget.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="elementor-panel">
      <div className="panel-header">
        <div className="panel-title">Elements</div>
        <input
          type="text"
          placeholder="Search widgets..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="widgets-list">
        {filteredCategories.map(([categoryKey, category]) => {
          const isExpanded = expandedCategories[categoryKey];
          const filteredWidgets = getFilteredWidgets(category.widgets);
          
          return (
            <div key={categoryKey} className="widget-category">
              <div 
                className="category-header"
                onClick={() => toggleCategory(categoryKey)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 8px',
                  cursor: 'pointer',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <i className={category.icon} style={{ fontSize: '14px', width: '16px' }}></i>
                  <span className="category-title" style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>
                    {category.title}
                  </span>
                  <span style={{ 
                    fontSize: '10px', 
                    background: 'rgba(99,102,241,0.3)', 
                    padding: '2px 6px', 
                    borderRadius: '10px',
                    color: '#a5b4fc'
                  }}>
                    {filteredWidgets.length}
                  </span>
                </div>
                <i className={`fas fa-chevron-right`} style={{ 
                  fontSize: '10px', 
                  transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease'
                }}></i>
              </div>
              
              {isExpanded && (
                <div style={{ 
                  maxHeight: isExpanded ? '500px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease'
                }}>
                  {filteredWidgets.map(widget => (
                    <div
                      key={widget.name}
                      className="widget-item"
                      draggable
                      onDragStart={(e) => handleDragStart(e, widget.name)}
                      onClick={() => onAddElement(widget.name)}
                      style={{ marginLeft: '16px', marginBottom: '6px' }}
                    >
                      <div className="widget-icon">
                        <i className={getWidgetIcon(widget.name)}></i>
                      </div>
                      <span>{widget.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WidgetsPanel;