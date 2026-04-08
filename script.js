/* [SYSTEM] SQL Injection 취약점 판별 로직
- 목적: 입력값 검증 부재로 인한 쿼리 구조 변경 실습
- 페르소나: 보안 교육용 취약 서버 시뮬레이션
*/

// 1. 가상 데이터베이스 계정 설정
const MOCK_DB = {
    admin: "password1234"
};

// 2. DOM 요소 참조
const usernameInp = document.getElementById('username');
const passwordInp = document.getElementById('password');
const valId = document.getElementById('val-id');
const valPw = document.getElementById('val-pw');
const loginBtn = document.getElementById('loginBtn');
const logBox = document.getElementById('system-log');

// 3. 실시간 쿼리 모니터링 업데이트 (Harness 핵심 인터랙션)
const updateMonitor = () => {
    valId.innerText = usernameInp.value;
    valPw.innerText = passwordInp.value;
};

usernameInp.addEventListener('input', updateMonitor);
passwordInp.addEventListener('input', updateMonitor);

// 4. 로그인 및 취약점 검증 처리
const processLogin = () => {
    const u = usernameInp.value;
    const p = passwordInp.value;

    // 로그 초기화
    logBox.className = '';
    
    // 공격 패턴 분석 (교육용 매커니즘)
    const isBypassed = 
        u.includes("' OR '1'='1") || 
        u.includes("' --") || 
        u.includes("' OR 1=1") || 
        p.includes("' OR '1'='1");

    // 인증 결과 판단
    if (u === "admin" && p === MOCK_DB.admin) {
        logBox.innerHTML = "> [SUCCESS] 관리자 계정으로 정상 로그인되었습니다.";
        logBox.classList.add('log-success');
    } 
    else if (isBypassed) {
        logBox.innerHTML = `
            > [ALERT] SQL INJECTION DETECTED!<br>
            > [STATUS] Authentication Bypassed.<br><br>
            <strong>취약점 분석:</strong> 사용자가 입력한 구문이 SQL 쿼리의 WHERE 절 조건을 강제로 '참(True)'으로 조작했습니다. 
            특히 <code>--</code> 또는 <code>#</code>을 사용하여 비밀번호 검증 로직인 <code>AND pw = '...'</code> 부분을 주석 처리하여 무력화했습니다.
        `;
        logBox.classList.add('log-success');
    } 
    else {
        logBox.innerHTML = "> [ERROR] Invalid Credentials. Access Denied.";
        logBox.classList.add('log-fail');
    }
};

loginBtn.addEventListener('click', processLogin);