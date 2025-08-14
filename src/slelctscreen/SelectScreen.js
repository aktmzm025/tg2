import React, { useEffect } from 'react';
import ImageManager from '../utils/imageManager';
import './SelectScreen.css';

const SelectScreen = ({ onScreenSelect, onBackToMenu }) => {

  useEffect(() => {
    // 배경 이미지 프리로드
    ImageManager.preloadMainImages().catch(console.error);
  }, []);

  // 배경 이미지 스타일 가져오기
  const getBackgroundStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getMainBackground()})`
    };
  };

  const screens = [
    {
      id: 'start',
      name: '시작 화면',
      icon: '🚀',
      description: '게임 로고와 시작 버튼이 있는 메인 진입 화면입니다. 떠다니는 섬과 원소 오브가 특징입니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'start-card'
    },
    {
      id: 'story',
      name: '스토리 화면',
      icon: '📖',
      description: '고대 예언과 떠오르는 섬의 물 효과를 보여주는 3단계 스토리 시퀀스입니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'story-card'
    },
    {
      id: 'main',
      name: '메인 화면',
      icon: '🏰',
      description: 'JRPG 스타일 탭을 통한 캐릭터 선택 및 관리 화면입니다. 스탯, 상점, 아티팩트, 스킬을 관리할 수 있습니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'main-card'
    },
    {
      id: 'battle',
      name: '배틀 화면',
      icon: '⚔️',
      description: '4가지 원소 카드, 스킬 효과, 실시간 전투가 포함된 카드 기반 배틀 시스템입니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'battle-card'
    },
    {
      id: 'reward',
      name: '보상 화면',
      icon: '🎁',
      description: 'JRPG 스타일 디자인으로 스킬, 아이템, 아티팩트를 선택할 수 있는 전투 후 보상 선택 화면입니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'reward-card'
    },
    {
      id: 'situation',
      name: '상황 화면',
      icon: '🎭',
      description: '로딩, 승리, 패배 등 게임 상황을 표시하는 화면입니다. 픽셀 아트와 애니메이션 효과가 특징입니다.',
      status: '사용 가능',
      statusType: 'available',
      cardClass: 'situation-card'
    }
  ];

  const handleCardClick = (screenId) => {
    if (onScreenSelect) {
      onScreenSelect(screenId);
    }
  };

  return (
    <div className="select-screen">
      <div 
        className="select-background"
        style={getBackgroundStyle()}
      >
        <button className="select-back-button" onClick={onBackToMenu}>
          ← 메뉴로 돌아가기
        </button>

        {/* 헤더 */}
        <div className="select-header">
          <h1 className="select-title">화면 선택</h1>
          <p className="select-subtitle">탐험하고 싶은 화면을 선택하세요</p>
        </div>

        {/* 메인 컨테이너 */}
        <div className="select-main-container">
          <div className="select-cards-grid">
            {screens.map((screen, index) => (
              <div 
                key={screen.id}
                className={`select-card ${screen.cardClass}`}
                onClick={() => handleCardClick(screen.id)}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="card-icon-container">
                  <div className="card-icon">{screen.icon}</div>
                </div>
                
                <div className="card-info">
                  <div className="card-name">{screen.name}</div>
                  <div className="card-description">{screen.description}</div>
                  <div className={`card-status status-${screen.statusType}`}>
                    {screen.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectScreen;