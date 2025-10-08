import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { Link } from 'react-router-dom';
import StarsBackground from '../components/StarsBackground';
import Navigation from '../components/Navigation';

export default function About() {
  return (
    <div className="page">
      <Navigation />
      
      <Canvas>
        <color attach="background" args={['#000']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        <StarsBackground />
        
        <Text
          position={[0, 2, 0]}
          color="white"
          fontSize={0.5}
          maxWidth={8}
          textAlign="center"
        >
          ABOUT SOLAR EXPLORER
        </Text>
        
        <Text
          position={[0, 0, 0]}
          color="#ccc"
          fontSize={0.2}
          maxWidth={10}
          textAlign="center"
        >
          Built with React + Three.js
        </Text>
        
        <Text
          position={[0, -1, 0]}
          color="#6366f1"
          fontSize={0.3}
          maxWidth={8}
          textAlign="center"
        >
          Explore the Cosmos
        </Text>
        
        <OrbitControls enableZoom={true} />
      </Canvas>

      <div className="page-content">
        <div style={{ 
          background: 'rgba(255,255,255,0.1)', 
          backdropFilter: 'blur(10px)',
          padding: '3rem',
          borderRadius: '20px',
          maxWidth: '600px'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About Solar Explorer</h1>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            Solar Explorer is an interactive 3D experience that allows you to journey through our solar system 
            and explore the wonders of space from your browser.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            Built with modern web technologies including React, Three.js, and Vite for a smooth and 
            immersive experience.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/" className="space-button">Home</Link>
            <Link to="/solar-system" className="space-button">Explore Planets</Link>
          </div>
        </div>
      </div>
    </div>
  );
}