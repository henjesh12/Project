// src/pages/SolarSystem.jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Link } from 'react-router-dom';
import StarsBackground from '../components/StarsBackground';
import Planet3D from '../components/Planet3D';
import Navigation from '../components/Navigation';

const planets = [
  { id: 'mercury', name: 'Mercury', size: 0.4, color: 'gray', position: [-8, 0, 0], speed: 1 },
  { id: 'venus', name: 'Venus', size: 0.6, color: '#ff7b25', position: [-6, 0, 0], speed: 0.8 },
  { id: 'earth', name: 'Earth', size: 0.7, color: '#2E86AB', position: [-4, 0, 0], speed: 0.6 },
  { id: 'mars', name: 'Mars', size: 0.5, color: '#cc6b32', position: [-2, 0, 0], speed: 0.7 },
  { id: 'jupiter', name: 'Jupiter', size: 1.5, color: '#e9c46a', position: [2, 0, 0], speed: 0.3 },
  { id: 'saturn', name: 'Saturn', size: 1.3, color: '#f4a261', position: [4, 0, 0], speed: 0.4, hasRings: true },
  { id: 'uranus', name: 'Uranus', size: 1, color: '#a8dadc', position: [6, 0, 0], speed: 0.5 },
  { id: 'neptune', name: 'Neptune', size: 1, color: '#457b9d', position: [8, 0, 0], speed: 0.5 },
];

export default function SolarSystem() {
  return (
    <div className="page">
      <Navigation />
      
      <Canvas
        className="canvas-container"
        camera={{ position: [0, 5, 12], fov: 50 }}
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <StarsBackground />
        
        {/* Sun */}
        <Planet3D position={[-12, 0, 0]} size={2.5} color="#f59e0b" speed={0.1} />
        
        {/* Planets */}
        {planets.map(planet => (
          <Planet3D key={planet.id} {...planet} />
        ))}
        
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          minDistance={5}
          maxDistance={30}
        />
      </Canvas>

      <div className="page-content">
        <h1 className="page-title">SOLAR SYSTEM</h1>
        <p className="page-subtitle">
          Click and drag to explore all planets
        </p>
        <div className="button-group">
          {planets.map(planet => (
            <Link 
              key={planet.id} 
              to={`/planet/${planet.id}`}
              className="space-button"
            >
              {planet.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}