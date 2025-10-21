// 시장 지수 및 상위 종목 데이터
// 각 종목의 파동(wave) 데이터는 3D 성운 애니메이션으로 표현됩니다.

export const marketIndices = {
  us: {
    sp500: {
      name: 'S&P 500',
      value: 6742,
      change: 1.18,
      color: '#3b82f6', // 파란색
    },
    nasdaq: {
      name: 'NASDAQ',
      value: 19269,
      change: 1.45,
      color: '#06b6d4', // 시안색
    },
  },
  korea: {
    kospi: {
      name: 'KOSPI',
      value: 3814,
      change: 1.76,
      color: '#ef4444', // 빨간색
    },
    kosdaq: {
      name: 'KOSDAQ',
      value: 1012,
      change: 2.13,
      color: '#f97316', // 주황색
    },
  },
};

// 파동 데이터 생성 함수
// intensity: 변동성 강도 (0-1)
// direction: 방향 (1: 상승, -1: 하락)
// frequency: 파동 빈도
function generateWaveData(baseChange, volatility = 0.3) {
  const intensity = Math.min(Math.abs(baseChange) / 5, 1); // 최대 5% 변동을 1.0으로 정규화
  const direction = baseChange >= 0 ? 1 : -1;

  // 파동 포인트 생성 (시간에 따른 변화)
  const waves = [];
  const numPoints = 50;

  for (let i = 0; i < numPoints; i++) {
    const t = i / numPoints;
    const noise = (Math.random() - 0.5) * volatility;
    const wave = {
      time: t,
      amplitude: intensity * (1 + noise),
      phase: t * Math.PI * 2 * (2 + Math.random()),
    };
    waves.push(wave);
  }

  return {
    intensity,
    direction,
    frequency: 1 + Math.random() * 2,
    waves,
  };
}

// 미국 상위 종목
export const usTopStocks = [
  {
    symbol: 'MSFT',
    name: 'Microsoft',
    price: 425.32,
    change: 2.45,
    marketCap: 3160,
    waveData: generateWaveData(2.45, 0.25),
    position: [-8, 3, 0],
    color: '#00a4ef',
  },
  {
    symbol: 'META',
    name: 'Meta Platforms',
    price: 512.18,
    change: 3.21,
    marketCap: 1320,
    waveData: generateWaveData(3.21, 0.35),
    position: [-4, 2, -2],
    color: '#0668e1',
  },
  {
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    price: 145.67,
    change: 4.12,
    marketCap: 235,
    waveData: generateWaveData(4.12, 0.45),
    position: [-6, 0, 2],
    color: '#ed1c24',
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc',
    price: 168.45,
    change: 1.89,
    marketCap: 2100,
    waveData: generateWaveData(1.89, 0.20),
    position: [-2, 1, 0],
    color: '#4285f4',
  },
  {
    symbol: 'PLTR',
    name: 'Palantir Technologies',
    price: 38.92,
    change: 5.67,
    marketCap: 85,
    waveData: generateWaveData(5.67, 0.55),
    position: [-5, -1, -1],
    color: '#fc6621',
  },
];

// 한국 상위 종목
export const koreaTopStocks = [
  {
    symbol: '005930',
    name: '삼성전자',
    price: 73200,
    change: 2.34,
    marketCap: 437000,
    waveData: generateWaveData(2.34, 0.28),
    position: [8, 3, 0],
    color: '#1428a0',
  },
  {
    symbol: '373220',
    name: 'LG에너지솔루션',
    price: 385000,
    change: 3.45,
    marketCap: 89800,
    waveData: generateWaveData(3.45, 0.38),
    position: [4, 2, -2],
    color: '#a50034',
  },
  {
    symbol: '042660',
    name: '한화오션',
    price: 45600,
    change: 6.78,
    marketCap: 8500,
    waveData: generateWaveData(6.78, 0.62),
    position: [6, 0, 2],
    color: '#ff6600',
  },
  {
    symbol: '207940',
    name: '삼성바이오로직스',
    price: 925000,
    change: 1.56,
    marketCap: 64200,
    waveData: generateWaveData(1.56, 0.18),
    position: [2, 1, 0],
    color: '#0066cc',
  },
  {
    symbol: '247540',
    name: '에코프로비엠',
    price: 198000,
    change: 4.89,
    marketCap: 14500,
    waveData: generateWaveData(4.89, 0.48),
    position: [5, -1, -1],
    color: '#00aa6c',
  },
];

// 전체 데이터 내보내기
export const marketData = {
  indices: marketIndices,
  stocks: {
    us: usTopStocks,
    korea: koreaTopStocks,
  },
};

export default marketData;
