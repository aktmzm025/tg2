import React, { useState, useEffect } from 'react';
import BattleService from '../services/battleService';

const ConnectionTest = () => {
  const [testResults, setTestResults] = useState({
    connection: null,
    battleStart: null,
    battleStatus: null,
    error: null,
    diagnostics: null
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showDiagnostics, setShowDiagnostics] = useState(false);

  // 연결 테스트 실행
  const runTests = async () => {
    setIsLoading(true);
    const results = {
      connection: null,
      battleStart: null,
      battleStatus: null,
      error: null,
      diagnostics: null
    };

    try {
      // 1. 상세 진단 정보 수집
      console.log('진단 정보 수집 중...');
      const diagnostics = await BattleService.getDiagnosticInfo();
      results.diagnostics = diagnostics;
      console.log('진단 정보:', diagnostics);

      // 2. 기본 연결 테스트
      console.log('1. 연결 테스트 시작...');
      const connectionResult = await BattleService.testConnection();
      results.connection = connectionResult;
      console.log('✅ 연결 테스트 성공');

      // 3. 전투 시작 테스트
      console.log('2. 전투 시작 테스트...');
      const battleStartResult = await BattleService.startBattle('TEST_PLAYER');
      results.battleStart = battleStartResult;
      console.log('✅ 전투 시작 성공');

      // 4. 전투 상태 조회 테스트
      console.log('3. 전투 상태 조회 테스트...');
      const statusResult = await BattleService.getBattleStatus('TEST_PLAYER');
      results.battleStatus = statusResult;
      console.log('✅ 전투 상태 조회 성공');

    } catch (error) {
      console.error('❌ 테스트 실패:', error);
      results.error = error.message;
    }

    setTestResults(results);
    setIsLoading(false);
  };

  // 컴포넌트 마운트 시 자동 테스트
  useEffect(() => {
    runTests();
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      left: '10px',
      background: 'rgba(0, 0, 0, 0.95)',
      color: 'white',
      padding: '20px',
      borderRadius: '10px',
      zIndex: 10000,
      maxWidth: '500px',
      fontSize: '14px',
      maxHeight: '80vh',
      overflowY: 'auto'
    }}>
      <h3 style={{ margin: '0 0 15px 0', color: '#4a9eff' }}>
        🔧 백엔드 연동 테스트
      </h3>
      
      <button 
        onClick={runTests}
        disabled={isLoading}
        style={{
          padding: '8px 15px',
          background: '#4a9eff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          marginBottom: '15px',
          marginRight: '10px'
        }}
      >
        {isLoading ? '테스트 중...' : '다시 테스트'}
      </button>

      <button 
        onClick={() => setShowDiagnostics(!showDiagnostics)}
        style={{
          padding: '8px 15px',
          background: '#8b5cf6',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '15px'
        }}
      >
        {showDiagnostics ? '진단 숨기기' : '상세 진단'}
      </button>
      
      <div style={{ marginBottom: '10px' }}>
        <strong>📡 연결 상태:</strong>
        <span style={{ 
          color: testResults.connection ? '#10b981' : testResults.error ? '#ef4444' : '#fbbf24',
          marginLeft: '10px'
        }}>
          {testResults.connection ? '✅ 연결됨' : testResults.error ? '❌ 실패' : '⏳ 대기중'}
        </span>
      </div>

      {testResults.connection && (
        <div style={{ marginBottom: '10px' }}>
          <strong>🎮 전투 시스템:</strong>
          <span style={{ 
            color: testResults.battleStart ? '#10b981' : '#ef4444',
            marginLeft: '10px'
          }}>
            {testResults.battleStart ? '✅ 작동' : '❌ 오류'}
          </span>
        </div>
      )}

      {testResults.battleStatus && (
        <div style={{ marginBottom: '10px' }}>
          <strong>📊 상태 조회:</strong>
          <span style={{ color: '#10b981', marginLeft: '10px' }}>
            ✅ 정상
          </span>
        </div>
      )}

      {testResults.error && (
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.2)',
          padding: '10px',
          borderRadius: '5px',
          marginTop: '10px',
          border: '1px solid #ef4444'
        }}>
          <strong>❌ 오류:</strong><br/>
          {testResults.error}
        </div>
      )}

      {showDiagnostics && testResults.diagnostics && (
        <div style={{ 
          background: 'rgba(139, 92, 246, 0.2)',
          padding: '10px',
          borderRadius: '5px',
          marginTop: '10px',
          border: '1px solid #8b5cf6',
          fontSize: '12px'
        }}>
          <strong>🔍 상세 진단:</strong><br/>
          <div style={{ marginTop: '10px' }}>
            <strong>서버 URL:</strong> {testResults.diagnostics.baseURL}<br/>
            <strong>테스트 시간:</strong> {new Date(testResults.diagnostics.timestamp).toLocaleString()}<br/>
          </div>
          
          <div style={{ marginTop: '10px' }}>
            <strong>엔드포인트 테스트 결과:</strong>
            {testResults.diagnostics.tests.map((test, index) => (
              <div key={index} style={{ 
                marginLeft: '10px', 
                marginTop: '5px',
                color: test.success ? '#10b981' : '#ef4444'
              }}>
                {test.success ? '✅' : '❌'} {test.name}
                {test.status && ` (${test.status})`}
                {test.error && ` - ${test.error}`}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ 
        marginTop: '15px',
        padding: '10px',
        background: 'rgba(74, 158, 255, 0.2)',
        borderRadius: '5px',
        border: '1px solid #4a9eff',
        fontSize: '12px'
      }}>
        <strong>💡 해결 방법:</strong><br/>
        
        {testResults.error?.includes('404') && (
          <div style={{ color: '#fbbf24', marginTop: '5px' }}>
            <strong>404 오류 해결:</strong><br/>
            • STS에서 BattleController가 정상 로딩되었는지 확인<br/>
            • @RequestMapping("/battle") 어노테이션 확인<br/>
            • STS 콘솔에서 컨트롤러 매핑 로그 확인<br/>
            • 브라우저에서 직접 테스트: http://localhost:8090/battle/status?PlayerID=TEST
          </div>
        )}
        
        {testResults.error?.includes('CORS') && (
          <div style={{ color: '#fbbf24', marginTop: '5px' }}>
            <strong>CORS 오류 해결:</strong><br/>
            • WebConfig.java의 CORS 설정 확인<br/>
            • @CrossOrigin 어노테이션 확인
          </div>
        )}
        
        {testResults.error?.includes('Network') && (
          <div style={{ color: '#fbbf24', marginTop: '5px' }}>
            <strong>네트워크 오류 해결:</strong><br/>
            • STS 서버가 8090 포트에서 실행 중인지 확인<br/>
            • 방화벽 설정 확인<br/>
            • localhost 대신 127.0.0.1 시도
          </div>
        )}

        <div style={{ marginTop: '10px' }}>
          <strong>수동 확인:</strong><br/>
          • STS 콘솔에서 "Tomcat started on port(s): 8090" 메시지 확인<br/>
          • 브라우저에서 http://localhost:8090/ 접속해보기<br/>
          • React 서버가 3000 포트에서 실행 중인지 확인
        </div>
      </div>
    </div>
  );
};

export default ConnectionTest;