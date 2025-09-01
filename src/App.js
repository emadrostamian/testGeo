import React, { useState, useCallback } from 'react';
import MapComponent from './components/MapComponent';
import ProbabilityTable from './components/ProbabilityTable';
import DataSummary from './components/DataSummary';
import './App.css';

function App() {
  const [features, setFeatures] = useState([]);
  const [probabilityData, setProbabilityData] = useState(null);

  // Callback function for when the user finishes drawing the exploration area
  const handleDrawEnd = useCallback((olFeature) => {
    const newFeature = {
      id: new Date().getTime(), // Simple unique ID
      type: 'Exploration Area',
      olFeature: olFeature,
    };

    // For now, we only allow one exploration area
    setFeatures([newFeature]);

    // Generate randomized probability data
    const generateMockData = () => {
      const overall = Math.floor(Math.random() * 20) + 5; // 5-25%
      const minerals = [
        { name: 'Gold (Au)', chance: (Math.random() * 10).toFixed(1) },
        { name: 'Copper (Cu)', chance: (Math.random() * 15).toFixed(1) },
        { name: 'Iron (Fe)', chance: (Math.random() * 25).toFixed(1) },
        { name: 'Lead-Zinc (Pb-Zn)', chance: (Math.random() * 12).toFixed(1) },
      ];
      return { overall, minerals };
    };

    setProbabilityData(generateMockData());
  }, []);

  // Callback to remove a feature
  const handleRemoveFeature = useCallback((featureId) => {
    const featureToRemove = features.find(f => f.id === featureId);
    if (featureToRemove && featureToRemove.type === 'Exploration Area') {
      // Reset the features and probability data to allow drawing a new area
      setFeatures([]);
      setProbabilityData(null);
    }
  }, [features]);


  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Geological Exploration Platform</h1>
      </header>
      <div className="app-body">
        <div className="main-content">
          <MapComponent onDrawEnd={handleDrawEnd} key={features.length} />
          {probabilityData && <ProbabilityTable probabilityData={probabilityData} />}
        </div>
        <div className="sidebar">
          <DataSummary features={features} onRemoveFeature={handleRemoveFeature} />
        </div>
      </div>
    </div>
  );
}

export default App;
