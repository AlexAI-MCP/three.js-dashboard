import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei';
import StockNebula from './StockNebula';
import { marketData } from '../data/marketData';

/**
 * Scene - 3D 씬 구성
 */
function Scene() {
  const { stocks } = marketData;

  return (
    <>
      {/* 카메라 */}
      <PerspectiveCamera makeDefault position={[0, 5, 20]} fov={60} />

      {/* 조명 */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />

      {/* 배경 별 */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* 미국 주식 성운들 */}
      {stocks.us.map((stock) => (
        <StockNebula key={stock.symbol} stock={stock} />
      ))}

      {/* 한국 주식 성운들 */}
      {stocks.korea.map((stock) => (
        <StockNebula key={stock.symbol} stock={stock} />
      ))}

      {/* 카메라 컨트롤 */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={10}
        maxDistance={50}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

/**
 * LoadingFallback - 로딩 화면
 */
function LoadingFallback() {
  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'white',
        fontSize: '24px',
        fontFamily: 'sans-serif',
      }}
    >
      Loading 3D Market Dashboard...
    </div>
  );
}

/**
 * MarketInfo - 시장 지수 정보 패널
 */
function MarketInfo() {
  const { indices } = marketData;

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(0, 0, 0, 0.8)',
        padding: '20px',
        borderRadius: '12px',
        color: 'white',
        fontFamily: 'sans-serif',
        minWidth: '300px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <h2
        style={{
          margin: '0 0 16px 0',
          fontSize: '24px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Market Dashboard
      </h2>

      <div style={{ marginBottom: '20px' }}>
        <h3
          style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            color: '#9ca3af',
            fontWeight: 'normal',
          }}
        >
          🇺🇸 US Markets
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <IndexItem index={indices.us.sp500} />
          <IndexItem index={indices.us.nasdaq} />
        </div>
      </div>

      <div>
        <h3
          style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            color: '#9ca3af',
            fontWeight: 'normal',
          }}
        >
          🇰🇷 Korea Markets
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <IndexItem index={indices.korea.kospi} />
          <IndexItem index={indices.korea.kosdaq} />
        </div>
      </div>
    </div>
  );
}

/**
 * IndexItem - 개별 지수 항목
 */
function IndexItem({ index }) {
  const isPositive = index.change >= 0;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 12px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '6px',
        borderLeft: `3px solid ${index.color}`,
      }}
    >
      <div>
        <div style={{ fontSize: '14px', fontWeight: 'bold' }}>
          {index.name}
        </div>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>
          {index.value.toLocaleString()} pt
        </div>
      </div>
      <div
        style={{
          fontSize: '14px',
          fontWeight: 'bold',
          color: isPositive ? '#10b981' : '#ef4444',
        }}
      >
        {isPositive ? '▲' : '▼'} {Math.abs(index.change).toFixed(2)}%
      </div>
    </div>
  );
}

/**
 * Controls - 조작 가이드
 */
function Controls() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.8)',
        padding: '16px',
        borderRadius: '8px',
        color: 'white',
        fontFamily: 'sans-serif',
        fontSize: '12px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Controls</div>
      <div style={{ color: '#9ca3af' }}>🖱️ Drag: Rotate</div>
      <div style={{ color: '#9ca3af' }}>🔍 Scroll: Zoom</div>
      <div style={{ color: '#9ca3af' }}>⌨️ Right-click: Pan</div>
    </div>
  );
}

/**
 * MarketDashboard - 메인 대시보드 컴포넌트
 */
export default function MarketDashboard() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000000' }}>
      {/* 시장 정보 패널 */}
      <MarketInfo />

      {/* 조작 가이드 */}
      <Controls />

      {/* 3D Canvas */}
      <Canvas>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* 로딩 상태 */}
      <Suspense fallback={<LoadingFallback />} />
    </div>
  );
}
