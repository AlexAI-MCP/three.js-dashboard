import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * NebulaParticles - 3D 성운 파티클 시스템
 * 주식의 변동성과 방향성을 성운처럼 움직이는 파티클로 시각화
 */
export default function NebulaParticles({
  position = [0, 0, 0],
  waveData,
  color = '#3b82f6',
  scale = 1
}) {
  const particlesRef = useRef();
  const timeRef = useRef(0);

  // 파티클 개수 (파동 강도에 비례)
  const particleCount = Math.floor(1000 * waveData.intensity * scale);

  // 파티클 위치 및 속성 계산
  const [positions, velocities, phases] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // 구형 분포로 파티클 배치
      const radius = Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // 초기 속도 (상승/하락 방향)
      const speed = waveData.intensity * 0.1;
      velocities[i3] = (Math.random() - 0.5) * speed;
      velocities[i3 + 1] = waveData.direction * speed * (0.5 + Math.random());
      velocities[i3 + 2] = (Math.random() - 0.5) * speed;

      // 파동 위상
      phases[i] = Math.random() * Math.PI * 2;
    }

    return [positions, velocities, phases];
  }, [particleCount, waveData]);

  // 애니메이션 업데이트
  useFrame((state, delta) => {
    if (!particlesRef.current) return;

    timeRef.current += delta;
    const positions = particlesRef.current.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // 파동 효과 적용
      const wavePhase = phases[i] + timeRef.current * waveData.frequency;
      const waveAmplitude = Math.sin(wavePhase) * waveData.intensity * 0.3;

      // 위치 업데이트 (성운처럼 흐르는 움직임)
      positions[i3] += velocities[i3] * delta;
      positions[i3 + 1] += (velocities[i3 + 1] + waveAmplitude) * delta;
      positions[i3 + 2] += velocities[i3 + 2] * delta;

      // 소용돌이 효과 (회전)
      const x = positions[i3];
      const z = positions[i3 + 2];
      const angle = delta * 0.2 * waveData.direction;
      positions[i3] = x * Math.cos(angle) - z * Math.sin(angle);
      positions[i3 + 2] = x * Math.sin(angle) + z * Math.cos(angle);

      // 경계를 벗어나면 재배치
      const distance = Math.sqrt(
        positions[i3] ** 2 +
        positions[i3 + 1] ** 2 +
        positions[i3 + 2] ** 2
      );

      if (distance > 3) {
        // 중심 근처로 재배치
        const resetRadius = Math.random() * 0.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i3] = resetRadius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = resetRadius * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = resetRadius * Math.cos(phi);
      }
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;

    // 전체 회전 (천천히)
    particlesRef.current.rotation.y += delta * 0.05 * waveData.direction;
  });

  // 파티클 머티리얼 색상
  const particleColor = useMemo(() => new THREE.Color(color), [color]);

  return (
    <points ref={particlesRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={particleColor}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation={true}
      />
    </points>
  );
}
