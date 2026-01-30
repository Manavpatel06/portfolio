"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Sphere, MeshDistortMaterial, Stars, Torus, Box } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaProjectDiagram, FaFileAlt } from "react-icons/fa";
import { socialLinks } from "@/data/portfolio";

// Animated Helix Structure
function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const helixPoints = [];
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 4;
    const y = (i / 20) * 6 - 3;
    helixPoints.push({
      pos1: [Math.cos(angle) * 2, y, Math.sin(angle) * 2] as [number, number, number],
      pos2: [Math.cos(angle + Math.PI) * 2, y, Math.sin(angle + Math.PI) * 2] as [number, number, number],
      color: i % 2 === 0 ? "#a855f7" : "#3b82f6",
    });
  }

  return (
    <group ref={groupRef}>
      {helixPoints.map((point, i) => (
        <group key={i}>
          <Sphere args={[0.15, 32, 32]} position={point.pos1}>
            <meshStandardMaterial
              color={point.color}
              emissive={point.color}
              emissiveIntensity={0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
          <Sphere args={[0.15, 32, 32]} position={point.pos2}>
            <meshStandardMaterial
              color={point.color}
              emissive={point.color}
              emissiveIntensity={0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </group>
      ))}
    </group>
  );
}

// Floating Geometric Shapes
function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Torus args={[1, 0.3, 32, 100]} position={[-4, 2, -3]} rotation={[Math.PI / 4, 0, 0]}>
          <meshStandardMaterial color="#ec4899" wireframe emissive="#ec4899" emissiveIntensity={0.5} />
        </Torus>
      </Float>

      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <Box args={[1, 1, 1]} position={[4, -2, -2]}>
          <meshStandardMaterial color="#3b82f6" wireframe emissive="#3b82f6" emissiveIntensity={0.5} />
        </Box>
      </Float>

      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2}>
        <Sphere args={[0.8, 32, 32]} position={[-3, -2, -4]}>
          <MeshDistortMaterial
            color="#10b981"
            distort={0.6}
            speed={2}
            emissive="#10b981"
            emissiveIntensity={0.4}
          />
        </Sphere>
      </Float>
    </>
  );
}

// Central Pulsating Core
function PulsatingCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 1;
      meshRef.current.scale.set(pulse, pulse, pulse);
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.2, 2]} />
      <MeshDistortMaterial
        color="#a855f7"
        distort={0.4}
        speed={2}
        emissive="#a855f7"
        emissiveIntensity={0.8}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function Scene3D() {
  return (
    <>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#a855f7" />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[0, 0, 10]} intensity={0.4} color="#ec4899" />
      <spotLight position={[0, 10, 0]} intensity={0.5} angle={0.3} penumbra={1} color="#ffffff" />
      
      <PulsatingCore />
      <DNAHelix />
      <FloatingShapes />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.8} 
        minPolarAngle={Math.PI / 3} 
      />
    </>
  );
}

export default function HomePage() {
  const navItems = [
    { label: "Projects", href: "/projects", icon: FaProjectDiagram },
    { label: "About", href: "/about", icon: FaCode },
    { label: "Publications", href: "/publications", icon: FaFileAlt },
    { label: "Contact", href: "/contact", icon: FaEnvelope },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient Overlays for Depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          className="text-center max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Subtitle Badge */}
          <motion.div
            className="inline-block mb-6 px-4 py-2 bg-purple-500/30 border border-purple-400/60 rounded-full backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-purple-200 text-sm font-medium" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)' }}>Welcome to my portfolio</p>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-purple-300 via-blue-300 to-pink-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              textShadow: '0 0 40px rgba(168, 85, 247, 0.5), 0 0 80px rgba(59, 130, 246, 0.3)',
              filter: 'drop-shadow(0 4px 20px rgba(168, 85, 247, 0.4))'
            }}
          >
            Manav
          </motion.h1>

          {/* Title */}
          <motion.p
            className="text-2xl md:text-3xl text-slate-100 mb-4 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)' }}
          >
            Computer Vision Engineer & ML Researcher
          </motion.p>

          {/* Bio */}
          <motion.p
            className="text-lg text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}
          >
            Graduate student at Arizona State University specializing in Computer Vision and Machine Learning. 
            Researcher focused on object detection, assistive technologies, and reproducible ML systems. 
            Published researcher with patent applications.
          </motion.p>

          {/* Navigation Cards */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {navItems.map((item, index) => (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className="group relative p-6 bg-slate-800/30 backdrop-blur-md border border-slate-700/50 rounded-xl hover:border-purple-500 transition-all duration-300 cursor-pointer overflow-hidden"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-blue-600/10 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <item.icon className="text-3xl text-purple-400 group-hover:text-purple-300 transition-colors" />
                    <span className="text-slate-200 font-medium">{item.label}</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 hover:border-purple-500 text-slate-200 hover:text-purple-400 transition-all"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub size={24} />
            </motion.a>
            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 hover:border-blue-500 text-slate-200 hover:text-blue-400 transition-all"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedin size={24} />
            </motion.a>
            <motion.a
              href={`mailto:${socialLinks.email}`}
              className="p-4 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 hover:border-pink-500 text-slate-200 hover:text-pink-400 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEnvelope size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
