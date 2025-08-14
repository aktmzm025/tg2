import React, { useState, useEffect } from 'react';
import ImageManager from '../utils/imageManager';
import './SituationScreen.css';

const SituationScreen = ({ 
  type, // 'loading', 'victory', 'defeat'
  characterType, // 'wizard', 'rogue', 'knight' (패배 시 사용)
  message,
  onContinue,
  onRetry,
  onBackToMenu,
  autoClose = false,
  autoCloseDelay = 3000
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 상황별 이미지 프리로드
    ImageManager.preloadSituationImages().catch(console.error);
  }, []);

  // 로딩 화면 진행률 시뮬레이션
  useEffect(() => {
    if (type === 'loading') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            if (autoClose && onContinue) {
              setTimeout(onContinue, 500);
            }
            return 100;
          }
          return prev + Math.random() * 10;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [type, autoClose, onContinue]);

  // 자동 닫기 (승리/패배 화면)
  useEffect(() => {
    if (autoClose && (type === 'victory' || type === 'defeat')) {
      const timer = setTimeout(() => {
        if (onContinue) {
          onContinue();
        }
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [autoClose, autoCloseDelay, type, onContinue]);

  // 배경 이미지 스타일 가져오기
  const getBackgroundStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getMainBackground()})`
    };
  };

  // 상황별 이미지 가져오기
  const getSituationImageStyle = () => {
    let imageSrc = '';
    
    switch (type) {
      case 'loading':
        imageSrc = ImageManager.getLoadingImage();
        break;
      case 'victory':
        imageSrc = ImageManager.getVictoryImage();
        break;
      case 'defeat':
        imageSrc = ImageManager.getDefeatImage(characterType);
        break;
      default:
        imageSrc = ImageManager.getLoadingImage();
    }

    return {
      backgroundImage: `url(${imageSrc})`
    };
  };

  // 상황별 제목 가져오기
  const getTitle = () => {
    switch (type) {
      case 'loading':
        return '로딩 중...';
      case 'victory':
        return '승리!';
      case 'defeat':
        return '패배...';
      default:
        return '로딩 중...';
    }
  };

  // 상황별 기본 메시지 가져오기
  const getDefaultMessage = () => {
    switch (type) {
      case 'loading':
        return '게임을 불러오고 있습니다...';
      case 'victory':
        return '축하합니다! 전투에서 승리하셨습니다!';
      case 'defeat':
        return '아쉽습니다. 다시 도전해보세요!';
      default:
        return '처리 중입니다...';
    }
  };

  // 상황별 버튼 렌더링
  const renderButtons = () => {
    if (type === 'loading') {
      return null; // 로딩 중에는 버튼 없음
    }

    return (
      <div className="situation-actions">
        {type === 'victory' && onContinue && (
          <button className="situation-button continue-button" onClick={onContinue}>
            계속하기
          </button>
        )}
        
        {type === 'defeat' && onRetry && (
          <button className="situation-button retry-button" onClick={onRetry}>
            재시도
          </button>
        )}
        
        {onBackToMenu && (
          <button className="situation-button menu-button" onClick={onBackToMenu}>
            메뉴로
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="situation-screen">
      <div 
        className="situation-background"
        style={getBackgroundStyle()}
      >
        <div className="situation-container">
          <div 
            className={`situation-image ${type}`}
            style={getSituationImageStyle()}
          ></div>
          
          <h1 className={`situation-title ${type}`}>
            {getTitle()}
          </h1>
          
          <p className={`situation-message ${type}`}>
            {message || getDefaultMessage()}
          </p>
          
          {type === 'loading' && (
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
          )}
          
          {renderButtons()}
        </div>
      </div>
    </div>
  );
};

export default SituationScreen;