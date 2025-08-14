// 이미지 통합 관리 파일
// img 폴더의 모든 이미지들을 중앙에서 관리

// 스토리 배경 이미지들
import s1Background from '../img/s1.png';
import s2Background from '../img/s2.png';
import islandBackground from '../img/islandbackground.png';
import island from '../img/island.png';

// 배틀 스크린 이미지들
import forestBackground from '../img/forest.png';
import playerCharacter from '../img/m1.png';
import enemyCharacter from '../img/e1.png';

// 카드 배경 이미지들
import blueCard from '../img/blue.png';
import greenCard from '../img/green.png';
import noneCard from '../img/none.png';
import redCard from '../img/red.png';

// 이펙트 이미지들
import fireEffect from '../img/fire.png';
import waterEffect from '../img/water.png';
import glassEffect from '../img/glass.png';
import noneEffect from '../img/nonee.png'; // 이펙트는 nonee.png 사용

// 캐릭터 이미지들
import warrior from '../img/w1.png';      // 전사
import mage from '../img/m1.png';         // 마법사  
import rogue from '../img/d1.png';        // 도적

// 기타 이미지들 (필요에 따라 추가)
import logo from '../img/logo.png';

// 새로 추가된 상황별 이미지들
import lodingImage from '../img/loding.png';    // 로딩 이미지
import winImage from '../img/win.png';          // 승리 이미지
import w1deadImage from '../img/w1dead.png';    // 전사 패배 이미지
import m1deadImage from '../img/m1dead.png';    // 마법사 패배 이미지
import d1deadImage from '../img/d1dead.png';    // 도적 패배 이미지

export const GameImages = {
  // 스토리 스크린 관련 이미지들
  story: {
    s1: s1Background,
    s2: s2Background,
    islandBackground: islandBackground,
    island: island
  },
  
  // 시작 스크린 관련 이미지들 (스토리와 공유)
  start: {
    background: islandBackground,
    island: island,
    logo: logo
  },
  
  // 메인 스크린 관련 이미지들
  main: {
    background: islandBackground, // 배경은 공유
    characters: {
      warrior: warrior,  // w1.png - 전사
      mage: mage,        // m1.png - 마법사
      rogue: rogue       // d1.png - 도적
    }
  },
  
  // 배틀 스크린 관련 이미지들
  battle: {
    background: forestBackground,
    player: playerCharacter,
    enemy: enemyCharacter,
    cards: {
      fire: redCard,
      water: blueCard,
      nature: greenCard,
      none: noneCard
    },
    effects: {
      fire: fireEffect,
      water: waterEffect,
      nature: glassEffect,
      none: noneEffect
    }
  },
  
  // 상황별 화면 이미지들 (새로 추가)
  situation: {
    loading: lodingImage,
    victory: winImage,
    defeat: {
      warrior: w1deadImage,    // w1dead.png - 전사 패배
      mage: m1deadImage,       // m1dead.png - 마법사 패배  
      rogue: d1deadImage       // d1dead.png - 도적 패배
    }
  },
  
  // UI 요소들
  ui: {
    logo: logo,
    warrior: warrior,  // w1.png - 전사
    mage: mage,        // m1.png - 마법사
    rogue: rogue       // d1.png - 도적
  }
};

export class ImageManager {
  // 스토리 배경 이미지 가져오기
  static getStoryBackground(backgroundName) {
    return GameImages.story[backgroundName] || null;
  }
  
  // 시작 스크린 이미지 가져오기
  static getStartBackground() {
    return GameImages.start.background;
  }
  
  static getStartIsland() {
    return GameImages.start.island;
  }
  
  static getStartLogo() {
    return GameImages.start.logo;
  }
  
  // 메인 스크린 이미지 가져오기
  static getMainBackground() {
    return GameImages.main.background;
  }
  
  static getCharacterImage(characterType) {
    return GameImages.main.characters[characterType] || null;
  }
  
  // 배틀 스크린 이미지 가져오기
  static getBattleBackground() {
    return GameImages.battle.background;
  }
  
  static getBattlePlayer() {
    return GameImages.battle.player;
  }
  
  static getBattleEnemy() {
    return GameImages.battle.enemy;
  }
  
  static getCardBackground(element) {
    return GameImages.battle.cards[element] || null;
  }
  
  static getEffectImage(element) {
    return GameImages.battle.effects[element] || null;
  }
  
  // 섬 이미지 가져오기
  static getIslandImage() {
    return GameImages.story.island;
  }
  
  // 상황별 이미지 가져오기 (새로 추가된 메서드들)
  static getLoadingImage() {
    return GameImages.situation.loading;
  }
  
  static getVictoryImage() {
    return GameImages.situation.victory;
  }
  
  static getDefeatImage(characterType) {
    return GameImages.situation.defeat[characterType] || GameImages.situation.defeat.warrior;
  }
  
  // UI 이미지 가져오기
  static getUIImage(imageName) {
    return GameImages.ui[imageName] || null;
  }
  
  // 모든 상황별 이미지 프리로드 (새로 추가)
  static preloadSituationImages() {
    const situationImages = [
      GameImages.situation.loading,
      GameImages.situation.victory,
      ...Object.values(GameImages.situation.defeat)
    ];
    return Promise.all(
      situationImages.map(imageSrc => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = imageSrc;
        });
      })
    );
  }
  
  // 모든 스토리 이미지 프리로드
  static preloadStoryImages() {
    const storyImages = Object.values(GameImages.story);
    return Promise.all(
      storyImages.map(imageSrc => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = imageSrc;
        });
      })
    );
  }
  
  // 시작 스크린 이미지 프리로드
  static preloadStartImages() {
    const startImages = Object.values(GameImages.start);
    return Promise.all(
      startImages.map(imageSrc => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = imageSrc;
        });
      })
    );
  }
  
  // 메인 스크린 이미지 프리로드
  static preloadMainImages() {
    const mainImages = [
      GameImages.main.background,
      ...Object.values(GameImages.main.characters)
    ];
    return Promise.all(
      mainImages.map(imageSrc => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = imageSrc;
        });
      })
    );
  }
  
  // 배틀 스크린 이미지 프리로드
  static preloadBattleImages() {
    const battleImages = [
      GameImages.battle.background,
      GameImages.battle.player,
      GameImages.battle.enemy,
      ...Object.values(GameImages.battle.cards),
      ...Object.values(GameImages.battle.effects)
    ];
    return Promise.all(
      battleImages.map(imageSrc => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = imageSrc;
        });
      })
    );
  }
}

export default ImageManager;