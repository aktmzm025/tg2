import React, { useState, useEffect, useMemo } from 'react';
import ImageManager from '../utils/imageManager';
import './RewardScreen.css';

const RewardScreen = ({ onRewardSelected, onSkipRewards }) => {
  const [selectedReward, setSelectedReward] = useState(null);

  useEffect(() => {
    // 배경 이미지 프리로드
    ImageManager.preloadMainImages().catch(console.error);
  }, []);

  // 보상 풀 정의
  const rewardPools = useMemo(() => ({
    skills: [
      {
        id: 'skill_1',
        type: 'skill',
        name: '지옥의 일격',
        rarity: 'epic',
        icon: '🔥',
        description: '적들을 여러 턴에 걸쳐 태우는 파괴적인 화염 공격을 방출합니다.',
        effect: '120-180 화염 피해 + 화상 효과',
        effectType: 'damage',
        cost: 35,
        element: 'fire'
      },
      {
        id: 'skill_2',
        type: 'skill',
        name: '신성한 치유',
        rarity: 'rare',
        icon: '✨',
        description: '신성한 에너지를 집중하여 체력을 회복하고 디버프를 제거합니다.',
        effect: '80-120 HP 회복 + 모든 디버프 제거',
        effectType: 'heal',
        cost: 40,
        element: 'holy'
      },
      {
        id: 'skill_3',
        type: 'skill',
        name: '번개 폭풍',
        rarity: 'legendary',
        icon: '⚡',
        description: '모든 적들을 번개로 강타하는 강력한 폭풍을 소환합니다.',
        effect: '모든 적에게 100-150 번개 피해',
        effectType: 'damage',
        cost: 50,
        element: 'lightning'
      },
      {
        id: 'skill_4',
        type: 'skill',
        name: '그림자 베일',
        rarity: 'epic',
        icon: '🌙',
        description: '그림자와 하나가 되어 은신과 치명타 확률을 얻습니다.',
        effect: '+50% 치명타 확률 + 3턴간 은신',
        effectType: 'buff',
        cost: 30,
        element: 'shadow'
      },
      {
        id: 'skill_5',
        type: 'skill',
        name: '서리 방패',
        rarity: 'rare',
        icon: '🧊',
        description: '피해를 반사하는 얼음의 보호막을 생성합니다.',
        effect: '+75% 방어력 + 25% 피해 반사',
        effectType: 'buff',
        cost: 25,
        element: 'ice'
      }
    ],
    items: [
      {
        id: 'item_1',
        type: 'item',
        name: '생명력 비약',
        rarity: 'epic',
        icon: '🧪',
        description: '생명력을 영구적으로 증가시키는 신비로운 물약입니다.',
        effect: '최대 HP +50 (영구)',
        effectType: 'special',
        quantity: 1
      },
      {
        id: 'item_2',
        type: 'item',
        name: '마법 수정',
        rarity: 'rare',
        icon: '💎',
        description: '능력을 강화하는 데 사용할 수 있는 결정화된 마법 에너지입니다.',
        effect: '최대 에너지 +25 (영구)',
        effectType: 'special',
        quantity: 3
      },
      {
        id: 'item_3',
        type: 'item',
        name: '불사조의 깃털',
        rarity: 'legendary',
        icon: '🪶',
        description: '부활을 가능하게 하는 전설의 불사조의 깃털입니다.',
        effect: '패배 시 1회 자동 부활',
        effectType: 'special',
        quantity: 1
      },
      {
        id: 'item_4',
        type: 'item',
        name: '행운의 동전',
        rarity: 'uncommon',
        icon: '🪙',
        description: '전투에서 행운을 가져다주는 고대의 동전입니다.',
        effect: '행운 +15 (영구)',
        effectType: 'special',
        quantity: 1
      },
      {
        id: 'item_5',
        type: 'item',
        name: '힘의 물약',
        rarity: 'rare',
        icon: '💪',
        description: '신체 능력을 향상시키는 강력한 조제약입니다.',
        effect: '공격력 +20 (영구)',
        effectType: 'special',
        quantity: 1
      }
    ],
    artifacts: [
      {
        id: 'artifact_1',
        type: 'artifact',
        name: '고대 왕의 왕관',
        rarity: 'legendary',
        icon: '👑',
        description: '고대 통치자들이 착용했던 왕관으로, 왕의 권위와 힘을 발산합니다.',
        effect: '공격력 +30 + 10% 확률로 적 위협',
        effectType: 'special',
        slot: 'head'
      },
      {
        id: 'artifact_2',
        type: 'artifact',
        name: '영원한 화염의 반지',
        rarity: 'epic',
        icon: '💍',
        description: '화산의 심장에서 만들어진 반지로 내부의 불꽃이 영원히 타오릅니다.',
        effect: '화염 피해 +25% + 화상 면역',
        effectType: 'special',
        slot: 'ring'
      },
      {
        id: 'artifact_3',
        type: 'artifact',
        name: '공허의 망토',
        rarity: 'epic',
        icon: '🧥',
        description: '주변의 빛과 소리를 흡수하는 것처럼 보이는 신비로운 망토입니다.',
        effect: '방어력 +40 + 15% 회피 확률',
        effectType: 'special',
        slot: 'cloak'
      },
      {
        id: 'artifact_4',
        type: 'artifact',
        name: '시간의 부적',
        rarity: 'legendary',
        icon: '🔮',
        description: '시간의 흐름 자체를 조작하는 부적입니다.',
        effect: '25% 확률로 추가 턴 획득',
        effectType: 'special',
        slot: 'amulet'
      },
      {
        id: 'artifact_5',
        type: 'artifact',
        name: '질풍의 장화',
        rarity: 'rare',
        icon: '👢',
        description: '놀라운 속도와 민첩성을 부여하는 마법 부츠입니다.',
        effect: '속도 +30 + 항상 선공',
        effectType: 'special',
        slot: 'boots'
      }
    ]
  }), []);

  // 랜덤 보상 생성
  const generateRewards = () => {
    const rewards = [];
    const categories = ['skills', 'items', 'artifacts'];
    
    // 각 카테고리에서 하나씩 선택
    categories.forEach(category => {
      const pool = rewardPools[category];
      const randomReward = pool[Math.floor(Math.random() * pool.length)];
      rewards.push(randomReward);
    });
    
    return rewards;
  };

  const [availableRewards] = useState(() => generateRewards());

  // 배경 이미지 스타일 가져오기
  const getBackgroundStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getMainBackground()})`
    };
  };

  // 레어도에 따른 등급 표시
  const getRarityDisplay = (rarity) => {
    const rarityMap = {
      common: 'C',
      uncommon: 'U',
      rare: 'R',
      epic: 'E',
      legendary: 'L'
    };
    return rarityMap[rarity] || 'C';
  };

  // 보상 선택 핸들러
  const handleRewardSelect = (reward) => {
    setSelectedReward(reward);
    // 선택 애니메이션 후 콜백 호출
    setTimeout(() => {
      onRewardSelected(reward);
    }, 500);
  };

  // 보상 카드 렌더링
  const renderRewardCard = (reward) => {
    const isSelected = selectedReward?.id === reward.id;
    const isFaded = selectedReward && !isSelected;
    
    return (
      <div 
        key={reward.id}
        className={`reward-card ${reward.type}-card ${isSelected ? 'selected' : ''} ${isFaded ? 'faded' : ''}`}
        onClick={() => !selectedReward && handleRewardSelect(reward)}
        style={{
          animationDelay: `${availableRewards.indexOf(reward) * 0.2}s`,
          pointerEvents: selectedReward ? 'none' : 'auto'
        }}
      >
        <div className="reward-icon-container">
          <div className="reward-icon">{reward.icon}</div>
          <div className={`rarity-badge rarity-${reward.rarity}`}>
            {getRarityDisplay(reward.rarity)}
          </div>
        </div>
        
        <div className="reward-info">
          <div className="reward-name">{reward.name}</div>
          <div className="reward-type">{reward.type}</div>
          <div className="reward-description">{reward.description}</div>
          
          <div className={`reward-effect effect-${reward.effectType}`}>
            {reward.effect}
          </div>
          
          {/* 추가 정보 표시 */}
          {reward.cost && (
            <div style={{ color: '#60a5fa', fontSize: '0.9rem', marginBottom: '10px' }}>
              에너지 비용: {reward.cost}
            </div>
          )}
          {reward.quantity && (
            <div style={{ color: '#34d399', fontSize: '0.9rem', marginBottom: '10px' }}>
              수량: {reward.quantity}
            </div>
          )}
          {reward.slot && (
            <div style={{ color: '#a78bfa', fontSize: '0.9rem', marginBottom: '10px' }}>
              장비 슬롯: {reward.slot}
            </div>
          )}
          
          <button 
            className="select-reward-button"
            disabled={selectedReward !== null}
          >
            {isSelected ? '✨ 선택됨! ✨' : '이 보상 선택하기'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="jrpg-reward-screen">
      <div 
        className="jrpg-reward-background"
        style={getBackgroundStyle()}
      >
        {/* 헤더 */}
        <div className="reward-header">
          <h1 className="reward-title">승리 보상</h1>
          <p className="reward-subtitle">현명하게 보상을 선택하세요, 용감한 모험가여</p>
        </div>

        {/* 보상 선택 영역 */}
        <div className="reward-selection-container">
          <div className="reward-instructions">
            ✨ 여정을 강화할 하나의 보상을 선택하세요 ✨
          </div>
          
          <div className="reward-cards-grid">
            {availableRewards.map(reward => renderRewardCard(reward))}
          </div>
        </div>

        {/* 하단 액션 버튼 */}
        <div className="reward-bottom-actions">
          <button 
            className="skip-rewards-button"
            onClick={onSkipRewards}
            disabled={selectedReward !== null}
          >
            보상 건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
};

export default RewardScreen;