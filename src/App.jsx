import React, { useState, useEffect } from 'react';
import Card from './components/Card';
import Model3D from './components/3DModel';
import { models } from './model';
import './App.css';

function App() {
  const [selectedModel, setSelectedModel] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedModel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedModel]);

  const handleCardClick = (model) => {
    setSelectedModel(model);
  };

  const handleCloseModal = () => {
    setSelectedModel(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Assets</h1>
        <p>Click on any card to view the 3D model</p>
      </header>
      <main className="app-main">
        <Card models={models} onCardClick={handleCardClick} />
      </main>
      {selectedModel && (
        <Model3D
          modelPath={selectedModel.glbPath}
          modelName={selectedModel.name}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
