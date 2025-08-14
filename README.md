# Card Battle Game - React Project

## 📋 프로젝트 개요

React로 제작된 픽셀 아트 스타일의 카드 배틀 게임입니다. 중앙 집중식 이미지 관리 시스템을 통해 효율적이고 체계적인 게임 개발을 구현했습니다.

## 🎮 게임 화면 구성

### 1. StartScreen (시작 화면)
- **파일**: `src/openscreen/StartScreen.js`, `StartScreen.css`
- **기능**: 게임 로고, 시작 버튼, 설정 버튼
- **애니메이션**: 플로팅 아일랜드, 원소 오브, 파티클 효과
- **전환 효과**: 원형 확장 트랜지션으로 스토리 화면으로 이동

### 2. StoryScreen (스토리 화면)
- **파일**: `src/storyscreen/StoryScreen.js`, `StoryScreen.css`
- **기능**: 3단계 스토리 시퀀스 (S1 → Island → S2)
- **애니메이션**: 
  - 섬이 물에서 솟아오르는 효과
  - 물결 애니메이션
  - 자동 진행 시스템 (각 단계별 6초)

### 3. MainScreen (메인 화면)
- **파일**: `src/mainscreen/MainScreen.js`, `MainScreen.css`
- **기능**: 
  - 캐릭터 선택 시스템
  - 캐릭터 상세 정보 (스탯, 인벤토리, 스킬)
  - 탭 시스템으로 정보 분류
  - 배틀 진입 버튼

### 4. CardBattleGame (배틀 화면)
- **파일**: `src/battlescreen/CardBattleGame.js`, `CardBattleGame.css`
- **기능**:
  - 실시간 카드 배틀 시스템
  - 4가지 원소 카드 (Fire, Water, Nature, None)
  - 스킬 카드 표시 및 이펙트 시스템
  - 에너지 관리 시스템

## 🖼️ 이미지 관리 시스템

### 중앙 집중식 이미지 관리
모든 이미지를 `src/utils/imageManager.js`에서 통합 관리합니다.

#### 폴더 구조
```
src/
├── img/                        # 모든 이미지 통합 폴더
│   ├── s1.png                 # 스토리 배경 1
│   ├── s2.png                 # 스토리 배경 2
│   ├── island.png             # 섬 이미지
│   ├── islandbackground.png   # 공용 배경
│   ├── logo.png               # 게임 로고
│   ├── w1.png                 # 전사 캐릭터
│   ├── d1.png                 # 마법사 캐릭터
│   ├── forest.png             # 배틀 배경
│   ├── m1.png                 # 플레이어 캐릭터
│   ├── e1.png                 # 적 캐릭터
│   ├── red.png                # Fire 카드 배경
│   ├── blue.png               # Water 카드 배경
│   ├── green.png              # Nature 카드 배경
│   ├── none.png               # None 카드 배경
│   ├── fire.png               # Fire 이펙트
│   ├── water.png              # Water 이펙트
│   ├── glass.png              # Nature 이펙트
│   └── nonee.png              # None 이펙트
└── utils/
    └── imageManager.js        # 이미지 관리 시스템
```

#### ImageManager 주요 기능
```javascript
// 화면별 이미지 가져오기
ImageManager.getStartBackground()
ImageManager.getStoryBackground('s1')
ImageManager.getMainBackground()
ImageManager.getBattleBackground()

// 캐릭터 이미지
ImageManager.getCharacterImage('warrior')
ImageManager.getBattlePlayer()

// 카드 관련 이미지
ImageManager.getCardBackground('fire')
ImageManager.getEffectImage('water')

// 프리로딩
ImageManager.preloadStartImages()
ImageManager.preloadStoryImages()
ImageManager.preloadMainImages()
ImageManager.preloadBattleImages()
```

### 이미지 카테고리 분류
```javascript
export const GameImages = {
  story: {
    s1, s2, islandBackground, island
  },
  start: {
    background, island, logo
  },
  main: {
    background, characters: { warrior, mage }
  },
  battle: {
    background, player, enemy,
    cards: { fire, water, nature, none },
    effects: { fire, water, nature, none }
  },
  ui: {
    logo, warrior, mage
  }
}
```

## 🎨 스타일링 특징

### 픽셀 아트 렌더링
모든 이미지에 픽셀 아트 스타일 적용:
```css
image-rendering: pixelated;
image-rendering: -moz-crisp-edges;
image-rendering: crisp-edges;
```

### 반응형 디자인
- 1200px 이하: 태블릿 최적화
- 900px 이하: 모바일 최적화
- 1920px 이상: 대형 모니터 최적화

