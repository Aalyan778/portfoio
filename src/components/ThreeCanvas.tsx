import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface ThreeCanvasProps {
  currentSection: string;
  scrollProgress: number; // 0 to 1 inside section
  activeServiceIndex: number | null;
  onNodePositionsUpdate: (positions: { x: number; y: number; active: boolean }[]) => void;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  currentSection,
  scrollProgress,
  activeServiceIndex,
  onNodePositionsUpdate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for animation loop access
  const stateRef = useRef({
    currentSection,
    scrollProgress,
    activeServiceIndex,
  });

  // Track state changes dynamically in render loop
  useEffect(() => {
    stateRef.current = { currentSection, scrollProgress, activeServiceIndex };
  }, [currentSection, scrollProgress, activeServiceIndex]);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- SETUP SCENE, CAMERA, RENDERER ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.12);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    // Start camera slightly further away for the load-in zoom effect
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    containerRef.current.appendChild(renderer.domElement);

    // --- LIGHTING SYSTEM ---
    const ambientLight = new THREE.AmbientLight(0x080808);
    scene.add(ambientLight);

    // Warm Gold Key Light (Center-focused)
    const goldKeyLight = new THREE.PointLight(0xd4af37, 2.5, 15);
    goldKeyLight.position.set(0, 0.5, 1.5);
    scene.add(goldKeyLight);

    // Cool Rim Light (Adds luxury spatial contrast)
    const coolRimLight = new THREE.DirectionalLight(0xa5c4d4, 1.2);
    coolRimLight.position.set(-2, 3, -4);
    scene.add(coolRimLight);

    // Floating volumetric spotlight representation (represented by an evolving light point)
    const lightBeamHelper = new THREE.PointLight(0xd4af37, 1.5, 8);
    lightBeamHelper.position.set(2, -1, -2);
    scene.add(lightBeamHelper);

    // --- GEOMETRIES & MATERIALS ---
    
    // 1. Beautiful Gold Floating Particles (Dust)
    const particleCount = 450;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particleOffsets = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Scatter in a 3D volume
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      particleSpeeds[i] = 0.05 + Math.random() * 0.1;
      particleOffsets[i] = Math.random() * Math.PI * 2;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Custom Round Soft Particles
    const canvasParticle = document.createElement('canvas');
    canvasParticle.width = 16;
    canvasParticle.height = 16;
    const ctx = canvasParticle.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(212, 175, 55, 1)');
      gradient.addColorStop(0.3, 'rgba(212, 175, 55, 0.4)');
      gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvasParticle);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.12,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xfff0c0,
    });

    const dustParticles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(dustParticles);

    // 2. The Holographic Core (Centerpiece of AI Chamber)
    // Create an elegant nested sphere grid representing the Core Intellect
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, -1.5);
    scene.add(coreGroup);

    // Outer lattice
    const outerGeo = new THREE.IcosahedronGeometry(0.7, 2);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      metalness: 0.9,
      roughness: 0.1,
    });
    const outerCore = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerCore);

    // Inner glowing sphere
    const innerGeo = new THREE.SphereGeometry(0.4, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xd4af37,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.8,
      metalness: 0.5,
      roughness: 0.2,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // Inner energy rings
    const ringGeo1 = new THREE.RingGeometry(0.5, 0.52, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xd4af37, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
    const coreRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    coreRing1.rotation.x = Math.PI / 2;
    coreGroup.add(coreRing1);

    const ringGeo2 = new THREE.RingGeometry(0.55, 0.57, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xfff3cc, side: THREE.DoubleSide, transparent: true, opacity: 0.3 });
    const coreRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    coreRing2.rotation.y = Math.PI / 4;
    coreGroup.add(coreRing2);

    // Hide Core initially in Hero screen, will reveal during transitions
    coreGroup.scale.set(0.01, 0.01, 0.01);
    coreGroup.visible = false;

    // 3. Service Nodes (Constellation points orbiting the core)
    const nodeCount = 9;
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(0, 0, -1.5);
    scene.add(nodeGroup);

    const nodes: THREE.Mesh[] = [];
    const nodeSpeeds: number[] = [];
    const nodeRadii: number[] = [];
    const nodeYOffsets: number[] = [];
    const nodeAngles: number[] = [];

    // Simple placeholder geometry/material for nodes
    const nodeGeo = new THREE.IcosahedronGeometry(0.12, 1);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xd4af37,
      emissiveIntensity: 0.3,
      metalness: 0.9,
      roughness: 0.1,
    });

    for (let i = 0; i < nodeCount; i++) {
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      
      // Separate orbit trajectories
      const radius = 2.4 + (i % 3) * 0.4;
      const angle = (i / nodeCount) * Math.PI * 2 + (Math.random() * 0.4);
      const yOffset = (Math.sin(i * 1.5) * 0.8);
      
      mesh.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      
      nodeGroup.add(mesh);
      nodes.push(mesh);
      nodeSpeeds.push(0.12 + (i % 3) * 0.05); // slowly rotate speeds
      nodeRadii.push(radius);
      nodeYOffsets.push(yOffset);
      nodeAngles.push(angle);
    }

    // Dynamic lines connecting nodes to the center core
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.15,
    });

    const lines: THREE.Line[] = [];
    nodes.forEach((nodeMesh) => {
      const points = [new THREE.Vector3(0, 0, 0), nodeMesh.position];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(lineGeo, lineMaterial);
      nodeGroup.add(line);
      lines.push(line);
    });

    nodeGroup.visible = false;

    // --- MOUSE PARALLAX ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- ANIMATION REVEAL AT START ---
    // Camera zooms in over 3 seconds as requested
    gsap.to(camera.position, {
      z: 5.0,
      duration: 3.2,
      ease: 'power2.out',
    });

    // --- TICK RENDER LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const tempV3 = new THREE.Vector3();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      const { currentSection: sec, scrollProgress: progress, activeServiceIndex: activeIdx } = stateRef.current;

      // Mouse Lerping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Subtle particle animation
      const positions = dustParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Slowly float upward
        positions[i * 3 + 1] += particleSpeeds[i] * 0.015;
        // Sway sideways gently
        positions[i * 3] += Math.sin(elapsedTime * 0.5 + particleOffsets[i]) * 0.002;
        
        // Reset particle if it drifts too high or far
        if (positions[i * 3 + 1] > 6) {
          positions[i * 3 + 1] = -6;
        }
        if (Math.abs(positions[i * 3]) > 8) {
          positions[i * 3] = (Math.random() - 0.5) * 12;
        }
      }
      dustParticles.geometry.attributes.position.needsUpdate = true;
      dustParticles.rotation.y = elapsedTime * 0.01 + mouseX * 0.03;

      // --- 3D CAMERA PATHS & STATE TRANSITIONS ---
      // Standard smooth transition parameters
      let targetCamX = mouseX * 0.5;
      let targetCamY = -mouseY * 0.5;
      let targetCamZ = 5.0;
      let targetLookY = 0;
      let targetLookZ = 0;

      if (sec === 'hero') {
        // Core and nodes scaled down / invisible
        coreGroup.visible = false;
        nodeGroup.visible = false;
        
        // Camera stays centered, drifting subtly
        targetCamX = mouseX * 0.3;
        targetCamY = -mouseY * 0.3;
        targetCamZ = 5.0 - progress * 1.5; // Zoom in as user scrolls down
      }
      else if (sec === 'chamber') {
        // Reveal Core & Nodes
        coreGroup.visible = true;
        nodeGroup.visible = true;

        const scaleVal = THREE.MathUtils.lerp(0.01, 1.0, Math.min(progress * 2, 1));
        coreGroup.scale.set(scaleVal, scaleVal, scaleVal);
        nodeGroup.scale.set(scaleVal, scaleVal, scaleVal);

        // Slow orbits
        for (let i = 0; i < nodeCount; i++) {
          const mesh = nodes[i];
          const speed = nodeSpeeds[i];
          const radius = nodeRadii[i];
          
          // Calculate orbital angle
          const currentAngle = nodeAngles[i] + elapsedTime * speed * 0.3;
          
          // Set mesh 3D coordinates
          mesh.position.x = Math.cos(currentAngle) * radius;
          mesh.position.z = Math.sin(currentAngle) * radius;
          mesh.position.y = nodeYOffsets[i] + Math.sin(elapsedTime * 0.8 + i) * 0.1;

          // Update connecting line geometry
          const line = lines[i];
          const positions = line.geometry.attributes.position.array as Float32Array;
          positions[3] = mesh.position.x;
          positions[4] = mesh.position.y;
          positions[5] = mesh.position.z;
          line.geometry.attributes.position.needsUpdate = true;

          // Highlight active selected node if any
          if (activeIdx !== null) {
            const isSelected = i === activeIdx;
            (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = isSelected ? 1.5 : 0.15;
            mesh.scale.setScalar(isSelected ? 1.6 : 0.8);
          } else {
            (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4 + Math.sin(elapsedTime * 2 + i) * 0.2;
            mesh.scale.setScalar(1.0 + Math.sin(elapsedTime + i) * 0.08);
          }
        }

        // Animate outer core grid rotations
        outerCore.rotation.y = elapsedTime * 0.18;
        outerCore.rotation.x = elapsedTime * 0.08;
        innerCore.scale.setScalar(1.0 + Math.sin(elapsedTime * 3) * 0.06);

        // Camera enters chamber
        targetCamX = mouseX * 0.6;
        targetCamY = 0.5 - mouseY * 0.4;
        targetCamZ = 3.6;
        targetLookY = 0.1;
        targetLookZ = -1.5;

        // If a service node is clicked, zoom the camera toward it!
        if (activeIdx !== null) {
          const targetNode = nodes[activeIdx];
          targetCamX = targetNode.position.x * 0.85 + mouseX * 0.2;
          targetCamY = targetNode.position.y * 0.85 + 0.2 - mouseY * 0.2;
          targetCamZ = targetNode.position.z * 0.85 + 0.3;
          targetLookY = targetNode.position.y;
          targetLookZ = targetNode.position.z;
        }
      }
      else if (sec === 'services') {
        coreGroup.visible = true;
        nodeGroup.visible = true;

        // Ensure nodes keep rotating
        for (let i = 0; i < nodeCount; i++) {
          const mesh = nodes[i];
          const speed = nodeSpeeds[i];
          const radius = nodeRadii[i];
          const currentAngle = nodeAngles[i] + elapsedTime * speed * 0.2;
          
          mesh.position.x = Math.cos(currentAngle) * radius;
          mesh.position.z = Math.sin(currentAngle) * radius;
          mesh.position.y = nodeYOffsets[i] + Math.sin(elapsedTime * 0.8 + i) * 0.06;

          // Update lines
          const line = lines[i];
          const positions = line.geometry.attributes.position.array as Float32Array;
          positions[3] = mesh.position.x;
          positions[4] = mesh.position.y;
          positions[5] = mesh.position.z;
          line.geometry.attributes.position.needsUpdate = true;

          const isSelected = i === activeIdx;
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = isSelected ? 2.0 : 0.1;
          mesh.scale.setScalar(isSelected ? 1.8 : 0.5);
        }

        outerCore.rotation.y = elapsedTime * 0.1;
        innerCore.scale.setScalar(0.8 + Math.sin(elapsedTime * 1.5) * 0.03);

        // Zoom deeply into the selected Service World architectural space
        if (activeIdx !== null) {
          const targetNode = nodes[activeIdx];
          
          // Travel inside the room of that node!
          targetCamX = targetNode.position.x * 0.95 + mouseX * 0.15;
          targetCamY = targetNode.position.y * 0.95 - mouseY * 0.15;
          targetCamZ = targetNode.position.z * 0.95;
          
          targetLookY = targetNode.position.y + Math.sin(elapsedTime * 0.5) * 0.05;
          targetLookZ = targetNode.position.z - 2.0; // looking deep into the service world space
        } else {
          // General floating transition overview
          targetCamX = Math.sin(elapsedTime * 0.2) * 3.0;
          targetCamY = 1.0;
          targetCamZ = Math.cos(elapsedTime * 0.2) * 3.0;
          targetLookY = 0;
          targetLookZ = -1.5;
        }
      }
      else if (sec === 'contact') {
        // Monolith rising
        coreGroup.visible = false;
        nodeGroup.visible = false;

        targetCamX = mouseX * 0.4;
        targetCamY = 1.0 - mouseY * 0.3;
        targetCamZ = 5.2 - progress * 1.2; // Move camera closer in contact lounge
        targetLookY = 0.5;
        targetLookZ = 0;
      }
      else if (sec === 'ending') {
        // Dramatic fade to black pulling back
        targetCamX = 0;
        targetCamY = 0.5;
        targetCamZ = 5.2 + progress * 6.0; // pull far away
        targetLookY = 0.5;
        targetLookZ = 0;

        // Smoothly darken the fog to merge into absolute darkness
        const fogIntensity = THREE.MathUtils.lerp(0.12, 0.9, progress);
        scene.fog = new THREE.FogExp2(0x050505, fogIntensity);
        goldKeyLight.intensity = THREE.MathUtils.lerp(2.5, 0, progress);
        coolRimLight.intensity = THREE.MathUtils.lerp(1.2, 0, progress);
      }

      // Smooth camera slerping (Spring feel)
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;

      // Smooth target look slerping
      const currentLookAt = new THREE.Vector3(0, targetLookY, targetLookZ);
      tempV3.lerp(currentLookAt, 0.04);
      camera.lookAt(tempV3);

      // --- PROJECT 3D NODES TO 2D HTML PERCENTAGES ---
      if (sec === 'chamber' && nodeGroup.visible) {
        const updatePositions = nodes.map((nodeMesh, index) => {
          // Clone position vector
          const vec = new THREE.Vector3();
          nodeMesh.getWorldPosition(vec);
          
          // Project onto camera view plane
          vec.project(camera);
          
          // Convert NDC to screen percentages
          const x = (vec.x * 0.5 + 0.5) * 100;
          const y = (-vec.y * 0.5 + 0.5) * 100;
          
          // Return coordinates. Filter out nodes behind the camera plane
          return {
            x,
            y,
            active: vec.z <= 1, // true if in front of camera plane
          };
        });
        
        onNodePositionsUpdate(updatePositions);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // --- HANDLE WINDOW RESIZING ---
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(containerRef.current);

    // --- CLEAN UP RESOURCES ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      try {
        renderer.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        particleTexture.dispose();
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        nodeGeo.dispose();
        nodeMat.dispose();
        lineMaterial.dispose();
        lines.forEach(l => {
          l.geometry.dispose();
        });
        if (containerRef.current) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          containerRef.current.removeChild(renderer.domElement);
        }
      } catch (err) {
        console.warn("Error during ThreeJS cleanup", err);
      }
    };
  }, [onNodePositionsUpdate]);

  return (
    <div
      id="three-canvas-container"
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    />
  );
};
