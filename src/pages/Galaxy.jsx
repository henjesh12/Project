import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Link } from 'react-router-dom';
import StarsBackground from '../components/StarsBackground';
import Planet3D from '../components/Planet3D';
import Navigation from '../components/Navigation';

export default function Galaxy() {
  return (
    <div className="page">
      <Navigation />
      
      <Canvas>
        <color attach="background" args={['#000']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <StarsBackground />
        
        {/* Multiple star systems */}
        <Planet3D position={[-5, 0, 0]} size={1.2} color="#6366f1" speed={0.4} />
        <Planet3D position={[5, 2, -3]} size={0.8} color="#10b981" speed={0.6} />
        <Planet3D position={[0, -3, 2]} size={1} color="#f59e0b" speed={0.3} />
        <Planet3D position={[-3, 3, 4]} size={0.7} color="#ef4444" speed={0.5} />
        <Planet3D position={[4, -2, -2]} size={1.1} color="#8b5cf6" speed={0.4} />
        
        <OrbitControls enableZoom={true} />
      </Canvas>

      <div className="page-content">
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>GALAXY VIEW</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px' }}>
          Explore different star systems in our galaxy. Each system contains unique planets and mysteries.
        </p>
        <div>
          <Link to="/solar-system" className="space-button">Back to Solar System</Link>
          <Link to="/" className="space-button">Return Home</Link>
        </div>
      </div>
    </div>
  );
}