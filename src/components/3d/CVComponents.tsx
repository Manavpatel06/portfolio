"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Box, Torus, Line } from "@react-three/drei";
import * as THREE from "three";

// Neural Network Layer Component
export function NeuralLayer({ position, nodeCount = 4, color }: { position: [number, number, number]; nodeCount?: number; color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const angle = (i / nodeCount) * Math.PI * 2;
    const radius = 1.5;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0,
    ] as [number, number, number];
  });

  return (
    <group ref={groupRef} position={position}>
      {nodes.map((nodePos, i) => (
        <Sphere key={i} args={[0.15, 16, 16]} position={nodePos}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
      ))}
    </group>
  );
}

// Animated Data Flow Particles
export function DataParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 100;
  
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] = Math.sin(state.clock.elapsedTime + i) * 5;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#a855f7"
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </points>
  );
}

// Code Matrix Effect
export function CodeMatrix() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 20 }, (_, i) => (
        <Box
          key={i}
          args={[0.1, 2, 0.1]}
          position={[
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
          ]}
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
        >
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </Box>
      ))}
    </group>
  );
}

// Rotating Data Cube
export function DataCube({ position }: { position?: [number, number, number] }) {
  const cubeRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += 0.01;
      cubeRef.current.rotation.y += 0.01;
      cubeRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <mesh ref={cubeRef} position={position || [0, 0, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#ec4899"
        wireframe
        emissive="#ec4899"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

// Orbiting Satellites (representing data nodes)
export function OrbitingNodes({ count = 8 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const radius = 3;
        return (
          <Sphere
            key={i}
            args={[0.1, 16, 16]}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle + i) * 0.5,
              Math.sin(angle) * radius,
            ]}
          >
            <meshStandardMaterial
              color={i % 2 === 0 ? "#a855f7" : "#3b82f6"}
              emissive={i % 2 === 0 ? "#a855f7" : "#3b82f6"}
              emissiveIntensity={0.8}
            />
          </Sphere>
        );
      })}
      <Torus args={[3, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#ffffff" opacity={0.2} transparent />
      </Torus>
    </group>
  );
}

// Point Cloud Visualization
export function PointCloud() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1000;
  
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    // Create point cloud in a sphere shape
    const radius = 4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    
    // Color gradient
    colors[i * 3] = Math.random() * 0.5 + 0.5; // R
    colors[i * 3 + 1] = Math.random() * 0.5 + 0.5; // G
    colors[i * 3 + 2] = 1; // B
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.8}
      />
    </points>
  );
}

// Connected Network Graph
export function NetworkGraph() {
  const nodes = [
    [2, 0, 0],
    [-2, 0, 0],
    [0, 2, 0],
    [0, -2, 0],
    [0, 0, 2],
    [0, 0, -2],
  ] as [number, number, number][];

  const connections = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
  ];

  return (
    <group>
      {nodes.map((pos, i) => (
        <Sphere key={`node-${i}`} args={[0.2, 16, 16]} position={pos}>
          <meshStandardMaterial
            color="#ec4899"
            emissive="#ec4899"
            emissiveIntensity={0.5}
            metalness={0.8}
          />
        </Sphere>
      ))}
      {connections.map(([start, end], i) => (
        <Line
          key={`line-${i}`}
          points={[nodes[start], nodes[end]]}
          color="#a855f7"
          lineWidth={2}
          transparent
          opacity={0.4}
        />
      ))}
    </group>
  );
}
