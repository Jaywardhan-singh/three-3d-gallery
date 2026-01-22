import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import './3DModel.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner-container">
      <div className="loading-spinner"></div>
      <p>Loading...</p>
    </div>
  );
};

const Model = ({ url, onLoad }) => {
  const { scene } = useGLTF(url);
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    if (clonedScene) {
      // Calculate bounding box to center and scale the model
      const box = new THREE.Box3().setFromObject(clonedScene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = maxDim > 0 ? 2 / maxDim : 1;

      // Center the model
      clonedScene.position.sub(center);
      clonedScene.scale.multiplyScalar(scale);

      if (onLoad) {
        onLoad();
      }
    }
  }, [clonedScene, onLoad]);

  return <primitive object={clonedScene} />;
};

const Scene = ({ modelPath, onLoad }) => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Model url={modelPath} onLoad={onLoad} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        dampingFactor={0.5}
        minDistance={1}
        maxDistance={100}
      />
      <Environment preset="sunset" />
    </>
  );
};

const Model3D = ({ modelPath, modelName, onClose }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
  }, [modelPath]);

  const handleModelLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
  
        {/* Header */}
        <div className="modal-header">
          <span className="modal-title">{modelName}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
  
        {/* Viewer area */}
        {isLoading && <LoadingSpinner />}
  
        <div className="viewer-wrapper">
          <div className="canvas-container">
            <Canvas>
              <Scene modelPath={modelPath} onLoad={handleModelLoad} />
            </Canvas>
  
            {/* Bottom hint */}
            <div className="viewer-hint">
              Drag to rotate | Scroll to zoom
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Model3D;
