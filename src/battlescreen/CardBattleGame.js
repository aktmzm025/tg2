import React, { useState, useMemo, useCallback, useEffect } from 'react';
import ImageManager from '../utils/imageManager';
import BattleService from '../services/battleService';
import './CardBattleGame.css';

const CardBattleGame = ({ selectedCharacter, onBattleWin, onBattleLose, playerInventory }) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [animatingCard, setAnimatingCard] = useState(null);
  const [showSkillEffect, setShowSkillEffect] = useState(false);
  const [showAttackEffect, setShowAttackEffect] = useState(false);

  // 백엔드에서 받아올 실제 전투 데이터
  const [battleData, setBattleData] = useState(null);
  const [playerHp, setPlayerHp] = useState(47);
  const [enemyHp, setEnemyHp] = useState(50);
  const [playerEnergy, setPlayerEnergy] = useState(4);
  const [maxEnergy] = useState(4);
  const [battleLog, setBattleLog] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionTest, setConnectionTest] = useState(false);
  const [gameState, setGameState] = useState('starting'); // 'starting', 'ongoing', 'victory', 'defeat'
  const [currentUnit, setCurrentUnit] = useState(null);
  const [needsPlayerInput, setNeedsPlayerInput] = useState(false);
  const [aliveMonsters, setAliveMonsters] = useState([]);

  // 플레이어 ID (실제로는 로그인 시스템에서 받아와야 함)
  const playerID = selectedCharacter?.playerID || 'TEST_PLAYER';

  useEffect(() => {
    // 배틀 스크린 이미지 프리로드
    ImageManager.preloadBattleImages().catch(console.error);

    // 연결 테스트
    testBackendConnection();

    // 전투 시작
    initializeBattle();
  }, []);

  // 백엔드 연결 테스트
  const testBackendConnection = async () => {
    try {
      const result = await BattleService.testConnection();
      console.log('백엔드 연결 성공:', result);
      setConnectionTest(true);
    } catch (error) {
      console.error('백엔드 연결 실패:', error);
      setConnectionTest(false);
    }
  };

  // 전투 초기화 - 완전히 백엔드 의존
  const initializeBattle = async () => {
    try {
      setIsLoading(true);
      console.log('전투 초기화 시작:', playerID);

      const battleStartData = await BattleService.startBattle(playerID);
      console.log('전투 시작 응답:', battleStartData);

      if (battleStartData && !battleStartData.error) {
        // 백엔드에서 받은 데이터로 상태 업데이트
        const battleStatus = battleStartData.battleStatus || {};

        setBattleData(battleStatus);
        setPlayerHp(battleStatus.playerHp || 47);
        setCurrentUnit(battleStatus.currentUnit || null);
        setNeedsPlayerInput(battleStatus.needsPlayerInput || false);
        setAliveMonsters(battleStatus.aliveMonsters || []);
        setGameState('ongoing');

        // 전투 로그 초기화
        if (battleStartData.initResult && battleStartData.initResult.battleLog) {
          setBattleLog(battleStartData.initResult.battleLog);
        }

        console.log('전투 초기화 완료:', {
          playerHp: battleStatus.playerHp,
          currentUnit: battleStatus.currentUnit,
          needsPlayerInput: battleStatus.needsPlayerInput,
          aliveMonsters: battleStatus.aliveMonsters
        });
      } else {
        throw new Error(battleStartData.error || '전투 시작 실패');
      }

    } catch (error) {
      console.error('전투 초기화 실패:', error);
      setGameState('error');
      // 백엔드 실패 시 에러 상태로 전환
      setBattleLog([{
        actorName: 'System',
        actionType: 'error',
        detail: '전투 시스템 초기화에 실패했습니다: ' + error.message,
        turnNumber: 0
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // 백엔드에서 전투 상태 업데이트
  const updateBattleStatus = async () => {
    try {
      const status = await BattleService.getBattleStatus(playerID);
      console.log('전투 상태 업데이트:', status);

      if (status && !status.error) {
        setBattleData(status);
        setPlayerHp(status.playerHp || playerHp);
        setCurrentUnit(status.currentUnit || null);
        setNeedsPlayerInput(status.needsPlayerInput || false);
        setAliveMonsters(status.aliveMonsters || []);

        // 전투 종료 체크
        if (status.playerHp <= 0) {
          setGameState('defeat');
          setTimeout(() => onBattleLose && onBattleLose(), 2000);
        } else if (status.aliveMonsters && status.aliveMonsters.length === 0) {
          setGameState('victory');
          setTimeout(() => onBattleWin && onBattleWin(), 2000);
        }
      } else {
        console.error('전투 상태 업데이트 실패:', status.error);
      }
    } catch (error) {
      console.error('전투 상태 업데이트 실패:', error);
    }
  };

  // 백엔드 전용 카드 데이터 (백엔드 SkillDB와 매칭)
  const cards = useMemo(() => [
    {
      id: 'SKILL_001',
      name: '화염구',
      cost: 1,
      type: '공격',
      element: 'fire',
      skillIcon: '🔥',
      description: '화염 피해',
      skillImage: '🔥'
    },
    {
      id: 'SKILL_002',
      name: '물의 구슬',
      cost: 1,
      type: '공격',
      element: 'water',
      skillIcon: '💧',
      description: '물 피해',
      skillImage: '💧'
    },
    {
      id: 'SKILL_003',
      name: '자연의 구슬',
      cost: 1,
      type: '공격',
      element: 'nature',
      skillIcon: '🌿',
      description: '자연 피해',
      skillImage: '🌿'
    },
    {
      id: 'SKILL_004',
      name: '무속성 구슬',
      cost: 1,
      type: '공격',
      element: 'none',
      skillIcon: '⚫',
      description: '중립 피해',
      skillImage: '⚫'
    }
  ], []);

  // 선택된 캐릭터 이미지 가져오기
  const getPlayerImageSrc = () => {
    if (selectedCharacter && selectedCharacter.imageKey) {
      return ImageManager.getCharacterImage(selectedCharacter.imageKey);
    }
    return ImageManager.getBattlePlayer();
  };

  // 배경 이미지 스타일 가져오기
  const getBattleBackgroundStyle = () => {
    return {
      backgroundImage: `url(${ImageManager.getBattleBackground()})`
    };
  };

  // 카드 배경 이미지 가져오기
  const getCardBackgroundStyle = (element) => {
    return {
      backgroundImage: `url(${ImageManager.getCardBackground(element)})`
    };
  };

  // 이펙트 이미지 가져오기
  const getEffectImageSrc = (element) => {
    return ImageManager.getEffectImage(element);
  };

  // 턴 종료 처리 - 완전히 백엔드 처리
  const handleEndTurn = async () => {
    if (isLoading || !needsPlayerInput) return;

    try {
      setIsLoading(true);
      console.log('턴 종료 요청');

      // 에너지 복구는 프론트엔드에서 즉시 처리 (UX)
      setPlayerEnergy(maxEnergy);

      // 백엔드에서 몬스터 턴들을 자동으로 처리하고 상태 반환
      await updateBattleStatus();

      console.log('턴 종료 완료');

    } catch (error) {
      console.error('턴 종료 처리 실패:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 카드 클릭 처리 - 완전히 백엔드 연동
  const handleCardClick = useCallback(async (card) => {
    if (animatingCard || playerEnergy < card.cost || isLoading || !needsPlayerInput) return;

    console.log('카드 사용:', card.name, card.id);

    setSelectedCard(card);
    setAnimatingCard(card.id);
    setShowSkillEffect(true);
    setPlayerEnergy(prev => prev - card.cost);
    setIsLoading(true);

    try {
      // 백엔드에 스킬 사용 요청 (targetIndex는 0으로 고정 - 첫 번째 몬스터 타겟)
      const battleResult = await BattleService.executeBattle(playerID, card.id, 0);
      console.log('전투 결과:', battleResult);

      if (battleResult && !battleResult.error) {
        // 전투 결과 처리
        const result = battleResult.battleResult;
        const updateStatus = battleResult.updateStatus;

        // 애니메이션 효과
        setTimeout(() => {
          setShowAttackEffect(true);
        }, 1000);

        // 전투 로그 업데이트
        if (result && result.battleLog) {
          setBattleLog(prev => [...prev, ...result.battleLog]);
        }

        // 전투 상태 업데이트
        if (updateStatus) {
          setPlayerHp(updateStatus.playerHp || playerHp);
          setNeedsPlayerInput(updateStatus.needsPlayerInput || false);
          setCurrentUnit(updateStatus.currentUnit || null);
          setAliveMonsters(updateStatus.aliveMonsters || []);

          // 전투 종료 체크
          if (battleResult.battleEnded) {
            if (updateStatus.playerHp <= 0) {
              setGameState('defeat');
              setTimeout(() => onBattleLose && onBattleLose(), 2000);
            } else if (updateStatus.aliveMonsters && updateStatus.aliveMonsters.length === 0) {
              setGameState('victory');
              setTimeout(() => onBattleWin && onBattleWin(), 2000);
            }
          }
        }

        console.log('스킬 사용 성공:', {
          damage: result.damage,
          isHit: result.isHit,
          needsPlayerInput: updateStatus?.needsPlayerInput
        });

      } else {
        throw new Error(battleResult.error || '스킬 사용 실패');
      }

    } catch (error) {
      console.error('백엔드 스킬 사용 실패:', error);

      // 백엔드 실패 시 에러 표시
      setBattleLog(prev => [...prev, {
        actorName: 'System',
        actionType: 'error',
        detail: '스킬 사용 중 오류가 발생했습니다: ' + error.message,
        turnNumber: battleData?.currentTurn || 0
      }]);

    } finally {
      // 애니메이션 정리
      setTimeout(() => {
        setAnimatingCard(null);
        setSelectedCard(null);
        setShowSkillEffect(false);
        setShowAttackEffect(false);
        setIsLoading(false);
      }, 2000);
    }
  }, [animatingCard, playerEnergy, isLoading, needsPlayerInput, playerID, playerHp, battleData]);

  // 승리/패배 상태 확인
  const gameStatus = useMemo(() => {
    if (gameState === 'defeat' || playerHp <= 0) return 'defeat';
    if (gameState === 'victory' || (aliveMonsters && aliveMonsters.length === 0)) return 'victory';
    if (gameState === 'error') return 'error';
    return 'ongoing';
  }, [gameState, playerHp, aliveMonsters]);

  // 로딩 중일 때 표시할 UI
  if (isLoading && gameState === 'starting') {
    return (
      <div className="game-container">
        <div className="loading-screen" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          fontSize: '1.5rem',
          color: 'white'
        }}>
          <div>
            <div>⚔️ 전투 시스템 초기화 중...</div>
            <div style={{ marginTop: '20px', fontSize: '1rem' }}>
              백엔드 연결: {connectionTest ? '✅ 성공' : '❌ 실패'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 에러 상태일 때
  if (gameStatus === 'error') {
    return (
      <div className="game-container">
        <div className="error-screen" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          fontSize: '1.5rem',
          color: 'white',
          flexDirection: 'column'
        }}>
          <div>❌ 전투 시스템 오류</div>
          <div style={{ marginTop: '20px', fontSize: '1rem' }}>
            백엔드 서버와의 연결을 확인해주세요.
          </div>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              fontSize: '1rem',
              backgroundColor: '#4a9eff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            새로고침
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div
        className="battle-area"
        style={getBattleBackgroundStyle()}
      >
        <div className="player">
          <img
            src={getPlayerImageSrc()}
            alt="Player"
            className="player-sprite"
          />
          <div className="player-stats">
            <div className="player-health">❤️ {playerHp}/{selectedCharacter?.maxHp || 100}</div>
            <div className="player-energy">⚡ Lv.{selectedCharacter?.level || 1}</div>
          </div>
        </div>

        <div className="enemy">
          <img
            src={ImageManager.getBattleEnemy()}
            alt="Enemy"
            className="enemy-sprite"
          />
          <div className="enemy-health">
            적 {aliveMonsters.length}마리 생존
          </div>
          {showAttackEffect && selectedCard && (
            <div className="card-effect">
              <img
                src={getEffectImageSrc(selectedCard.element)}
                alt="Effect"
                className="effect-image"
              />
            </div>
          )}
        </div>

        {/* 현재 턴 정보 표시 */}
        <div className="turn-info" style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '10px 15px',
          borderRadius: '10px',
          fontSize: '1rem'
        }}>
          <div>현재 턴: {battleData?.currentTurn || 1}</div>
          <div>행동 유닛: {currentUnit || '대기중'}</div>
          <div>플레이어 턴: {needsPlayerInput ? '✅' : '❌'}</div>
          <div>백엔드 연결: {connectionTest ? '✅' : '❌'}</div>
          <div>생존 적: {aliveMonsters.length}마리</div>
        </div>

        {/* 게임 상태 메시지 */}
        {gameStatus === 'victory' && (
          <div className="game-status victory" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(0,255,0,0.9)',
            color: 'white',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center',
            fontSize: '1.5rem',
            zIndex: 1000
          }}>
            <h2>승리!</h2>
            <p>보상 화면으로 이동 중...</p>
          </div>
        )}

        {gameStatus === 'defeat' && (
          <div className="game-status defeat" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(255,0,0,0.9)',
            color: 'white',
            padding: '20px',
            borderRadius: '15px',
            textAlign: 'center',
            fontSize: '1.5rem',
            zIndex: 1000
          }}>
            <h2>패배!</h2>
            <p>메인 화면으로 돌아갑니다...</p>
          </div>
        )}

        {showSkillEffect && selectedCard && (
          <div className="selected-card-display">
            <div
              className="skill-card"
              style={getCardBackgroundStyle(selectedCard.element)}
            >
              <div className="skill-cost">{selectedCard.cost}</div>
              <div className="skill-name">{selectedCard.name}</div>
              <div className="skill-icon">
                <span className="skill-emoji">{selectedCard.skillImage}</span>
              </div>
              <div className="skill-description">{selectedCard.description}</div>
            </div>
          </div>
        )}
      </div>

      <div className="card-deck">
        <div className="energy-display">{playerEnergy}/{maxEnergy}</div>
        <div className="cards-container">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`card card-${card.element} ${playerEnergy < card.cost || isLoading || !needsPlayerInput ? 'disabled' : ''}`}
              style={{
                ...getCardBackgroundStyle(card.element),
                opacity: (playerEnergy < card.cost || isLoading || !needsPlayerInput) ? 0.5 : 1,
                cursor: (playerEnergy < card.cost || isLoading || !needsPlayerInput) ? 'not-allowed' : 'pointer'
              }}
              onClick={() => handleCardClick(card)}
            >
              <div className="card-cost">{card.cost}</div>
              <div className="card-name">{card.name}</div>
              <div className="card-image">
                <span className="card-emoji">{card.skillIcon}</span>
              </div>
              <div className="card-description">{card.description}</div>
              <div className="card-type">{card.type}</div>
            </div>
          ))}
        </div>
        <button
          className="end-turn-btn"
          onClick={handleEndTurn}
          disabled={gameStatus !== 'ongoing' || isLoading || !needsPlayerInput}
          style={{
            opacity: (gameStatus !== 'ongoing' || isLoading || !needsPlayerInput) ? 0.5 : 1,
            cursor: (gameStatus !== 'ongoing' || isLoading || !needsPlayerInput) ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading ? '처리중...' : '턴 종료'}
        </button>
      </div>

      {/* 배틀 로그 - 백엔드에서 받은 로그 표시 */}
      {battleLog.length > 0 && (
        <div className="battle-log" style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          maxWidth: '400px',
          maxHeight: '200px',
          fontSize: '0.9rem',
          overflowY: 'auto'
        }}>
          <div style={{ marginBottom: '5px', fontWeight: 'bold' }}>전투 로그:</div>
          {battleLog.slice(-5).map((log, index) => (
            <div key={index} className="log-entry" style={{ marginBottom: '3px' }}>
              <span style={{ color: '#4a9eff' }}>[{log.actorName}]</span> {log.detail}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default React.memo(CardBattleGame);