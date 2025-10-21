# 3D Market Dashboard

Three.js 기반 3D 주식 시장 시각화 대시보드입니다. 미국(S&P500, NASDAQ)과 한국(KOSPI, KOSDAQ) 주요 지수의 상위 종목들을 3D 성운 애니메이션으로 표현합니다.

## 주요 기능

- **3D 성운 시각화**: 각 주식의 변동성과 상승/하락을 3D 성운 파티클로 표현
- **실시간 애니메이션**: 파동 데이터를 기반으로 한 동적인 성운 움직임
- **인터랙티브 조작**: 마우스로 회전, 줌, 패닝 가능
- **시장 정보**: 주요 지수 및 개별 종목 정보 표시

## 포함된 데이터

### 미국 시장
- **S&P 500**: 6742pt (+1.18%)
- **NASDAQ**: 19269pt (+1.45%)
- **상위 종목**: MSFT, META, AMD, GOOGL, PLTR

### 한국 시장
- **KOSPI**: 3814pt (+1.76%)
- **KOSDAQ**: 1012pt (+2.13%)
- **상위 종목**: 삼성전자, LG에너지솔루션, 한화오션, 삼성바이오로직스, 에코프로비엠

## 설치 및 실행

### 의존성 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 자동으로 열립니다.

### 프로덕션 빌드
```bash
npm run build
```

### 프로덕션 미리보기
```bash
npm run preview
```

## 기술 스택

- **React 18**: UI 프레임워크
- **Three.js**: 3D 그래픽 라이브러리
- **@react-three/fiber**: React용 Three.js 렌더러
- **@react-three/drei**: Three.js 헬퍼 컴포넌트
- **Vite**: 빌드 도구 및 개발 서버

## 프로젝트 구조

```
three.js-dashboard/
├── src/
│   ├── components/
│   │   ├── NebulaParticles.jsx  # 3D 성운 파티클 시스템
│   │   ├── StockNebula.jsx      # 개별 주식 성운 컴포넌트
│   │   └── MarketDashboard.jsx  # 메인 대시보드
│   ├── data/
│   │   └── marketData.js        # 시장 및 주식 데이터
│   ├── App.jsx                  # 메인 앱 컴포넌트
│   └── main.jsx                 # 진입점
├── index.html
├── vite.config.js
└── package.json
```

## 조작 방법

- **회전**: 마우스 왼쪽 버튼 드래그
- **줌**: 마우스 휠 스크롤
- **패닝**: 마우스 오른쪽 버튼 드래그

## 커스터마이징

### 데이터 수정
`src/data/marketData.js` 파일에서 주식 데이터를 수정할 수 있습니다:
- 가격 및 변동률
- 파동 데이터 생성 파라미터
- 3D 공간상의 위치
- 색상

### 시각화 조정
`src/components/NebulaParticles.jsx`에서 파티클 시스템을 조정할 수 있습니다:
- 파티클 수
- 애니메이션 속도
- 파동 효과
- 색상 및 투명도

## 라이선스

MIT

## 작성자

Generated with Claude Code
