// src/pages/Home.jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { Link } from 'react-router-dom';
import StarsBackground from '../components/StarsBackground';
import Planet3D from '../components/Planet3D';
import Spaceship from '../components/Spaceship';
import Navigation from '../components/Navigation';

export default function Home() {
  return (
    <div className="page">
      <Navigation />
      
      {/* Full Screen Canvas */}
      <Canvas
        className="canvas-container"
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]} // Better quality on high DPI screens
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        
        <StarsBackground />
        
        <Planet3D 
          position={[0, 0, 0]} 
          size={1.5} 
          color="#6366f1" 
          speed={0.3}
        />
        
        <Spaceship />
        
        <Text
          position={[0, 3, 0]}
          color="white"
          fontSize={0.8}
          anchorX="center"
          anchorY="middle"
        >
          SOLAR EXPLORER
        </Text>
        
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          minDistance={3}
          maxDistance={15}
        />
      </Canvas>

      {/* Content Overlay */}
      <div className="page-content">
        <h1 className="page-title">SOLAR EXPLORER</h1>
        <p className="page-subtitle">
          Journey through our amazing solar system in stunning 3D
        </p>
        <div className="button-group">
          <Link to="/solar-system" className="space-button">Explore Planets</Link>
          <Link to="/galaxy" className="space-button">View Galaxy</Link>
          <Link to="/about" className="space-button">Learn More</Link>
        </div>
      </div>
    </div>
  );
}