import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts';

const ChartVisualization = ({ data, chartType = 'bar', title = 'Data Visualization', showDownload = false }) => {
  const [currentChartType, setCurrentChartType] = useState(chartType);

  // Sample colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  // Process data for different chart types
  const processDataForChart = (rawData) => {
    if (!rawData || !Array.isArray(rawData)) return [];

    // For demo, assume data has numeric values
    return rawData.map((item, index) => ({
      ...item,
      fill: COLORS[index % COLORS.length]
    }));
  };

  const chartData = processDataForChart(data);

  // Download function - captures chart as PNG
  const downloadChart = () => {
    const chartContainer = document.querySelector('.chart-content svg');
    if (!chartContainer) {
      console.error('Chart not found for download');
      return;
    }

    // Create canvas element
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 400;
    
    // Create image from SVG
    const svgData = new XMLSerializer().serializeToString(chartContainer);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    const img = new Image();
    img.onload = () => {
      // Fill white background
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw the chart
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      // Download as PNG
      canvas.toBlob((blob) => {
        const element = document.createElement('a');
        element.href = URL.createObjectURL(blob);
        element.download = `${title.replace(/\s+/g, '_').toLowerCase()}_chart.png`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        URL.revokeObjectURL(url);
      }, 'image/png');
    };
    
    img.src = url;
  };

  const renderChart = () => {
    if (!chartData || chartData.length === 0) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <p>No data available for visualization</p>
          <pre style={{ textAlign: 'left', fontSize: '12px' }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      );
    }

    const keys = Object.keys(chartData[0]);
    
    // Smart key selection - prioritize account names over IDs
    const xAxisKey = keys.find(key => {
      const lowerKey = key.toLowerCase();
      return lowerKey.includes('account_name') || lowerKey.includes('accountname') || 
             lowerKey.includes('name') || lowerKey.includes('customer_name');
    }) || keys.find(key => {
      const lowerKey = key.toLowerCase();
      return !lowerKey.includes('id') && !lowerKey.includes('_id');
    }) || keys[0]; // Fallback to first column
    
    const yAxisKey = keys.find(key => {
      // Find first numeric column for Y-axis
      return chartData.some(row => {
        const value = row[key];
        return !isNaN(value) && !isNaN(parseFloat(value)) && value !== null && value !== '';
      });
    }) || keys[1]; // Fallback to second column

    switch (currentChartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey={xAxisKey} 
                fontSize={10}
                tick={{ fontSize: 10, angle: -45, textAnchor: 'end' }}
                height={60}
                interval={0}
              />
              <YAxis 
                fontSize={11}
                tick={{ fontSize: 11 }}
              />
              <Tooltip />
              <Bar dataKey={yAxisKey} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name.length > 8 ? name.substring(0, 8) + '...' : name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={yAxisKey}
                nameKey={xAxisKey}
                fontSize={10}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return <div>Chart type not supported</div>;
    }
  };

  if (!chartData || chartData.length === 0) {
    return (
      <div className="chart-container">
        <h3>{title}</h3>
        <p>No data available for visualization</p>
        <pre style={{ fontSize: '12px', textAlign: 'left' }}>
          Raw data: {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{title}</h3>
        <div className="chart-controls">
          <button
            className={`chart-type-btn ${currentChartType === 'bar' ? 'active' : ''}`}
            onClick={() => setCurrentChartType('bar')}
          >
            Bar Chart
          </button>
          <button
            className={`chart-type-btn ${currentChartType === 'pie' ? 'active' : ''}`}
            onClick={() => setCurrentChartType('pie')}
          >
            Pie Chart
          </button>
          {showDownload && (
            <button
              className="download-btn"
              onClick={downloadChart}
              title="Download chart data"
            >
              <i className="fas fa-download"></i>
              Download
            </button>
          )}
        </div>
      </div>
      <div className="chart-content">
        {renderChart()}
      </div>
    </div>
  );
};

export default ChartVisualization;