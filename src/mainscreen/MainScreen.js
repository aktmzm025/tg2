import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ImageManager from '../utils/imageManager';
import './MainScreen.css';

const MainScreen = ({ onStartBattle, onBackToMenu, onCharacterSelected }) => {
  const [selectedCharacter, setSelectedCharacter] = useState(0);
  const [activeTab, setActiveTab] = useState('stats');

  const characters = useMemo(() => [
    {
      id: 0,
      name: "붉은 전사",
      title: "검술의 달인",
      level: 15,
      class: "전사",
      hp: 680,
      maxHp: 720,
      luck: 12,
      attack: 135,
      exp: 2840,
      expToNext: 3200,
      element: "fire",
      description: "북방 산맥 출신의 맹렬한 전사로, 검술과 물리 전투의 달인입니다.",
      imageKey: "warrior"
    },
    {
      id: 1,
      name: "신비한 현자",
      title: "마법학자",
      level: 14,
      class: "마법사",
      hp: 420,
      maxHp: 480,
      luck: 18,
      attack: 65,
      exp: 2150,
      expToNext: 2800,
      element: "arcane",
      description: "원소 조작과 비전 마법의 금지된 기술을 마스터한 고대 학자입니다.",
      imageKey: "mage"
    },
    {
      id: 2,
      name: "그림자 암살자",
      title: "무음의 칼날",
      level: 16,
      class: "도적",
      hp: 520,
      maxHp: 580,
      luck: 20,
      attack: 115,
      exp: 3420,
      expToNext: 4000,
      element: "shadow",
      description: "그림자에서 습격하는 신비한 암살자로, 은신과 치명타 공격의 달인입니다.",
      imageKey: "rogue"
    }
  ], []);

  const shopItems = [
    { id: 1, name: "체력 물약", price: 50, type: "소모품", quantity: 10, rarity: "common", icon: "🧪", description: "HP 100 회복" },
    { id: 2, name: "마나 비약", price: 75, type: "소모품", quantity: 5, rarity: "uncommon", icon: "💙", description: "MP 50 회복" },
    { id: 3, name: "철 검", price: 200, type: "무기", quantity: 1, rarity: "common", icon: "⚔️", description: "공격력 +15" },
    { id: 4, name: "강철 갑옷", price: 350, type: "방어구", quantity: 1, rarity: "uncommon", icon: "🛡️", description: "방어력 +25" },
    { id: 5, name: "행운의 부적", price: 500, type: "장신구", quantity: 1, rarity: "rare", icon: "🍀", description: "행운 +10" },
    { id: 6, name: "용의 비늘", price: 1000, type: "재료", quantity: 1, rarity: "epic", icon: "🐉", description: "희귀 제작 재료" }
  ];

  const artifacts = [
    { id: 1, name: "힘의 반지", type: "반지", equipped: true, effect: "공격력 +20", rarity: "epic", icon: "💍", description: "전투 능력을 증폭시키는 고대 반지" },
    { id: 2, name: "행운의 목걸이", type: "목걸이", equipped: false, effect: "행운 +15", rarity: "rare", icon: "🔮", description: "행운을 가져다주는 신비한 목걸이" },
    { id: 3, name: "그림자 망토", type: "망토", equipped: false, effect: "HP +30", rarity: "epic", icon: "🧥", description: "보호 마법이 깃든 어둠의 망토" },
    { id: 4, name: "지혜의 왕관", type: "왕관", equipped: false, effect: "공격력 +25", rarity: "legendary", icon: "👑", description: "고대 왕들의 축복을 받은 왕실 왕관" }
  ];

  const availableSkills = [
    { id: 1, name: "화염구", learned: true, element: "fire", cost: 25, icon: "🔥", description: "기본 화염 마법", damage: "50-80" },
    { id: 2, name: "치유", learned: true, element: "holy", cost: 30, icon: "✨", description: "HP 회복", heal: "40-60" },
    { id: 3, name: "번개 화살", learned: false, element: "lightning", cost: 40, icon: "⚡", description: "강력한 전기 공격", damage: "80-120" },
    { id: 4, name: "그림자 일격", learned: false, element: "shadow", cost: 35, icon: "🗡️", description: "치명적인 은신 공격", damage: "60-100" },
    { id: 5, name: "얼음 방패", learned: false, element: "ice", cost: 45, icon: "🧊", description: "보호 장벽", effect: "방어력 +50%" }
  ];

  const currentChar = characters[selectedCharacter];

  // 배경 이미지 스타일 가져오기
  const getBackgroundStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getMainBackground()})`
    };
  };

  // 캐릭터 이미지 가져오기
  const getCharacterImageStyle = (character) => {
    const imageUrl = ImageManager.getCharacterImage(character.imageKey);
    return imageUrl ? {
      backgroundImage: `url(${imageUrl})`,
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    } : {};
  };

  // useCallback으로 함수를 메모이제이션
  const handleCharacterSelected = useCallback((character) => {
    if (onCharacterSelected) {
      onCharacterSelected(character);
    }
  }, [onCharacterSelected]);

  // 이미지 프리로드 (의존성 없음)
  useEffect(() => {
    ImageManager.preloadMainImages().catch(console.error);
  }, []);

  // 초기 캐릭터 선택 및 캐릭터 변경 시 상위 컴포넌트에 알림
  useEffect(() => {
    if (characters.length > 0) {
      handleCharacterSelected(characters[selectedCharacter]);
    }
  }, [selectedCharacter, handleCharacterSelected, characters]);

  const handleCharacterSelect = (index) => {
    setSelectedCharacter(index);
    // 캐릭터 선택이 변경되면 즉시 상위 컴포넌트에 알림
    handleCharacterSelected(characters[index]);
  };

  const renderStatsTab = () => (
    <div className="tab-content">
      <div className="simplified-stats">
        <h3 className="stat-section-title">⚔️ 캐릭터 능력치</h3>
        <div className="stat-bars">
          <div className="stat-bar-item">
            <span className="stat-label">❤️ 체력</span>
            <div className="stat-bar">
              <div className="stat-fill hp-fill" style={{ width: `${(currentChar.hp / currentChar.maxHp) * 100}%` }}></div>
            </div>
            <span className="stat-value">{currentChar.hp}/{currentChar.maxHp}</span>
          </div>
          <div className="stat-bar-item">
            <span className="stat-label">🍀 행운</span>
            <div className="stat-bar">
              <div className="stat-fill luck-fill" style={{ width: `${(currentChar.luck / 25) * 100}%` }}></div>
            </div>
            <span className="stat-value">{currentChar.luck}</span>
          </div>
          <div className="stat-bar-item">
            <span className="stat-label">⚔️ 공격력</span>
            <div className="stat-bar">
              <div className="stat-fill atk-fill" style={{ width: `${(currentChar.attack / 150) * 100}%` }}></div>
            </div>
            <span className="stat-value">{currentChar.attack}</span>
          </div>
        </div>
      </div>
      
      <div className="exp-section">
        <h3 className="stat-section-title">⭐ 경험치</h3>
        <div className="exp-bar">
          <div 
            className="exp-fill" 
            style={{ width: `${(currentChar.exp / currentChar.expToNext) * 100}%` }}
          ></div>
        </div>
        <div className="exp-text">
          레벨 {currentChar.level + 1}까지 {currentChar.exp} / {currentChar.expToNext} EXP
        </div>
      </div>
    </div>
  );

  const renderShopTab = () => (
    <div className="tab-content">
      <div className="shop-header">
        <h3 className="stat-section-title">🛒 상인의 상점</h3>
        <div className="player-gold">💰 골드: 2,450</div>
      </div>
      <div className="shop-grid">
        {shopItems.map(item => (
          <div key={item.id} className={`shop-item rarity-${item.rarity}`}>
            <div className="item-icon-container">
              <div className="item-icon">{item.icon}</div>
              {item.quantity > 1 && <div className="item-quantity">×{item.quantity}</div>}
            </div>
            <div className="item-details">
              <div className="item-name">{item.name}</div>
              <div className="item-type">{item.type}</div>
              <div className="item-description">{item.description}</div>
              <div className="item-price">💰 {item.price}G</div>
            </div>
            <button className="buy-button">구매</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderArtifactsTab = () => (
    <div className="tab-content">
      <h3 className="stat-section-title">🏺 신성한 아티팩트</h3>
      <div className="artifacts-grid">
        {artifacts.map(artifact => (
          <div key={artifact.id} className={`artifact-item rarity-${artifact.rarity} ${artifact.equipped ? 'equipped' : ''}`}>
            <div className="artifact-icon-container">
              <div className="artifact-icon">{artifact.icon}</div>
              {artifact.equipped && <div className="equipped-badge">✓</div>}
            </div>
            <div className="artifact-details">
              <div className="artifact-name">{artifact.name}</div>
              <div className="artifact-type">{artifact.type}</div>
              <div className="artifact-effect">{artifact.effect}</div>
              <div className="artifact-description">{artifact.description}</div>
            </div>
            <button className={`equip-button ${artifact.equipped ? 'equipped' : ''}`}>
              {artifact.equipped ? '장착됨' : '장착'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSkillsTab = () => (
    <div className="tab-content">
      <h3 className="stat-section-title">✨ 스킬 선택</h3>
      <div className="skills-grid">
        {availableSkills.map(skill => (
          <div key={skill.id} className={`skill-item element-${skill.element} ${skill.learned ? 'learned' : 'locked'}`}>
            <div className="skill-icon-container">
              <div className="skill-icon">{skill.icon}</div>
              {skill.learned && <div className="learned-badge">✓</div>}
            </div>
            <div className="skill-details">
              <div className="skill-name">{skill.name}</div>
              <div className="skill-cost">MP: {skill.cost}</div>
              <div className="skill-description">{skill.description}</div>
              {skill.damage && <div className="skill-damage">피해: {skill.damage}</div>}
              {skill.heal && <div className="skill-heal">치유: {skill.heal}</div>}
              {skill.effect && <div className="skill-effect">{skill.effect}</div>}
            </div>
            <button className={`learn-button ${skill.learned ? 'learned' : ''}`}>
              {skill.learned ? '습득됨' : '배우기'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="jrpg-main-screen">
      <div 
        className="jrpg-background"
        style={getBackgroundStyle()}
      >
        <button className="jrpg-back-button" onClick={onBackToMenu}>
          ← 메인 메뉴로 돌아가기
        </button>

        <div className="jrpg-main-container">
          {/* Character Selection Panel */}
          <div className="jrpg-character-panel">
            <h2 className="panel-title">🏰 영웅을 선택하세요</h2>
            <div className="character-selection-grid">
              {characters.map((char, index) => (
                <div 
                  key={char.id}
                  className={`jrpg-character-card ${selectedCharacter === index ? 'selected' : ''}`}
                  onClick={() => handleCharacterSelect(index)}
                >
                  <div 
                    className="character-portrait"
                    style={getCharacterImageStyle(char)}
                  ></div>
                  <div className="character-info">
                    <div className="character-name">{char.name}</div>
                    <div className="character-title">{char.title}</div>
                    <div className="character-level">Level {char.level}</div>
                    <div className={`character-element element-${char.element}`}>
                      {char.element === 'fire' ? '화염' : 
                       char.element === 'arcane' ? '비전' : 
                       char.element === 'shadow' ? '그림자' : char.element.toUpperCase()}
                    </div>
                  </div>
                  <div className="character-health-bar">
                    <div 
                      className="health-fill" 
                      style={{ width: `${(char.hp / char.maxHp) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Character Details Panel */}
          <div className="jrpg-details-panel">
            <div className="character-showcase">
              <div 
                className="showcase-portrait"
                style={getCharacterImageStyle(currentChar)}
              ></div>
              <div className="showcase-info">
                <h1 className="showcase-name">{currentChar.name}</h1>
                <h2 className="showcase-title">{currentChar.title}</h2>
                <p className="showcase-description">{currentChar.description}</p>
                
                <div className="vital-stats">
                  <div className="vital-bar hp-bar">
                    <span className="vital-label">❤️ HP</span>
                    <div className="vital-progress">
                      <div 
                        className="vital-fill hp-fill" 
                        style={{ width: `${(currentChar.hp / currentChar.maxHp) * 100}%` }}
                      ></div>
                    </div>
                    <span className="vital-numbers">{currentChar.hp}/{currentChar.maxHp}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* JRPG Style Tabs */}
            <div className="jrpg-tabs-section">
              <div className="jrpg-tab-buttons">
                <button 
                  className={`jrpg-tab-button ${activeTab === 'stats' ? 'active' : ''}`}
                  onClick={() => setActiveTab('stats')}
                >
                  📊 능력치
                </button>
                <button 
                  className={`jrpg-tab-button ${activeTab === 'shop' ? 'active' : ''}`}
                  onClick={() => setActiveTab('shop')}
                >
                  🛒 상점
                </button>
                <button 
                  className={`jrpg-tab-button ${activeTab === 'artifacts' ? 'active' : ''}`}
                  onClick={() => setActiveTab('artifacts')}
                >
                  🏺 아티팩트
                </button>
                <button 
                  className={`jrpg-tab-button ${activeTab === 'skills' ? 'active' : ''}`}
                  onClick={() => setActiveTab('skills')}
                >
                  ✨ 스킬
                </button>
              </div>

              <div className="jrpg-tab-content">
                {activeTab === 'stats' && renderStatsTab()}
                {activeTab === 'shop' && renderShopTab()}
                {activeTab === 'artifacts' && renderArtifactsTab()}
                {activeTab === 'skills' && renderSkillsTab()}
              </div>
            </div>
          </div>

          {/* Battle Button */}
          <div className="jrpg-battle-section">
            <button className="jrpg-battle-button" onClick={onStartBattle}>
              <div className="battle-button-content">
                <span className="battle-icon">⚔️</span>
                <span className="battle-text">모험 시작</span>
                <span className="battle-subtext">신비한 영역으로 진입</span>
              </div>
              <div className="battle-button-glow"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainScreen;