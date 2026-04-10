import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Ambulance() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Ambulance body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 1, 3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Red cross */}
      <mesh position={[0, 0.51, 1]}>
        <boxGeometry args={[0.3, 0.6, 0.1]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.51, 1]}>
        <boxGeometry args={[0.6, 0.3, 0.1]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      {/* Wheels */}
      {[-0.8, 0.8].map((x, i) =>
        [-1, 1].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
            <meshStandardMaterial color="#333333" />
          </mesh>
        ))
      )}

      {/* Lights */}
      <pointLight position={[0, 1.5, 1.5]} color="#ff0000" intensity={2} distance={5} />
      <pointLight position={[0, 1.5, 1.5]} color="#0000ff" intensity={2} distance={5} />
    </group>
  );
}

export default function AmbulanceScene() {
  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden">
      <Canvas>
        <PerspectiveCamera makeDefault position={[5, 3, 5]} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <Ambulance />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}
