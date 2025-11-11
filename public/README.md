# 개인 포트폴리오 웹사이트

따뜻하고 부드러운 디자인의 개인 포트폴리오 웹사이트입니다.

## 🎨 특징

- **따뜻하고 부드러운 디자인**: 따뜻한 색상 팔레트 (#F4A261, #E76F51, #E9C46A)
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- **부드러운 애니메이션**: 스크롤 애니메이션 및 호버 효과
- **Firebase 연동**: 실시간 데이터 관리 및 문의 폼 저장
- **깔끔한 레이아웃**: 직관적인 네비게이션과 정돈된 섹션

## 📋 주요 섹션

1. **홈 (Hero)**: 첫인상을 결정하는 인트로 섹션
2. **소개 (About)**: 자기소개 및 경력 타임라인
3. **기술 (Skills)**: 기술 스택 및 숙련도
4. **포트폴리오 (Portfolio)**: 프로젝트 목록 및 상세 정보
5. **연락 (Contact)**: 문의 폼 및 연락처 정보

## 🚀 시작하기

### 1. Firebase 설정

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. 새 프로젝트 생성
3. Firestore Database 활성화
4. 웹 앱 등록 (</>)
5. Firebase 설정 정보를 `firebase-config.js` 파일에 입력

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 2. Firestore 컬렉션 구조

#### portfolio 컬렉션
```javascript
{
    title: "프로젝트 제목",
    description: "프로젝트 설명",
    category: "web", // web, app, design
    icon: "🌐",
    tags: ["HTML", "CSS", "JavaScript"],
    details: "프로젝트 상세 설명",
    order: 1
}
```

#### skills 컬렉션
```javascript
{
    category: "Frontend",
    icon: "💻",
    tags: ["HTML", "CSS", "JavaScript"],
    level: 85, // 0-100
    order: 1
}
```

#### experience 컬렉션
```javascript
{
    title: "직책",
    company: "회사명",
    period: "2022.01 - 현재",
    description: "업무 설명",
    order: 1
}
```

#### messages 컬렉션
문의 폼을 통해 자동으로 생성됩니다.

### 3. 로컬에서 실행

간단히 `index.html` 파일을 브라우저에서 열거나, 로컬 서버를 실행하세요:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server 설치 필요)
npx http-server -p 8000
```

그리고 브라우저에서 `http://localhost:8000`을 엽니다.

### 4. 샘플 데이터 업로드 (선택사항)

Firebase를 처음 설정한 경우, `firebase-config.js` 파일의 `uploadSampleData()` 함수 주석을 해제하고 브라우저 콘솔에서 실행하세요:

```javascript
uploadSampleData();
```

## 🎨 커스터마이징

### 색상 변경

`styles.css`의 CSS 변수를 수정하여 색상을 변경할 수 있습니다:

```css
:root {
    --primary-color: #F4A261;
    --secondary-color: #E76F51;
    --accent-color: #E9C46A;
    /* ... */
}
```

### 개인 정보 수정

`index.html` 파일에서 다음 정보를 수정하세요:

- Hero 섹션의 이름 및 소개
- About 섹션의 자기소개
- Contact 섹션의 연락처 정보
- Footer의 소셜 미디어 링크

### 폰트 변경

`index.html`의 Google Fonts 링크를 변경하고, `styles.css`의 `font-family`를 수정하세요.

## 📱 반응형 브레이크포인트

- **모바일**: < 640px
- **태블릿**: 640px - 968px
- **데스크톱**: > 968px

## 🌐 배포

### GitHub Pages
1. GitHub 레포지토리 생성
2. `public` 폴더의 파일들을 레포지토리에 푸시
3. Settings > Pages에서 배포 활성화

### Firebase Hosting
```bash
firebase init hosting
firebase deploy
```

### Netlify / Vercel
1. GitHub 레포지토리 연결
2. `public` 폴더를 루트로 설정
3. 자동 배포 활성화

## 📄 파일 구조

```
public/
├── index.html           # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 로직
├── firebase-config.js  # Firebase 설정
└── README.md          # 문서
```

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, Animations
- **JavaScript**: ES6+, DOM 조작
- **Firebase**: Firestore Database
- **Google Fonts**: Noto Sans KR

## 📝 라이센스

이 프로젝트는 개인 용도로 자유롭게 사용 가능합니다.

## 🤝 기여

개선 사항이나 버그 제보는 언제든 환영합니다!

---

만든 이: [당신의 이름]
마지막 업데이트: 2025.10.20

