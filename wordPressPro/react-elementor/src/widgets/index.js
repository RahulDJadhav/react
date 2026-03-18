import React from 'react';

// Text Widget
export const TextWidget = ({ 
  text = 'Your text here...', 
  color = '#333333', 
  fontSize = '16px',
  fontWeight = 'normal',
  fontStyle = 'normal',
  textDecoration = 'none',
  textAlign = 'left',
  lineHeight = '1.5'
}) => (
  <div style={{ 
    color, 
    fontSize, 
    fontWeight,
    fontStyle,
    textDecoration,
    textAlign,
    lineHeight
  }}>
    {text}
  </div>
);

// Button Widget
export const ButtonWidget = ({ text = 'Click Here', backgroundColor = '#007cba', textColor = '#ffffff', borderRadius = '4px' }) => (
  <button style={{ 
    backgroundColor, color: textColor, borderRadius, border: 'none', 
    padding: '10px 20px', cursor: 'pointer' 
  }}>
    {text}
  </button>
);

// Heading Widget
export const HeadingWidget = ({ text = 'Your Heading', tag = 'h1', color = '#333333', fontSize = '32px', textAlign = 'left' }) => {
  const Tag = tag;
  return <Tag style={{ color, fontSize, textAlign, margin: 0 }}>{text}</Tag>;
};

// Image Widget
export const ImageWidget = ({ 
  src = 'https://via.placeholder.com/400x200', 
  alt = 'Image',
  width = '400',
  height = 'auto',
  borderRadius = '0px',
  borderWidth = '0px',
  borderColor = '#000000',
  borderStyle = 'solid',
  objectFit = 'cover',
  opacity = '1',
  filter = 'none',
  textAlign = 'left'
}) => {
  const borderWidthValue = parseFloat(borderWidth) || 0;
  const opacityValue = parseFloat(opacity) || 1;
  
  return (
    <div style={{ textAlign }}>
      <img 
        src={src} 
        alt={alt} 
        style={{ 
          width: width + 'px',
          height: height === 'auto' ? 'auto' : height + 'px',
          borderRadius,
          border: borderWidthValue > 0 ? `${borderWidth} ${borderStyle} ${borderColor}` : 'none',
          objectFit,
          opacity: opacityValue,
          filter: filter === 'none' ? 'none' : filter,
          transition: 'all 0.3s ease',
          display: 'inline-block'
        }} 
      />
    </div>
  );
};

// Tabs Widget
export const TabsWidget = ({ 
  tabs = [],
  tabBackgroundColor = '#f8fafc',
  tabTextColor = '#64748b',
  contentBackgroundColor = '#ffffff',
  contentTextColor = '#000000'
}) => {
  const [currentTab, setCurrentTab] = React.useState(0);
  
  if (!tabs || tabs.length === 0) {
    return <div>No tabs configured</div>;
  }
  
  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
      <div style={{ display: 'flex', background: tabBackgroundColor }}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setCurrentTab(index)}
            style={{
              padding: '10px 16px',
              border: 'none',
              background: index === currentTab ? '#6366f1' : 'transparent',
              color: index === currentTab ? 'white' : tabTextColor,
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div style={{ padding: '16px', background: contentBackgroundColor, minHeight: '60px', color: contentTextColor }}>
        <div dangerouslySetInnerHTML={{
          __html: (tabs[currentTab]?.content || 'No content')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/• (.+)/g, `<li style="margin-left: 20px; list-style-type: disc; color: ${contentTextColor};">$1</li>`)
            .replace(/((<li[^>]*>.*?<\/li>\s*)+)/g, `<ul style="margin: 8px 0; padding-left: 0; color: ${contentTextColor};">$1</ul>`)
            .replace(/\n/g, '<br>')
        }} />
      </div>
    </div>
  );
};

