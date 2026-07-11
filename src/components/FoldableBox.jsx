import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';
import * as THREE from 'three';
import { easing } from 'maath';

// Box structural dimensions
const WIDTH = 4;
const HEIGHT = 1.2;
const DEPTH = 3;
const THICKNESS = 0.04;

function BoxComponent({ open }) {
  
  const progress = useRef(0);

  const leftWallRef = useRef();
  const rightWallRef = useRef();
  const frontWallRef = useRef();
  const backWallRef = useRef();
  const lidTopRef = useRef();
  const lidFlapRef = useRef();

  useFrame((state, delta) => {
    // 0 = flat dieline, 1 = closed box
    easing.damp(progress, 'current', open ? 0 : 1, 0.25, delta);

    const t = progress.current;

    // Fold in stages
    const sideFold = Math.min(t * 1.5, 1);
    const wallFold = Math.min(Math.max((t - 0.3) * 1.5, 0), 1);
    const lidFold = Math.min(Math.max((t - 0.7) * 3, 0), 1);

    // Left side
    easing.damp(
      leftWallRef.current.rotation,
      'z',
      Math.PI  * sideFold,
      0.2,
      delta
    );
    easing.damp(
      rightWallRef.current.rotation,
      'z',
      -Math.PI * sideFold,
      0.2,
      delta
    );

    

    // Front wall
    easing.damp(
      frontWallRef.current.rotation,
      'x',
      Math.PI / 2 * wallFold,
      0.2,
      delta
    );

    // Back wall
    easing.damp(
      backWallRef.current.rotation,
      'x',
      -Math.PI / 2 * wallFold,
      0.2,
      delta
    );

    // Lid
    easing.damp(
      lidTopRef.current.rotation,
      'x',
      -Math.PI / 2 * lidFold,
      0.2,
      delta
    );

    // Tuck flap
    easing.damp(
      lidFlapRef.current.rotation,
      'x',
      -Math.PI / 2 * lidFold,
      0.2,
      delta
    );
  });
  const material = <meshStandardMaterial color="#f0f0eb" roughness={0.4} side={THREE.DoubleSide} />;

  return (
    <group position={[0, 0, 0]}>
      {/* BOTTOM */}
      <mesh castShadow receiveShadow position={[0, THICKNESS / 2, 0]}>
        <boxGeometry args={[WIDTH, THICKNESS, DEPTH]} />
        {material}
      </mesh>

      {/* LEFT SIDE  */}
      <group ref={leftWallRef} position={[-WIDTH / 2, THICKNESS / 2, 0]}>
        <mesh position={[HEIGHT / 2, THICKNESS / 2, 0]} castShadow>
          <boxGeometry args={[HEIGHT, THICKNESS, DEPTH - 0.04]} />
          {material}
        </mesh>
      </group>

      {/* RIGHT SIDE */}
      <group ref={rightWallRef} position={[WIDTH / 2, THICKNESS / 2, 0]}>
        <mesh position={[-HEIGHT / 2 , THICKNESS / 2, 0]} castShadow>
          <boxGeometry args={[HEIGHT, THICKNESS, DEPTH - 0.04]} />
          {material}
        </mesh>
        
      </group>

      {/* FRONT WALL */}
      <group ref={frontWallRef} position={[0, THICKNESS / 2, DEPTH / 2]}>
        <mesh position={[0, HEIGHT / 2, -THICKNESS / 2]} castShadow>
          <boxGeometry args={[WIDTH - 0.08, HEIGHT, THICKNESS]} />
          {material}
        </mesh>
      </group>

      {/* BACK */}
      <group ref={backWallRef} position={[0, THICKNESS / 2, -DEPTH / 2]}>
        <mesh position={[0, HEIGHT / 2, THICKNESS / 2]} castShadow>
          <boxGeometry args={[WIDTH, HEIGHT, THICKNESS]} />
          {material}
        </mesh>

        
        <group ref={lidTopRef} position={[0, HEIGHT, 0]}>
          <mesh position={[0, THICKNESS / 2, DEPTH / 2]} castShadow>
            <boxGeometry args={[WIDTH - 0.02, THICKNESS, DEPTH]} />
            {material}
          </mesh>

         
          <mesh position={[-WIDTH / 2 + THICKNESS, -HEIGHT / 2, DEPTH / 2]} castShadow>
            <boxGeometry args={[THICKNESS, HEIGHT * 0.9, DEPTH - 0.1]} />
            {material}
          </mesh>
          <mesh position={[WIDTH / 2 - THICKNESS, -HEIGHT / 2, DEPTH / 2]} castShadow>
            <boxGeometry args={[THICKNESS, HEIGHT * 0.9, DEPTH - 0.1]} />
            {material}
          </mesh>

         
          <group ref={lidFlapRef} position={[0, 0, DEPTH]}>
            <mesh position={[0, -HEIGHT / 2, -THICKNESS / 2]} castShadow>
              <boxGeometry args={[WIDTH - 0.12, HEIGHT * 0.8, THICKNESS]} />
              {material}
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function MailerBoxApp() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#18181c' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'absolute',
          top: '25px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          padding: '14px 28px',
          fontSize: '15px',
          fontWeight: '600',
          letterSpacing: '0.5px',
          cursor: 'pointer',
          borderRadius: '50px',
          border: 'none',
          backgroundColor: '#fff',
          boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
        }}
      >
        {isOpen ? "Close Box" : "Open Box Dieline"}
      </button>

      <Canvas camera={{ position: [5, 4.5, 6], fov: 45 }} shadows>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-10, 10, -10]} intensity={0.4} />
        
        <Center>
          <BoxComponent open={!isOpen} />
        </Center>

        <OrbitControls makeDefault minDistance={3} maxDistance={12} />
      </Canvas>
    </div>
  );
}




