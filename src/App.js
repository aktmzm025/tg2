import React, { useState } from 'react';
import StartScreen from './openscreen/StartScreen';
import StoryScreen from './storyscreen/StoryScreen';
import MainScreen from './mainscreen/MainScreen';
import CardBattleGame from './battlescreen/CardBattleGame';
import RewardScreen from './rewardscreen/RewardScreen';
import SelectScreen from './slelctscreen/SelectScreen';
import SituationScreen from './situationscreen/SituationScreen';
import ConnectionTest from './components/ConnectionTest'; // 연결 테스트 컴포넌트 추가

function App() {
  const [currentScreen, setCurrentScreen] = useState('select'); // 시작을 select로 변경
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [situationType, setSituationType] = useState('loading'); // 상황 타입 상태 추가
  const [showConnectionTest, setShowConnectionTest] = useState(true); // 연결 테스트 표시 여부
  const [playerInventory, setPlayerInventory] = useState({
    skills: [],
    items: [],
    artifacts: [],
    stats: {
      maxHp: 0,
      maxEnergy: 0,
      attack: 0,
      luck: 0
    }
  });

  const handleCharacterSelected = (characterData) => {
    // 캐릭터 데이터에 백엔드 연동을 위한 playerID 추가
    const enhancedCharacterData = {
      ...characterData,
      playerID: 'PLAYER_' + characterData.id // 간단한 플레이어 ID 생성
    };
    setSelectedCharacter(enhancedCharacterData);
  };

  const handleStartBattle = () => {
    setCurrentScreen('battle');
  };

  const handleBattleWin = () => {
    // 배틀 승리 시 보상 화면으로 이동
    setCurrentScreen('reward');
  };

  const handleBattleLose = () => {
    // 배틀 패배 시 메인 화면으로 이동
    setCurrentScreen('main');
  };

  const handleRewardSelected = (reward) => {
    // 선택된 보상을 인벤토리에 추가
    setPlayerInventory(prevInventory => {
      const newInventory = { ...prevInventory };
      
      if (reward.type === 'skill') {
        newInventory.skills = [...newInventory.skills, reward];
      } else if (reward.type === 'item') {
        // 아이템이 영구 스탯 증가인 경우 즉시 적용
        if (reward.effect.includes('permanently')) {
          if (reward.effect.includes('Max HP')) {
            const hpIncrease = parseInt(reward.effect.match(/\+(\d+)/)[1]);
            newInventory.stats.maxHp += hpIncrease;
            // 캐릭터 스탯도 업데이트
            if (selectedCharacter) {
              setSelectedCharacter(prev => ({
                ...prev,
                maxHp: prev.maxHp + hpIncrease,
                hp: prev.hp + hpIncrease // 현재 HP도 증가
              }));
            }
          } else if (reward.effect.includes('Max Energy')) {
            const energyIncrease = parseInt(reward.effect.match(/\+(\d+)/)[1]);
            newInventory.stats.maxEnergy += energyIncrease;
          } else if (reward.effect.includes('Attack')) {
            const attackIncrease = parseInt(reward.effect.match(/\+(\d+)/)[1]);
            newInventory.stats.attack += attackIncrease;
            if (selectedCharacter) {
              setSelectedCharacter(prev => ({
                ...prev,
                attack: prev.attack + attackIncrease
              }));
            }
          } else if (reward.effect.includes('Luck')) {
            const luckIncrease = parseInt(reward.effect.match(/\+(\d+)/)[1]);
            newInventory.stats.luck += luckIncrease;
            if (selectedCharacter) {
              setSelectedCharacter(prev => ({
                ...prev,
                luck: prev.luck + luckIncrease
              }));
            }
          }
        } else {
          newInventory.items = [...newInventory.items, reward];
        }
      } else if (reward.type === 'artifact') {
        newInventory.artifacts = [...newInventory.artifacts, reward];
      }
      
      return newInventory;
    });

    // 보상 선택 후 메인 화면으로 돌아가기
    setTimeout(() => {
      setCurrentScreen('main');
    }, 1500);
  };

  const handleSkipRewards = () => {
    // 보상 건너뛰기
    setCurrentScreen('main');
  };

  // SelectScreen에서 특정 화면으로 이동
  const handleScreenSelect = (screenId) => {
    if (screenId === 'situation') {
      // 상황 화면 선택 시 추가 선택 화면 표시
      setCurrentScreen('situation-select');
    } else {
      setCurrentScreen(screenId);
    }
  };

  // 상황 타입 선택 핸들러
  const handleSituationSelect = (type, characterType = null) => {
    setSituationType(type);
    if (characterType) {
      // 패배 상황의 경우 캐릭터 타입도 설정
      setSelectedCharacter(prev => ({
        ...prev,
        imageKey: characterType
      }));
    }
    setCurrentScreen('situation');
  };

  const renderCurrentScreen = () => {
    switch(currentScreen) {
      case 'select':
        return (
          <SelectScreen 
            onScreenSelect={handleScreenSelect}
            onBackToMenu={() => setCurrentScreen('select')}
          />
        );
      case 'situation-select':
        return (
          <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #2c1810 0%, #1a0f08 100%)',
            color: 'white',
            fontFamily: 'Georgia, serif'
          }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '40px', color: '#fbbf24' }}>
              상황 화면 선택
            </h1>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '30px',
              maxWidth: '1200px'
            }}>
              {/* 로딩 상황 */}
              <button
                onClick={() => handleSituationSelect('loading')}
                style={{
                  padding: '30px',
                  background: 'linear-gradient(145deg, #4a9eff, #2563eb)',
                  border: '3px solid #ffffff',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  minHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ fontSize: '3rem' }}>⏳</div>
                <div>로딩 상황</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                  게임 로딩 화면
                </div>
              </button>

              {/* 승리 상황 */}
              <button
                onClick={() => handleSituationSelect('victory')}
                style={{
                  padding: '30px',
                  background: 'linear-gradient(145deg, #10b981, #059669)',
                  border: '3px solid #ffffff',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  minHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ fontSize: '3rem' }}>🏆</div>
                <div>승리 상황</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                  전투 승리 화면
                </div>
              </button>

              {/* 전사 패배 */}
              <button
                onClick={() => handleSituationSelect('defeat', 'warrior')}
                style={{
                  padding: '30px',
                  background: 'linear-gradient(145deg, #ef4444, #dc2626)',
                  border: '3px solid #ffffff',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  minHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ fontSize: '3rem' }}>⚔️</div>
                <div>전사 패배</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                  전사 캐릭터 패배
                </div>
              </button>

              {/* 마법사 패배 */}
              <button
                onClick={() => handleSituationSelect('defeat', 'mage')}
                style={{
                  padding: '30px',
                  background: 'linear-gradient(145deg, #8b5cf6, #7c3aed)',
                  border: '3px solid #ffffff',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  minHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ fontSize: '3rem' }}>🔮</div>
                <div>마법사 패배</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                  마법사 캐릭터 패배
                </div>
              </button>

              {/* 도적 패배 */}
              <button
                onClick={() => handleSituationSelect('defeat', 'rogue')}
                style={{
                  padding: '30px',
                  background: 'linear-gradient(145deg, #374151, #1f2937)',
                  border: '3px solid #ffffff',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  minHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '15px'
                }}
              >
                <div style={{ fontSize: '3rem' }}>🗡️</div>
                <div>도적 패배</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                  도적 캐릭터 패배
                </div>
              </button>
            </div>
            
            <button
              onClick={() => setCurrentScreen('select')}
              style={{
                marginTop: '40px',
                padding: '15px 30px',
                background: 'linear-gradient(145deg, #4a5568, #2d3748)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '1.1rem',
                cursor: 'pointer'
              }}
            >
              ← 뒤로가기
            </button>
          </div>
        );
      case 'start':
        return <StartScreen onStartGame={() => setCurrentScreen('story')} />;
      case 'story':
        return <StoryScreen onContinue={() => setCurrentScreen('main')} />;
      case 'main':
        return (
          <MainScreen 
            onStartBattle={handleStartBattle}
            onBackToMenu={() => setCurrentScreen('select')}
            onCharacterSelected={handleCharacterSelected}
            playerInventory={playerInventory}
            selectedCharacter={selectedCharacter}
          />
        );
      case 'battle':
        return (
          <CardBattleGame 
            selectedCharacter={selectedCharacter}
            onBackToMain={() => setCurrentScreen('main')}
            onBattleWin={handleBattleWin}
            onBattleLose={handleBattleLose}
            playerInventory={playerInventory}
          />
        );
      case 'reward':
        return (
          <RewardScreen 
            onRewardSelected={handleRewardSelected}
            onSkipRewards={handleSkipRewards}
          />
        );
      case 'situation':
        return (
          <SituationScreen 
            type={situationType}
            characterType={selectedCharacter?.imageKey}
            message={
              situationType === 'loading' ? '게임을 로딩하고 있습니다...' :
              situationType === 'victory' ? '축하합니다! 승리하셨습니다!' :
              situationType === 'defeat' ? `${selectedCharacter?.imageKey === 'warrior' ? '전사' : selectedCharacter?.imageKey === 'mage' ? '마법사' : '도적'}가 패배했습니다...` :
              '처리 중입니다...'
            }
            onContinue={() => setCurrentScreen('select')}
            onRetry={() => setCurrentScreen('battle')}
            onBackToMenu={() => setCurrentScreen('select')}
            autoClose={situationType === 'loading'}
            autoCloseDelay={5000}
          />
        );
      default:
        return (
          <SelectScreen 
            onScreenSelect={handleScreenSelect}
            onBackToMenu={() => setCurrentScreen('select')}
          />
        );
    }
  };

  return (
    <div className="App">
      {renderCurrentScreen()}
      
      {/* 개발 및 테스트용 연결 테스트 컴포넌트 */}
      {showConnectionTest && (
        <div style={{
          position: 'fixed',
          top: '10px',
          right: '10px',
          zIndex: 10000
        }}>
          <ConnectionTest />
          <button
            onClick={() => setShowConnectionTest(false)}
            style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>
      )}
      
      {/* 연결 테스트 다시 보기 버튼 */}
      {!showConnectionTest && (
        <button
          onClick={() => setShowConnectionTest(true)}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: '#4a9eff',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            padding: '10px 15px',
            cursor: 'pointer',
            zIndex: 10000,
            fontSize: '12px'
          }}
        >
          🔧 연결 테스트
        </button>
      )}
    </div>
  );
}

export default App;