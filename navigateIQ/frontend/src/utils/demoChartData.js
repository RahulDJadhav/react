// Demo data for chart visualization testing
export const generateDemoChartData = (queryType = 'sales') => {
  const demoData = {
    // Time-based data for "past X days/months" queries
    timeSeries: [
      { period: '6 months ago', accounts: 145, revenue: 285000, engagement: 72 },
      { period: '5 months ago', accounts: 152, revenue: 298000, engagement: 75 },
      { period: '4 months ago', accounts: 148, revenue: 275000, engagement: 68 },
      { period: '3 months ago', accounts: 163, revenue: 312000, engagement: 78 },
      { period: '2 months ago', accounts: 171, revenue: 335000, engagement: 82 },
      { period: 'Last month', accounts: 178, revenue: 348000, engagement: 85 }
    ],
    
    // MQA-related data
    mqa: [
      { status: 'Approaching MQA', count: 23, percentage: 15.2 },
      { status: 'At Risk', count: 18, percentage: 11.9 },
      { status: 'On Track', count: 87, percentage: 57.6 },
      { status: 'Exceeded', count: 23, percentage: 15.3 }
    ],
    
    // Funnel data
    funnel: [
      { stage: 'Leads Generated', count: 1250, conversion: 100 },
      { stage: 'Qualified Leads', count: 875, conversion: 70 },
      { stage: 'Opportunities', count: 425, conversion: 34 },
      { stage: 'Proposals', count: 180, conversion: 14.4 },
      { stage: 'Closed Won', count: 65, conversion: 5.2 }
    ],
    
    campaigns: [
      { campaign: 'Email Marketing', leads: 1250, conversion: 8.5, revenue: 125000 },
      { campaign: 'Social Media', leads: 980, conversion: 6.2, revenue: 89000 },
      { campaign: 'Google Ads', leads: 1580, conversion: 12.3, revenue: 198000 },
      { campaign: 'Content Marketing', leads: 750, conversion: 15.8, revenue: 145000 },
      { campaign: 'Webinars', leads: 420, conversion: 22.1, revenue: 167000 }
    ],
    
    // Win rate by engagement
    winRate: [
      { engagement: 'Low (0-30%)', winRate: 12.5, deals: 45 },
      { engagement: 'Medium (31-60%)', winRate: 28.3, deals: 78 },
      { engagement: 'High (61-80%)', winRate: 45.7, deals: 92 },
      { engagement: 'Very High (81-100%)', winRate: 67.2, deals: 58 }
    ],
    
    regions: [
      { region: 'North America', sales: 125000, accounts: 45 },
      { region: 'Europe', sales: 98000, accounts: 38 },
      { region: 'Asia Pacific', sales: 87000, accounts: 32 },
      { region: 'Latin America', sales: 54000, accounts: 22 },
      { region: 'Middle East', sales: 43000, accounts: 18 }
    ]
  };
  
  return demoData[queryType] || demoData.timeSeries;
};

// Function to detect query type and return appropriate demo data
export const getDemoDataForQuery = (query) => {
  const lowerQuery = query.toLowerCase();
  
  // Time-based queries (past X days/months/years)
  if (lowerQuery.includes('past') || lowerQuery.includes('since') || 
      lowerQuery.includes('180 days') || lowerQuery.includes('30 days') ||
      lowerQuery.includes('changed') || lowerQuery.includes('trend')) {
    return generateDemoChartData('timeSeries');
  }
  
  // MQA queries
  if (lowerQuery.includes('mqa') || lowerQuery.includes('approaching')) {
    return generateDemoChartData('mqa');
  }
  
  // Funnel queries
  if (lowerQuery.includes('funnel') || lowerQuery.includes('pipeline') ||
      lowerQuery.includes('filling') || lowerQuery.includes('goals')) {
    return generateDemoChartData('funnel');
  }
  
  // Campaign queries
  if (lowerQuery.includes('campaign') || lowerQuery.includes('marketing') ||
      lowerQuery.includes('winning') || lowerQuery.includes('deals')) {
    return generateDemoChartData('campaigns');
  }
  
  // Win rate queries
  if (lowerQuery.includes('win rate') || lowerQuery.includes('engagement') ||
      lowerQuery.includes('low vs high')) {
    return generateDemoChartData('winRate');
  }
  
  // Regional queries
  if (lowerQuery.includes('region') || lowerQuery.includes('geographic')) {
    return generateDemoChartData('regions');
  }
  
  // Default to time series for general data queries
  return generateDemoChartData('timeSeries');
};