document.addEventListener('DOMContentLoaded', () => {
    // 1. 버튼 요소를 가져옵니다.
    const loginBtn = document.getElementById('nav-login');
    const signupBtn = document.getElementById('nav-signup');

    // 2. 로그인 버튼에 클릭 이벤트를 추가하여 JS로 페이지를 이동시킵니다.
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = 'login.html'; // 해당 URL로 이동
        });
    }

    // 3. 회원가입 버튼에도 클릭 이벤트를 추가합니다.
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            window.location.href = 'signup.html';
        });
    }
});
