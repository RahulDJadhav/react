# React Elementor-like Page Builder

A modern React-based page builder with drag & drop functionality, similar to Elementor.

## 🚀 Quick Start

```bash
cd react-elementor
npm start
```

## 📁 Project Structure

```
react-elementor/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ElementorEditor.js    # Main editor component
│   │   ├── WidgetsPanel.js       # Left sidebar with widgets
│   │   ├── Canvas.js             # Center editing area
│   │   └── PropertiesPanel.js    # Right sidebar with controls
│   ├── widgets/
│   │   └── index.js              # All widget components & registry
│   ├── App.js                    # Root component
│   ├── App.css                   # Global styles
│   └── index.js                  # React entry point
├── package.json
└── README.md
```

## ✨ Features

- **Drag & Drop Interface** - Like Elementor
- **Live Preview** - Real-time editing
- **Rich Widgets** - Text, Images, Buttons, Tabs, Product Cards
- **Advanced Controls** - Typography, spacing, colors, effects
- **Publish Mode** - Clean preview without editor interface
- **Responsive Design** - Works on all devices

## 🎯 Available Widgets

### Text & Headings
- Text Editor (with rich formatting)
- Headings H1-H6

### Basic Elements  
- Button (customizable)
- Image (with filters & alignment)

### Advanced
- Tabs (add/remove/edit)

### E-Commerce
- Product Card (Flipkart-style)

### Layout
- Spacer
- Divider

## 🛠️ Usage

1. **Start the app**: `npm start`
2. **Drag widgets** from left panel to canvas
3. **Click elements** to select and edit
4. **Customize** in right properties panel
5. **Publish** to see clean preview

## 🎨 Widget Controls

Each widget has extensive customization options:
- Typography (font, size, weight, style)
- Colors and backgrounds
- Spacing and alignment
- Borders and effects
- Responsive settings

Perfect for building landing pages, websites, and web applications with a visual editor!