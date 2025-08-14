import React, { useState, useEffect } from 'react';
import ImageManager from '../utils/imageManager';
import './StoryScreen.css';

const StoryScreen = ({ onContinue }) => {
  const [currentStage, setCurrentStage] = useState('s1'); // 's1', 'island', 's2'
  const [islandVisible, setIslandVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // 이미지 프리로드
    ImageManager.preloadStoryImages().catch(console.error);

    // S1을 6초 보여주기
    const s1Timer = setTimeout(() => {
      setCurrentStage('island');
      // 섬 솟아오르기 시작
      setTimeout(() => {
        setIslandVisible(true);
      }, 500);
      
      // 섬을 6초 보여준 후 S2로 전환
      setTimeout(() => {
        setCurrentStage('s2');
        setIslandVisible(false);
        
        // S2를 6초 보여준 후 페이드아웃 시작
        setTimeout(() => {
          setIsTransitioning(true);
          // 페이드아웃 후 배틀스크린으로
          setTimeout(() => {
            onContinue();
          }, 2000);
        }, 6000);
      }, 6000);
    }, 6000);

    return () => clearTimeout(s1Timer);
  }, [onContinue]);

  const getBackgroundClass = () => {
    let baseClass = '';
    switch(currentStage) {
      case 's1':
        baseClass = 'story-background s1-background';
        break;
      case 'island':
        baseClass = 'story-background island-background';
        break;
      case 's2':
        baseClass = 'story-background s2-background';
        break;
      default:
        baseClass = 'story-background s1-background';
    }
    
    return isTransitioning ? `${baseClass} transitioning` : baseClass;
  };

  // 배경 이미지 스타일 가져오기
  const getBackgroundStyle = () => {
    let backgroundImage = '';
    switch(currentStage) {
      case 's1':
        backgroundImage = ImageManager.getStoryBackground('s1');
        break;
      case 'island':
        backgroundImage = ImageManager.getStoryBackground('islandBackground');
        break;
      case 's2':
        backgroundImage = ImageManager.getStoryBackground('s2');
        break;
      default:
        backgroundImage = ImageManager.getStoryBackground('s1');
    }
    
    return {
      backgroundImage: `url(${backgroundImage})`
    };
  };

  // 섬 이미지 스타일 가져오기
  const getIslandStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getIslandImage()})`
    };
  };

  const renderStoryText = () => {
    if (currentStage === 's1') {
      return (
        <div className="story-text">
          <h1 className="story-title">고대의 예언</h1>
          <p className="story-description">
            신비한 동굴 깊숙한 곳에서, 고대 영웅들이 모이고 있다. 위대한 각성의 예언이 전해지는 곳에서...
          </p>
        </div>
      );
    } else if (currentStage === 's2') {
      return (
        <div className="story-text">
          <h1 className="story-title">섬의 각성</h1>
          <p className="story-description">
            전설의 섬이 심연에서 솟아올랐고, 그 비밀과 강의 주사위의 힘을 드러냈다. 이제 당신의 모험이 시작된다!
          </p>
        </div>
      );
    } else {
      return (
        <div className="story-text">
          <h1 className="story-title">전설의 시작...</h1>
          <p className="story-description">
            신비한 물의 깊은 곳에서, 고대의 섬이 솟아오르며,
            원소 마법의 비밀과 강의 주사위의 힘을 가져왔다.
          </p>
        </div>
      );
    }
  };

  return (
    <div className="story-screen">
      <div 
        className={getBackgroundClass()}
        style={getBackgroundStyle()}
      >
        {/* 섬은 island 단계에서만 표시 */}
        {currentStage === 'island' && (
          <div 
            className={`rising-island ${islandVisible ? 'visible' : ''}`}
            style={getIslandStyle()}
          ></div>
        )}
        
        {/* 텍스트는 모든 단계에서 표시 */}
        <div className="story-content">
          {renderStoryText()}
        </div>
        
        {/* 물결 효과는 island 단계에서만 */}
        {currentStage === 'island' && (
          <div className="water-waves">
            <div className="wave wave-1"></div>
            <div className="wave wave-2"></div>
            <div className="wave wave-3"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryScreen;