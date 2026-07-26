import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { SYLLABUS_DATA } from '../data/syllabusData';

// All 25 Units positions across the 5 sectors calculated exactly
function getAllUnitPositions() {
  const positions = [];
  const unitOffsets = [
    [-6.5, 0, -3.5],
    [-3.5, 0, 4.5],
    [0, 0, 6.5],
    [3.5, 0, 4.5],
    [6.5, 0, -3.5],
  ];

  SYLLABUS_DATA.forEach((zone) => {
    const [zx, _zy, zz] = zone.position;
    zone.units.forEach((unit, idx) => {
      const [ox, _oy, oz] = unitOffsets[idx] || [0, 0, 0];
      positions.push({
        unit: { ...unit, zoneTitle: zone.title, zoneColor: zone.color, unitKey: `${zone.id}-u${unit.unitNumber}` },
        pos: new THREE.Vector3(zx + ox, 0, zz + oz),
        zoneId: zone.id
      });
    });
  });
  return positions;
}

export function Player({ viewMode, setNearbyUnit, targetTeleportPos, onTeleportComplete, controlsRef }) {
  const { camera } = useThree();
  const playerRef = useRef();
  
  // Player state: position and heading angle (yaw)
  const [playerPosition, setPlayerPosition] = useState(new THREE.Vector3(0, 0.1, -22)); // Spawn near CN sector
  const [playerYaw, setPlayerYaw] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  // Keyboard controls tracking
  const keys = useRef({ w: false, a: false, s: false, d: false, ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, Shift: false });

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      if (key === 'w' || key === 'W' || key === 'ArrowUp') keys.current.w = true;
      if (key === 's' || key === 'S' || key === 'ArrowDown') keys.current.s = true;
      if (key === 'a' || key === 'A' || key === 'ArrowLeft') keys.current.a = true;
      if (key === 'd' || key === 'D' || key === 'ArrowRight') keys.current.d = true;
      if (key === 'Shift') keys.current.Shift = true;
    };

    const handleKeyUp = (e) => {
      const key = e.key;
      if (key === 'w' || key === 'W' || key === 'ArrowUp') keys.current.w = false;
      if (key === 's' || key === 'S' || key === 'ArrowDown') keys.current.s = false;
      if (key === 'a' || key === 'A' || key === 'ArrowLeft') keys.current.a = false;
      if (key === 'd' || key === 'D' || key === 'ArrowRight') keys.current.d = false;
      if (key === 'Shift') keys.current.Shift = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Handle teleportation when user clicks a Zone from top navbar or map
  useEffect(() => {
    if (targetTeleportPos) {
      const [tx, _ty, tz] = targetTeleportPos;
      const newPos = new THREE.Vector3(tx, 0.1, tz + (tz < 0 ? 12 : tz > 0 ? -12 : 14));
      setPlayerPosition(newPos);
      if (playerRef.current) {
        playerRef.current.position.copy(newPos);
      }
      onTeleportComplete?.();
    }
  }, [targetTeleportPos, onTeleportComplete]);

  // Main Physics & Camera-Driven Movement Loop
  // The player's movement and body angle directly follow where the camera/mouse is pointing!
  useFrame((state, delta) => {
    if (!playerRef.current) return;

    // Calculate movement speeds (Sprint vs Walk)
    const moveSpeed = keys.current.Shift ? 25 : 15;
    const turnSpeed = 3.5;
    let moving = false;

    const currentPos = playerRef.current.position;

    // 1. Get exact camera horizontal direction (where mouse/camera is aiming on X-Z ground)
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    camDir.y = 0;
    if (camDir.lengthSq() > 0.0001) {
      camDir.normalize();
    } else {
      camDir.set(0, 0, -1);
    }

    // Right vector relative to camera direction on ground
    const camRight = new THREE.Vector3(-camDir.z, 0, camDir.x);

    // 2. CAMERA-DRIVEN MOVEMENT (Movement follows camera where mouse points!)
    if (viewMode === 'tpv' || viewMode === 'fpv') {
      const moveVec = new THREE.Vector3(0, 0, 0);

      if (keys.current.w) moveVec.add(camDir);
      if (keys.current.s) moveVec.sub(camDir);
      if (keys.current.a) moveVec.sub(camRight);
      if (keys.current.d) moveVec.add(camRight);

      if (moveVec.lengthSq() > 0) {
        moveVec.normalize();
        currentPos.x += moveVec.x * moveSpeed * delta;
        currentPos.z += moveVec.z * moveSpeed * delta;
        moving = true;

        // Turn character body instantly/smoothly to face the exact direction we are moving
        // Because W moves in camDir, pointing your camera with the mouse and holding W makes your character
        // steer and follow right along with wherever your mouse is aiming!
        const targetAngle = Math.atan2(moveVec.x, moveVec.z);
        let diff = targetAngle - playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        setPlayerYaw(prev => prev + diff * Math.min(1.0, delta * 18));
      }

      // If in Third-Person View, ensure OrbitControls stays centered on the player's chest
      // so turning the camera with mouse swivels smoothly around the character
      if (viewMode === 'tpv' && controlsRef?.current) {
        controlsRef.current.target.lerp(
          new THREE.Vector3(currentPos.x, currentPos.y + 1.4, currentPos.z),
          Math.min(1.0, delta * 25)
        );
      }
    } else {
      // In Orbit / Free Overview Mode: Tank controls
      if (keys.current.a) setPlayerYaw(prev => prev + turnSpeed * delta);
      if (keys.current.d) setPlayerYaw(prev => prev - turnSpeed * delta);

      const forwardX = Math.sin(playerYaw);
      const forwardZ = Math.cos(playerYaw);

      if (keys.current.w) {
        currentPos.x += forwardX * moveSpeed * delta;
        currentPos.z += forwardZ * moveSpeed * delta;
        moving = true;
      }
      if (keys.current.s) {
        currentPos.x -= forwardX * moveSpeed * delta;
        currentPos.z -= forwardZ * moveSpeed * delta;
        moving = true;
      }
    }

    setIsMoving(moving);
    playerRef.current.rotation.y = playerYaw;
    setPlayerPosition(currentPos.clone());

    // Check proximity to any of the 25 Unit pedestals across the 5 sectors
    const allUnits = getAllUnitPositions();
    let closestUnit = null;
    let minDist = 5.0;

    allUnits.forEach((item) => {
      const dist = currentPos.distanceTo(item.pos);
      if (dist < minDist) {
        minDist = dist;
        closestUnit = item.unit;
      }
    });

    setNearbyUnit(closestUnit);

    // Update First-Person View Camera position directly inside visor
    if (viewMode === 'fpv') {
      const forwardX = Math.sin(playerYaw);
      const forwardZ = Math.cos(playerYaw);
      const eyePos = new THREE.Vector3(currentPos.x, currentPos.y + 2.4, currentPos.z);
      const lookPos = new THREE.Vector3(
        currentPos.x + forwardX * 25,
        currentPos.y + 2.4,
        currentPos.z + forwardZ * 25
      );
      camera.position.lerp(eyePos, delta * 20);
      camera.lookAt(lookPos);
    }
  });

  return (
    <group ref={playerRef} position={[playerPosition.x, playerPosition.y, playerPosition.z]}>
      {/* 3D Cyber-Robot Player Avatar (Visible in TPV & Orbit views) */}
      {viewMode !== 'fpv' && (
        <group position={[0, 1.2, 0]}>
          {/* Main Body Capsule */}
          <mesh castShadow>
            <capsuleGeometry args={[0.55, 1.1, 16, 32]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          </mesh>

          {/* Cybernetic Glowing Visor / Head */}
          <mesh position={[0, 0.8, 0.1]}>
            <boxGeometry args={[0.7, 0.35, 0.5]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
          </mesh>

          {/* Neon Shoulder & Chest Armor Strips */}
          <mesh position={[0, 0.2, 0.52]}>
            <planeGeometry args={[0.6, 0.4]} />
            <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={1.0} />
          </mesh>

          {/* Hovering Energy Ring beneath feet */}
          <mesh position={[0, -1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.6, 0.9, 32]} />
            <meshBasicMaterial color="#06b6d4" side={THREE.DoubleSide} />
          </mesh>

          {/* Thruster Sparkles when moving */}
          {isMoving && (
            <Sparkles
              position={[0, -1.2, 0]}
              count={35}
              scale={[1.2, 0.5, 1.2]}
              size={6}
              speed={4}
              color="#22d3ee"
            />
          )}

          {/* Player Name Tag floating above head inside Billboard so it's always readable */}
          <Billboard position={[0, 1.6, 0]}>
            <Text
              fontSize={0.3}
              color="#38bdf8"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.03}
              outlineColor="#000000"
            >
              STARK AVATAR
            </Text>
          </Billboard>
        </group>
      )}
    </group>
  );
}
