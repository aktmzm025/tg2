// Spring MVC 백엔드와 통신하는 배틀 서비스
class BattleService {
  constructor() {
    // Spring MVC context path 포함
    this.baseURL = 'http://localhost:8090/testgame';
  }

  // 연결 테스트
  async testConnection() {
    try {
      console.log('연결 테스트 시작...');
      const response = await fetch(`${this.baseURL}/api/test`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      });

      console.log(`연결 테스트 응답 상태: ${response.status}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.text();
      console.log('✅ 연결 테스트 성공:', data);
      return data;
    } catch (error) {
      console.error('❌ 연결 테스트 실패:', error);
      throw error;
    }
  }

  // 전투 시작
  async startBattle(playerID) {
    try {
      console.log(`전투 시작 요청: PlayerID=${playerID}`);
      const response = await fetch(`${this.baseURL}/battle/start?PlayerID=${playerID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      });

      console.log(`전투 시작 응답 상태: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('전투 시작 응답:', data);
      return data;
    } catch (error) {
      console.error('전투 시작 실패:', error);
      throw error;
    }
  }

  // 전투 실행 (플레이어 액션)
  async executeBattle(playerID, skillID, targetIndex = null) {
    try {
      let url = `${this.baseURL}/battle/battle?PlayerID=${playerID}&SkillID=${skillID}`;
      if (targetIndex !== null) {
        url += `&targetIndex=${targetIndex}`;
      }

      console.log(`전투 실행 요청: ${url}`);
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('전투 실행 응답:', data);
      return data;
    } catch (error) {
      console.error('전투 실행 실패:', error);
      throw error;
    }
  }

  // 전투 종료
  async endBattle(playerID) {
    try {
      const response = await fetch(`${this.baseURL}/battle/end?PlayerID=${playerID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('전투 종료 응답:', data);
      return data;
    } catch (error) {
      console.error('전투 종료 실패:', error);
      throw error;
    }
  }

  // 전투 상태 조회
  async getBattleStatus(playerID) {
    try {
      const response = await fetch(`${this.baseURL}/battle/status?PlayerID=${playerID}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('전투 상태 응답:', data);
      return data;
    } catch (error) {
      console.error('전투 상태 조회 실패:', error);
      throw error;
    }
  }

  // 상세 진단 정보
  async getDiagnosticInfo() {
    const info = {
      baseURL: this.baseURL,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      tests: []
    };

    // 기본 서버 연결 테스트
    try {
      const response = await fetch(`${this.baseURL}/`, {
        method: 'GET',
        mode: 'cors'
      });
      
      info.tests.push({
        name: '기본 서버 연결 (/)',
        success: response.ok,
        status: response.status,
        statusText: response.statusText
      });
    } catch (error) {
      info.tests.push({
        name: '기본 서버 연결 (/)',
        success: false,
        error: error.message
      });
    }

    // API 엔드포인트 테스트
    const endpoints = [
      '/api/test',
      '/battle/status?PlayerID=TEST'
    ];

    for (const endpoint of endpoints) {
      try {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
          method: 'GET',
          mode: 'cors'
        });
        
        info.tests.push({
          name: `엔드포인트 ${endpoint}`,
          success: response.ok,
          status: response.status,
          statusText: response.statusText
        });
      } catch (error) {
        info.tests.push({
          name: `엔드포인트 ${endpoint}`,
          success: false,
          error: error.message
        });
      }
    }

    return info;
  }
}

export default new BattleService();