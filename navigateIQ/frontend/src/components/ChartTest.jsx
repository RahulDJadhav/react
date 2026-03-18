import React from 'react';
import ChartVisualization from './ChartVisualization';
import './ChartVisualization.css';

const ChartTest = () => {
  const testData = [
    { month: 'Jan', revenue: 45000, deals: 12 },
    { month: 'Feb', revenue: 52000, deals: 15 },
    { month: 'Mar', revenue: 48000, deals: 13 },
    { month: 'Apr', revenue: 61000, deals: 18 },
    { month: 'May', revenue: 55000, deals: 16 },
    { month: 'Jun', revenue: 67000, deals: 20 }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Chart Test Page</h1>
      <ChartVisualization 
        data={testData}
        title="Sales Data Test"
        chartType="bar"
        showDownload={true}
      />
    </div>
  );
};

export default ChartTest;