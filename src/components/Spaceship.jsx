import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Spaceship() {
  const spaceshipRef = useRef();
  
  useFrame((state) => {
    if (spaceshipRef.current) {
      spaceshipRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 3;
      spaceshipRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 2;
      spaceshipRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={spaceshipRef} position={[0, 0, 5]}>
      {/* Spaceship body */}
      <mesh>
        <coneGeometry args={[0.5, 1.5, 8]} />
        <meshStandardMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Wings */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[1.5, 0.1, 0.5]} />
        <meshStandardMaterial color="#666" metalness={0.7} />
      </mesh>
      
      {/* Engine glow */}
      <pointLight color="#6366f1" intensity={2} distance={5} position={[0, -0.8, 0]} />
    </group>
  );
}