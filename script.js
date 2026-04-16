function handleSignup(event) {
    // 폼 제출 시 페이지 새로고침 방지
    event.preventDefault();

    // FormData 생성 및 객체 변환 (event 데이터를 활용해 각 항목 확보)
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    // 비밀번호 확인 체크
    if (data.password !== data.confirmPassword) {
        alert('비밀번호가 일치하지 않습니다.');
        return;
    }

    // 사용자 객체 생성
    const userData = {
        name: data.name,
        email: data.email,
        password: data.password,
        createdAt: new Date().toISOString()
    };

    // 기존 사용자 목록 가져오기 (배열 형태)
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // 이메일 중복 체크
    if (users.some(user => user.email === data.email)) {
        alert('이미 가입된 이메일입니다.');
        return;
    }

    // 새로운 사용자 추가 및 저장
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));

    alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
    window.location.href = 'login.html'; // navigateTo() 대신 곧바로 페이지 이동
}
