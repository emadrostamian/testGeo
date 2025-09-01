import React, { useState } from 'react';
import Draggable from 'react-draggable';

const ProbabilityTable = ({ probabilityData }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 }); // Initial position

  const handleDrag = (e, ui) => {
    setPosition({ x: ui.x, y: ui.y });
  };

  if (!probabilityData) {
    return null;
  }

  return (
    <Draggable handle=".handle" defaultPosition={position} onDrag={handleDrag}>
      <div className="probability-table-container">
        <div className="handle" style={{ cursor: 'move', backgroundColor: '#333', color: 'white', padding: '8px', borderTopLeftRadius: '5px', borderTopRightRadius: '5px' }}>
          <span>Mineralization Probability</span>
          <button onClick={() => setIsMinimized(!isMinimized)} style={{ float: 'right', border: 'none', background: 'none', color: 'white', cursor: 'pointer' }}>
            {isMinimized ? '□' : '_'}
          </button>
        </div>
        {!isMinimized && (
          <div style={{ padding: '10px', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderBottomLeftRadius: '5px', borderBottomRightRadius: '5px' }}>
            <h4>Overall Chance: {probabilityData.overall}%</h4>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: '4px' }}>Mineral</th>
                  <th style={{ textAlign: 'right', borderBottom: '1px solid #ddd', padding: '4px' }}>Chance (%)</th>
                </tr>
              </thead>
              <tbody>
                {probabilityData.minerals.map((mineral, index) => (
                  <tr key={index}>
                    <td style={{ padding: '4px' }}>{mineral.name}</td>
                    <td style={{ textAlign: 'right', padding: '4px' }}>{mineral.chance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default ProbabilityTable;
