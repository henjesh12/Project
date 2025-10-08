import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useParams, Link } from 'react-router-dom';
import StarsBackground from '../components/StarsBackground';
import Planet3D from '../components/Planet3D';
import Navigation from '../components/Navigation';

const planetData = {
  mercury: { name: 'Mercury', size: 1, color: 'gray', facts: ['Closest to Sun', 'No moons', 'Extreme temperatures'] },
  earth: { name: 'Earth', size: 1, color: '#2E86AB', facts: ['Only known life', '71% water', 'One moon'] },
  mars: { name: 'Mars', size: 0.8, color: '#cc6b32', facts: ['Red planet', 'Two moons', 'Olympus Mons'] },
  jupiter: { name: 'Jupiter', size: 2, color: '#e9c46a', facts: ['Largest planet', '79 moons', 'Great Red Spot'] },
  saturn: { name: 'Saturn', size: 1.8, color: '#f4a261', facts: ['Beautiful rings', '82 moons', 'Gas giant'] },
};

export default function PlanetDetail() {
  const { id } = useParams();
  const planet = planetData[id] || planetData.earth;

  return (
    <div className="page">
      <Navigation />
      
      <Canvas>
        <color attach="background" args={['#000']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        <StarsBackground />
        
        <Planet3D 
          position={[0, 0, 0]} 
          size={planet.size} 
          color={planet.color} 
          speed={0.3}
          hasRings={id === 'saturn'}
        />
        
        <Text
          position={[0, 3, 0]}
          color="white"
          fontSize={0.8}
        >
          {planet.name}
        </Text>
        
        <OrbitControls enableZoom={true} />
      </Canvas>

      <div className="page-content">
        <div style={{ 
          background: 'rgba(255,255,255,0.1)', 
          backdropFilter: 'blur(10px)',
          padding: '2rem',
          borderRadius: '20px',
          maxWidth: '500px'
        }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{planet.name}</h1>
          <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <h3>Interesting Facts:</h3>
            <ul style={{ marginTop: '1rem' }}>
              {planet.facts.map((fact, index) => (
                <li key={index} style={{ margin: '0.5rem 0' }}>{fact}</li>
              ))}
            </ul>
          </div>
          <Link to="/solar-system" className="space-button">Back to Solar System</Link>
        </div>
      </div>
    </div>
  );
}