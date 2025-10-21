import { Html } from '@react-three/drei';
import NebulaParticles from './NebulaParticles';

/**
 * StockNebula - 개별 주식 성운 컴포넌트
 * 각 주식을 3D 성운으로 표현하고 정보를 표시
 */
export default function StockNebula({ stock }) {
  const isPositive = stock.change >= 0;

  return (
    <group position={stock.position}>
      {/* 3D 성운 파티클 */}
      <NebulaParticles
        position={[0, 0, 0]}
        waveData={stock.waveData}
        color={stock.color}
        scale={1 + stock.waveData.intensity * 0.5}
      />

      {/* 주식 정보 레이블 */}
      <Html
        position={[0, 2.5, 0]}
        center
        distanceFactor={8}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.8)',
            padding: '12px 16px',
            borderRadius: '8px',
            border: `2px solid ${stock.color}`,
            minWidth: '180px',
            boxShadow: `0 0 20px ${stock.color}40`,
          }}
        >
          <div
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: stock.color,
              marginBottom: '8px',
              fontFamily: 'monospace',
            }}
          >
            {stock.symbol}
          </div>
          <div
            style={{
              fontSize: '14px',
              color: '#ffffff',
              marginBottom: '6px',
              fontFamily: 'sans-serif',
            }}
          >
            {stock.name}
          </div>
          <div
            style={{
              fontSize: '16px',
              fontWeight: 'bold',
              color: '#ffffff',
              marginBottom: '4px',
              fontFamily: 'monospace',
            }}
          >
            {typeof stock.price === 'number' && stock.price > 1000
              ? `₩${stock.price.toLocaleString()}`
              : `$${stock.price.toFixed(2)}`}
          </div>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 'bold',
              color: isPositive ? '#10b981' : '#ef4444',
              fontFamily: 'monospace',
            }}
          >
            {isPositive ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)}%
          </div>
          <div
            style={{
              fontSize: '11px',
              color: '#9ca3af',
              marginTop: '6px',
              fontFamily: 'monospace',
            }}
          >
            시가총액: {stock.marketCap >= 1000
              ? `${(stock.marketCap / 1000).toFixed(1)}T`
              : `${stock.marketCap}B`}
          </div>
        </div>
      </Html>

      {/* 중심 광원 (성운의 핵심) */}
      <pointLight
        position={[0, 0, 0]}
        color={stock.color}
        intensity={stock.waveData.intensity * 2}
        distance={5}
        decay={2}
      />

      {/* 주변 빛 효과 */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial
          color={stock.color}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}
