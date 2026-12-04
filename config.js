// ===== 여기만 고치면 됩니다 =====
window.APP_CONFIG = {
  // 사이트 제목
  siteTitle: "양곡고 성적 확인",

  // 학교 구글 계정 도메인 (이 도메인 계정만 로그인 가능)
  schoolDomain: "yanggok.hs.kr",

  // 교사용 모드를 쓸 선생님 구글 계정 (여러 명 가능)
  // ※ firestore.rules 파일의 목록과 똑같이 맞춰 주세요.
  teachers: [
    "gmlwid7071@yanggok.hs.kr",
  ],

  // Firebase 콘솔 > 프로젝트 설정 > 내 앱 > "SDK 설정 및 구성"에서 복사한 값
  // (비워 두면 연습용 데모 모드로 열립니다)
  firebase: {
    apiKey: "AIzaSyAHAQUNwwoKys1mRGMQbd7yqZTRP6GuRiE",
    authDomain: "yanggok-hs.firebaseapp.com",
    projectId: "yanggok-hs",
    storageBucket: "yanggok-hs.firebasestorage.app",
    messagingSenderId: "915574624829",
    appId: "1:915574624829:web:7db3f43354ca6c8d771054",
  },
};
