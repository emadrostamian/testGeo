import React from 'react';

const DataSummary = ({ features, onRemoveFeature }) => {
  return (
    <div className="data-summary-container">
      <h3>Data Summary</h3>
      {features.length === 0 ? (
        <p>No data added yet. Draw an exploration area to begin.</p>
      ) : (
        <ul>
          {features.map((feature) => (
            <li key={feature.id}>
              <span>{feature.type}</span>
              <button onClick={() => onRemoveFeature(feature.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DataSummary;