### 애니메이션 시스템
- CSS 키프레임 애니메이션
- 부드러운 전환 효과
- 인터랙티브 호버 효과

## 🔄 화면 전환 플로우

```
StartScreen → StoryScreen → MainScreen → CardBattleGame
     ↑                                        ↓
     ←——————————————————————————————————————————
```

1. **StartScreen**: 게임 시작점
2. **StoryScreen**: 자동 진행되는 스토리 시퀀스
3. **MainScreen**: 캐릭터 선택 및 준비
4. **CardBattleGame**: 실제 배틀 진행

## 🛠️ 기술적 특징

### 성능 최적화
- **이미지 프리로딩**: 각 화면 진입 전 필요 이미지 미리 로드
- **React.memo**: 불필요한 리렌더링 방지
- **useMemo, useCallback**: 메모이제이션으로 성능 향상

### 상태 관리
- React useState 활용
- 각 컴포넌트별 독립적인 상태 관리
- 콜백을 통한 화면 간 데이터 전달

### 코드 구조
- **컴포넌트 분리**: 화면별 독립적인 컴포넌트
- **CSS 모듈화**: 각 컴포넌트별 전용 CSS 파일
- **유틸리티 함수**: 공통 기능의 모듈화

## 📁 프로젝트 구조

```
card-battle-game/
├── public/
├── src/
│   ├── img/                    # 통합 이미지 폴더
│   ├── utils/
│   │   └── imageManager.js     # 이미지 관리 시스템
│   ├── openscreen/
│   │   ├── StartScreen.js
│   │   └── StartScreen.css
│   ├── storyscreen/
│   │   ├── StoryScreen.js
│   │   └── StoryScreen.css
│   ├── mainscreen/
│   │   ├── MainScreen.js
│   │   └── MainScreen.css
│   ├── battlescreen/
│   │   └── components/
│   │       ├── CardBattleGame.js
│   │       └── CardBattleGame.css
│   ├── App.js
│   └── index.js
└── package.json
```

## 🚀 실행 방법

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm start
```

### 빌드
```bash
npm run build
```

## 🎯 주요 개선사항

### 이전 문제점
- 각 폴더별로 중복된 이미지 파일들
- 하드코딩된 이미지 경로
- 비효율적인 이미지 로딩
- 유지보수의 어려움

### 개선 결과
- ✅ **중복 제거**: 동일 이미지의 중복 저장 문제 해결
- ✅ **중앙 관리**: 모든 이미지를 한 곳에서 관리
- ✅ **성능 향상**: 프리로딩으로 부드러운 화면 전환
- ✅ **유지보수성**: 이미지 경로 변경 시 한 곳만 수정
- ✅ **확장성**: 새로운 이미지나 화면 추가가 용이
- ✅ **일관성**: 모든 화면에서 동일한 이미지 관리 방식

## 🔧 트러블슈팅

### 이미지 경로 문제
```javascript
// 잘못된 경로
import ImageManager from '../utils/imageManager';

// 올바른 경로 (battlescreen/components에서)
import ImageManager from '../../utils/imageManager';
```

### 중복 이미지 이름 문제
```javascript
// 카드 배경용
none.png → ImageManager.getCardBackground('none')

// 이펙트용  
nonee.png → ImageManager.getEffectImage('none')
```

## 🎮 게임 특징

### 카드 시스템
- **4가지 원소**: Fire, Water, Nature, None
- **시각적 피드백**: 카드 선택 시 스킬 카드 표시
- **이펙트 시스템**: 원소별 고유 이펙트

### 캐릭터 시스템
- **다중 캐릭터**: 전사, 마법사, 아처
- **상세 정보**: 스탯, 레벨, 경험치
- **인벤토리**: 아이템 관리 시스템

### UI/UX
- **직관적 인터페이스**: 명확한 버튼과 메뉴
- **부드러운 애니메이션**: 모든 전환에 애니메이션 적용
- **반응형 디자인**: 다양한 화면 크기 지원

## 📝 향후 확장 계획

- [ ] 멀티플레이어 기능
- [ ] 더 많은 카드 타입 추가
- [ ] 캐릭터 커스터마이징
- [ ] 사운드 시스템 통합
- [ ] 저장/로드 기능
- [ ] 업적 시스템

---

이 프로젝트는 React와 CSS를 활용한 게임 개발의 모범 사례를 보여주며, 특히 **중앙 집중식 이미지 관리 시스템**을 통해 효율적이고 확장 가능한 구조를 구현했습니다.