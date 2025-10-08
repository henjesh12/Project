import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float } from '@react-three/drei';

export default function Planet3D({ 
  position = [0, 0, 0], 
  size = 1, 
  color = 'gray', 
  speed = 1,
  hasRings = false,
  name 
}) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[size, 32, 32]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <meshStandardMaterial 
            color={hovered ? 'white' : color} 
            roughness={0.3}
            metalness={0.8}
          />
        </Sphere>
        
        {hasRings && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[size * 1.8, size * 0.3, 16, 100]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.5} />
          </mesh>
        )}
      </group>
    </Float>
  );
}