// Tabs Editor Component
export const TabsEditor = ({ tabs = [], onUpdate }) => {
  const [activeTab, setActiveTab] = React.useState(0);
  
  React.useEffect(() => {
    if (tabs.length === 0) {
      onUpdate({ 
        tabs: [
          { title: 'Tab 1', content: 'Content for tab 1' },
          { title: 'Tab 2', content: 'Content for tab 2' }
        ]
      });
    }
  }, [tabs.length, onUpdate]);
  
  const addTab = () => {
    const newTabs = [...tabs, { title: `Tab ${tabs.length + 1}`, content: `Content for tab ${tabs.length + 1}` }];
    onUpdate({ tabs: newTabs });
  };
  
  const removeTab = (index) => {
    if (tabs.length <= 1) return;
    const newTabs = tabs.filter((_, i) => i !== index);
    if (activeTab >= newTabs.length) setActiveTab(newTabs.length - 1);
    onUpdate({ tabs: newTabs });
  };
  
  const updateTab = (index, field, value) => {
    const newTabs = [...tabs];
    newTabs[index] = { ...newTabs[index], [field]: value };
    onUpdate({ tabs: newTabs });
  };
  
  if (tabs.length === 0) return <div>Loading...</div>;
  
  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' }}>
      <div style={{ display: 'flex', marginBottom: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        {tabs.map((tab, index) => (
          <div key={index} style={{ display: 'flex', marginRight: '8px', marginBottom: '4px' }}>
            <button
              onClick={() => setActiveTab(index)}
              style={{
                padding: '6px 12px',
                border: 'none',
                background: index === activeTab ? '#6366f1' : '#e2e8f0',
                color: index === activeTab ? 'white' : '#64748b',
                cursor: 'pointer',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            >
              {tab.title || `Tab ${index + 1}`}
            </button>
            {tabs.length > 1 && (
              <button
                onClick={() => removeTab(index)}
                style={{
                  marginLeft: '4px',
                  padding: '4px 6px',
                  border: 'none',
                  background: '#ef4444',
                  color: 'white',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '10px'
                }}
              >
                ×
              </button>
            )}
          </div>
        ))}
        <button
          onClick={addTab}
          style={{
            padding: '6px 12px',
            border: '1px dashed #6366f1',
            background: 'transparent',
            color: '#6366f1',
            cursor: 'pointer',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        >
          + Add Tab
        </button>
      </div>
      
      <div>
        <input
          type="text"
          value={tabs[activeTab]?.title || ''}
          onChange={(e) => updateTab(activeTab, 'title', e.target.value)}
          placeholder="Tab title"
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #e2e8f0',
            borderRadius: '4px',
            marginBottom: '8px'
          }}
        />
        <div>
          <div style={{ display: 'flex', gap: '4px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                const textarea = document.getElementById(`tab-content-${activeTab}`);
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const text = textarea.value;
                const selectedText = text.substring(start, end);
                const newText = text.substring(0, start) + `**${selectedText}**` + text.substring(end);
                updateTab(activeTab, 'content', newText);
              }}
              style={{
                padding: '4px 8px',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                borderRadius: '4px',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-bold"></i> Bold
            </button>
            <button
              onClick={() => {
                const textarea = document.getElementById(`tab-content-${activeTab}`);
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const text = textarea.value;
                const selectedText = text.substring(start, end);
                const newText = text.substring(0, start) + `*${selectedText}*` + text.substring(end);
                updateTab(activeTab, 'content', newText);
              }}
              style={{
                padding: '4px 8px',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                borderRadius: '4px',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-italic"></i> Italic
            </button>
            <button
              onClick={() => {
                const textarea = document.getElementById(`tab-content-${activeTab}`);
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const text = textarea.value;
                const selectedText = text.substring(start, end);
                const newText = text.substring(0, start) + `__${selectedText}__` + text.substring(end);
                updateTab(activeTab, 'content', newText);
              }}
              style={{
                padding: '4px 8px',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                borderRadius: '4px',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-underline"></i> Underline
            </button>
            <button
              onClick={() => {
                const textarea = document.getElementById(`tab-content-${activeTab}`);
                const start = textarea.selectionStart;
                const text = textarea.value;
                const newText = text.substring(0, start) + '\n• ' + text.substring(start);
                updateTab(activeTab, 'content', newText);
              }}
              style={{
                padding: '4px 8px',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                borderRadius: '4px',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-list"></i> List
            </button>
          </div>
          <textarea
            id={`tab-content-${activeTab}`}
            value={tabs[activeTab]?.content || ''}
            onChange={(e) => updateTab(activeTab, 'content', e.target.value)}
            placeholder="Tab content (supports **bold**, *italic*, • lists)"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #e2e8f0',
              borderRadius: '4px',
              minHeight: '80px',
              resize: 'vertical',
              fontFamily: 'monospace'
            }}
          />
        </div>
      </div>
    </div>
  );
};

// Product Card Widget
export const ProductCardWidget = ({ 
  image = 'https://via.placeholder.com/280x200/6366f1/ffffff?text=Premium+Product',
  title = 'Premium Wireless Headphones',
  price = '₹2,999',
  originalPrice = '₹4,999',
  discount = '40% OFF',
  rating = '4.8',
  reviews = '2,847',
  badge = 'BESTSELLER',
  imageObjectFit = 'cover',
  imageHeight = '200px',
  imageBorderRadius = '0px',
  imageOpacity = '1',
  imageFilter = 'none'
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  return (
    <div 
      style={{
        position: 'relative',
        maxWidth: '280px',
        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
        borderRadius: '16px',
        padding: '0',
        boxShadow: isHovered 
          ? '0 20px 40px rgba(99, 102, 241, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)'
          : '0 8px 25px rgba(0, 0, 0, 0.08)',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        overflow: 'hidden',
        border: '1px solid rgba(99, 102, 241, 0.1)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '6px',
        fontSize: '10px',
        fontWeight: '700',
        zIndex: 2
      }}>
        {badge}
      </div>
      
      <div style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white',
        padding: '4px 8px',
        borderRadius: '6px',
        fontSize: '11px',
        fontWeight: '600',
        zIndex: 2
      }}>
        {discount}
      </div>
      
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '16px 16px 0 0'
      }}>
        <img 
          src={image} 
          alt={title} 
          style={{ 
            width: '100%', 
            height: imageHeight, 
            objectFit: imageObjectFit,
            borderRadius: imageBorderRadius,
            opacity: parseFloat(imageOpacity),
            filter: imageFilter === 'none' ? 'none' : imageFilter,
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.4s ease'
          }} 
        />
      </div>
      
      <div style={{ padding: '16px' }}>
        <h3 style={{ 
          margin: '0 0 8px 0', 
          fontSize: '16px', 
          fontWeight: '600',
          color: '#1f2937'
        }}>
          {title}
        </h3>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '8px',
          gap: '6px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '600'
          }}>
            {rating} ⭐
          </div>
          <span style={{ 
            fontSize: '12px', 
            color: '#6b7280'
          }}>
            ({reviews} reviews)
          </span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <div>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: '700', 
              color: '#059669'
            }}>
              {price}
            </div>
            <div style={{ 
              fontSize: '13px', 
              color: '#9ca3af', 
              textDecoration: 'line-through'
            }}>
              {originalPrice}
            </div>
          </div>
        </div>
        
        <button style={{
          width: '100%',
          padding: '10px',
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

// Spacer Widget
export const SpacerWidget = ({ height = '50px' }) => (
  <div style={{ height, width: '100%' }}></div>
);

// Divider Widget
export const DividerWidget = ({ style = 'solid', color = '#ddd', thickness = '1px' }) => (
  <hr style={{ border: 'none', borderTop: `${thickness} ${style} ${color}`, margin: '20px 0' }} />
);

// Flipkart Flip Card Widget
export const FlipkartCardWidget = ({ 
  frontImage = 'https://via.placeholder.com/280x200/ff6b35/ffffff?text=Front+Side',
  frontTitle = 'Product Front',
  frontPrice = '₹1,999',
  backImage = 'https://via.placeholder.com/280x200/4ecdc4/ffffff?text=Back+Side',
  backTitle = 'Product Back',
  backFeatures = 'Premium Quality\nFast Delivery\n1 Year Warranty',
  frontImageFit = 'cover',
  backImageFit = 'cover',
  frontImageHeight = '200px',
  backImageHeight = '150px',
  frontImageRadius = '0px',
  backImageRadius = '0px',
  frontImageOpacity = '1',
  backImageOpacity = '1',
  frontImageFilter = 'none',
  backImageFilter = 'none',
  frontBackgroundColor = '#ffffff',
  backBackgroundColor = '#ffffff',
  frontTextColor = '#1f2937',
  backTextColor = '#1f2937'
}) => {
  const [isFlipped, setIsFlipped] = React.useState(false);
  
  return (
    <div 
      style={{
        perspective: '1000px',
        width: '280px',
        height: '350px',
        cursor: 'pointer'
      }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        transformStyle: 'preserve-3d',
        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s ease'
      }}>
        {/* Front Side */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          background: frontBackgroundColor,
          borderRadius: '16px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}>
          <img 
            src={frontImage} 
            alt={frontTitle}
            style={{ 
              width: '100%', 
              height: frontImageHeight, 
              objectFit: frontImageFit,
              borderRadius: frontImageRadius,
              opacity: parseFloat(frontImageOpacity),
              filter: frontImageFilter === 'none' ? 'none' : frontImageFilter
            }} 
          />
          <div style={{ padding: '16px' }}>
            <h3 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '16px', 
              fontWeight: '600',
              color: frontTextColor
            }}>
              {frontTitle}
            </h3>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: '700', 
              color: frontTextColor
            }}>
              {frontPrice}
            </div>
            <div style={{
              marginTop: '12px',
              padding: '8px',
              background: '#ede9fe',
              borderRadius: '6px',
              fontSize: '12px',
              color: '#7c3aed',
              textAlign: 'center'
            }}>
              Click to flip & see details
            </div>
          </div>
        </div>
        
        {/* Back Side */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: backBackgroundColor,
          borderRadius: '16px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
          color: 'white',
          overflow: 'hidden'
        }}>
          <img 
            src={backImage} 
            alt={backTitle}
            style={{ 
              width: '100%', 
              height: backImageHeight, 
              objectFit: backImageFit,
              borderRadius: backImageRadius,
              opacity: parseFloat(backImageOpacity),
              filter: backImageFilter === 'none' ? 'none' : backImageFilter
            }} 
          />
          <div style={{ padding: '16px' }}>
            <h3 style={{ 
              margin: '0 0 12px 0', 
              fontSize: '18px', 
              fontWeight: '600',
              color: backTextColor
            }}>
              {backTitle}
            </h3>
            <div style={{ 
              fontSize: '14px',
              lineHeight: '1.6',
              whiteSpace: 'pre-line',
              color: backTextColor
            }}>
              {backFeatures}
            </div>
            <div style={{
              marginTop: '16px',
              padding: '8px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '6px',
              fontSize: '12px',
              textAlign: 'center'
            }}>
              Click to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Widget Registry
export const WIDGET_REGISTRY = {
  text: {
    name: 'text',
    title: 'Text Editor',
    category: 'text',
    component: TextWidget,
    controls: {
      text: { type: 'textarea', label: 'Text Content', default: 'Your text here...' },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '16px', min: '10px', max: '72px' },
      fontWeight: { type: 'select', label: 'Font Weight', default: 'normal', options: { normal: 'Normal', bold: 'Bold', '300': 'Light', '600': 'Semi Bold', '700': 'Bold', '900': 'Black' } },
      fontStyle: { type: 'select', label: 'Font Style', default: 'normal', options: { normal: 'Normal', italic: 'Italic' } },
      textDecoration: { type: 'select', label: 'Text Decoration', default: 'none', options: { none: 'None', underline: 'Underline', 'line-through': 'Strike Through', overline: 'Overline' } },
      textAlign: { type: 'select', label: 'Text Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right', justify: 'Justify' } },
      lineHeight: { type: 'slider', label: 'Line Height', default: '1.5', min: '1', max: '3', step: '0.1' }
    }
  },
  button: {
    name: 'button',
    title: 'Button',
    category: 'basic',
    component: ButtonWidget,
    controls: {
      text: { type: 'text', label: 'Button Text', default: 'Click Here' },
      backgroundColor: { type: 'color', label: 'Background Color', default: '#007cba' },
      textColor: { type: 'color', label: 'Text Color', default: '#ffffff' },
      borderRadius: { type: 'slider', label: 'Border Radius', default: '4px', min: '0px', max: '50px' }
    }
  },
  'heading-h1': {
    name: 'heading-h1',
    title: 'Heading H1',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H1 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h1', options: { h1: 'H1', h2: 'H2', h3: 'H3', h4: 'H4', h5: 'H5', h6: 'H6' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '32px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  'heading-h2': {
    name: 'heading-h2',
    title: 'Heading H2',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H2 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h2', options: { h1: 'H1', h2: 'H2', h3: 'H3' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '28px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  'heading-h3': {
    name: 'heading-h3',
    title: 'Heading H3',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H3 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h3', options: { h1: 'H1', h2: 'H2', h3: 'H3', h4: 'H4', h5: 'H5', h6: 'H6' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '24px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  'heading-h4': {
    name: 'heading-h4',
    title: 'Heading H4',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H4 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h4', options: { h1: 'H1', h2: 'H2', h3: 'H3', h4: 'H4', h5: 'H5', h6: 'H6' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '20px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  'heading-h5': {
    name: 'heading-h5',
    title: 'Heading H5',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H5 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h5', options: { h1: 'H1', h2: 'H2', h3: 'H3', h4: 'H4', h5: 'H5', h6: 'H6' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '18px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  'heading-h6': {
    name: 'heading-h6',
    title: 'Heading H6',
    category: 'text',
    component: HeadingWidget,
    controls: {
      text: { type: 'text', label: 'Heading Text', default: 'Your H6 Heading' },
      tag: { type: 'select', label: 'HTML Tag', default: 'h6', options: { h1: 'H1', h2: 'H2', h3: 'H3', h4: 'H4', h5: 'H5', h6: 'H6' } },
      color: { type: 'color', label: 'Text Color', default: '#333333' },
      fontSize: { type: 'slider', label: 'Font Size', default: '16px', min: '12px', max: '72px' },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  image: {
    name: 'image',
    title: 'Image',
    category: 'basic',
    component: ImageWidget,
    controls: {
      src: { type: 'image', label: 'Choose Image', default: 'https://via.placeholder.com/400x200' },
      alt: { type: 'text', label: 'Alt Text', default: 'Image' },
      width: { type: 'number', label: 'Width (px)', default: '400', min: '50', max: '1200' },
      height: { type: 'text', label: 'Height (px or auto)', default: 'auto' },
      objectFit: { type: 'select', label: 'Fit', default: 'cover', options: { cover: 'Cover', contain: 'Contain', fill: 'Fill', 'scale-down': 'Scale Down' } },
      borderRadius: { type: 'slider', label: 'Border Radius', default: '0px', min: '0px', max: '50px' },
      borderWidth: { type: 'slider', label: 'Border Width', default: '0px', min: '0px', max: '20px' },
      borderColor: { type: 'color', label: 'Border Color', default: '#000000' },
      borderStyle: { type: 'select', label: 'Border Style', default: 'solid', options: { solid: 'Solid', dashed: 'Dashed', dotted: 'Dotted' } },
      opacity: { type: 'slider', label: 'Opacity', default: '1', min: '0', max: '1', step: '0.1' },
      filter: { type: 'select', label: 'Filter', default: 'none', options: { none: 'None', 'blur(3px)': 'Blur', 'brightness(1.3)': 'Bright', 'contrast(1.3)': 'Contrast', 'grayscale(100%)': 'Grayscale', 'sepia(100%)': 'Sepia', 'saturate(2)': 'Saturate', 'hue-rotate(90deg)': 'Hue Rotate' } },
      textAlign: { type: 'select', label: 'Alignment', default: 'left', options: { left: 'Left', center: 'Center', right: 'Right' } }
    }
  },
  tabs: {
    name: 'tabs',
    title: 'Tabs',
    category: 'advanced',
    component: TabsWidget,
    controls: {
      tabs: { 
        type: 'tabs', 
        label: 'Tabs Configuration', 
        default: [
          { title: 'Tab 1', content: 'Content for tab 1' },
          { title: 'Tab 2', content: 'Content for tab 2' }
        ]
      },
      tabColors: { type: 'dual-color', label: 'Tab Colors', defaultBg: '#f8fafc', defaultText: '#64748b' },
      contentColors: { type: 'dual-color', label: 'Content Colors', defaultBg: '#ffffff', defaultText: '#000000' }
    }
  },
  'product-card': {
    name: 'product-card',
    title: 'Product Card',
    category: 'ecommerce',
    component: ProductCardWidget,
    controls: {
      image: { type: 'image', label: 'Product Image', default: 'https://via.placeholder.com/280x200/6366f1/ffffff?text=Premium+Product' },
      title: { type: 'text', label: 'Product Title', default: 'Premium Wireless Headphones' },
      price: { type: 'text', label: 'Price', default: '₹2,999' },
      originalPrice: { type: 'text', label: 'Original Price', default: '₹4,999' },
      discount: { type: 'text', label: 'Discount', default: '40% OFF' },
      rating: { type: 'text', label: 'Rating', default: '4.8' },
      reviews: { type: 'text', label: 'Reviews Count', default: '2,847' },
      badge: { type: 'text', label: 'Badge Text', default: 'BESTSELLER' },
      imageObjectFit: { type: 'select', label: 'Image Fit', default: 'cover', options: { cover: 'Cover (Fill)', contain: 'Contain (Fit)', fill: 'Fill (Stretch)', 'scale-down': 'Scale Down' } },
      imageHeight: { type: 'height', label: 'Image Height', default: '200px', min: '100', max: '600' },
      imageBorderRadius: { type: 'slider', label: 'Image Border Radius', default: '0px', min: '0px', max: '50px' },
      imageOpacity: { type: 'slider', label: 'Image Opacity', default: '1', min: '0', max: '1', step: '0.1' },
      imageFilter: { type: 'select', label: 'Image Filter', default: 'none', options: { none: 'None', 'blur(3px)': 'Blur', 'brightness(1.3)': 'Bright', 'contrast(1.3)': 'Contrast', 'grayscale(100%)': 'Grayscale', 'sepia(100%)': 'Sepia' } }
    }
  },
  'flipkart-card': {
    name: 'flipkart-card',
    title: 'Flipkart Flip Card',
    category: 'ecommerce',
    component: FlipkartCardWidget,
    controls: {
      frontImage: { type: 'image', label: 'Front Image', default: 'https://via.placeholder.com/280x200/ff6b35/ffffff?text=Front+Side' },
      frontTitle: { type: 'text', label: 'Front Title', default: 'Product Front' },
      frontPrice: { type: 'text', label: 'Front Price', default: '₹1,999' },
      backImage: { type: 'image', label: 'Back Image', default: 'https://via.placeholder.com/280x200/4ecdc4/ffffff?text=Back+Side' },
      backTitle: { type: 'text', label: 'Back Title', default: 'Product Back' },
      backFeatures: { type: 'textarea', label: 'Back Features', default: 'Premium Quality\nFast Delivery\n1 Year Warranty' },
      frontImageFit: { type: 'select', label: 'Front Image Fit', default: 'cover', options: { cover: 'Cover (Fill)', contain: 'Contain (Fit)', fill: 'Fill (Stretch)', 'scale-down': 'Scale Down' } },
      backImageFit: { type: 'select', label: 'Back Image Fit', default: 'cover', options: { cover: 'Cover (Fill)', contain: 'Contain (Fit)', fill: 'Fill (Stretch)', 'scale-down': 'Scale Down' } },
      frontImageHeight: { type: 'height', label: 'Front Image Height', default: '200px', min: '100', max: '400' },
      backImageHeight: { type: 'height', label: 'Back Image Height', default: '150px', min: '100', max: '300' },
      frontImageRadius: { type: 'slider', label: 'Front Image Radius', default: '0px', min: '0px', max: '50px' },
      backImageRadius: { type: 'slider', label: 'Back Image Radius', default: '0px', min: '0px', max: '50px' },
      frontImageOpacity: { type: 'slider', label: 'Front Image Opacity', default: '1', min: '0', max: '1', step: '0.1' },
      backImageOpacity: { type: 'slider', label: 'Back Image Opacity', default: '1', min: '0', max: '1', step: '0.1' },
      frontImageFilter: { type: 'select', label: 'Front Image Filter', default: 'none', options: { none: 'None', 'blur(3px)': 'Blur', 'brightness(1.3)': 'Bright', 'contrast(1.3)': 'Contrast', 'grayscale(100%)': 'Grayscale', 'sepia(100%)': 'Sepia' } },
      frontColors: { type: 'dual-color', label: 'Front Colors', defaultBg: '#ffffff', defaultText: '#1f2937' },
      backImageFilter: { type: 'select', label: 'Back Image Filter', default: 'none', options: { none: 'None', 'blur(3px)': 'Blur', 'brightness(1.3)': 'Bright', 'contrast(1.3)': 'Contrast', 'grayscale(100%)': 'Grayscale', 'sepia(100%)': 'Sepia' } },
      backColors: { type: 'dual-color', label: 'Back Colors', defaultBg: '#ffffff', defaultText: '#1f2937' }
    }
  },
  spacer: {
    name: 'spacer',
    title: 'Spacer',
    category: 'layout',
    component: SpacerWidget,
    controls: {
      height: { type: 'slider', label: 'Height', default: '50px', min: '10px', max: '200px' }
    }
  },
  divider: {
    name: 'divider',
    title: 'Divider',
    category: 'layout',
    component: DividerWidget,
    controls: {
      style: { type: 'select', label: 'Style', default: 'solid', options: { solid: 'Solid', dashed: 'Dashed', dotted: 'Dotted' } },
      color: { type: 'color', label: 'Color', default: '#ddd' },
      thickness: { type: 'slider', label: 'Thickness', default: '1px', min: '1px', max: '10px' }
    }
  }
};