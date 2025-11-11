// Firebase Configuration
// ==================== Firebase Setup ====================
// TODO: Replace with your Firebase project credentials
// You can find these values in your Firebase Console:
// 1. Go to Firebase Console (https://console.firebase.google.com/)
// 2. Select your project
// 3. Go to Project Settings (gear icon)
// 4. Scroll down to "Your apps" section
// 5. Click on the web app icon (</>)
// 6. Copy the firebaseConfig object

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
try {
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
}

// ==================== Firestore Collections Structure ====================
/*
Collection: portfolio
Documents:
{
    id: string,
    title: string,
    description: string,
    category: string (web/app/design),
    icon: string (emoji),
    tags: array of strings,
    details: string,
    order: number
}

Collection: skills
Documents:
{
    id: string,
    category: string,
    icon: string (emoji),
    tags: array of strings,
    level: number (0-100),
    order: number
}

Collection: experience
Documents:
{
    id: string,
    title: string,
    company: string,
    period: string,
    description: string,
    order: number
}

Collection: messages (for contact form submissions)
Documents:
{
    name: string,
    email: string,
    message: string,
    timestamp: string
}
*/

// ==================== Sample Data Upload Functions ====================
// Uncomment and run these functions once to populate your Firebase with sample data

/*
async function uploadSampleData() {
    const db = firebase.firestore();
    
    // Upload portfolio items
    const portfolioItems = [
        {
            title: 'HeartNote (마음일기장)',
            description: 'Flutter와 Firebase를 활용한 부모-자녀 일기 공유 앱',
            category: 'app',
            icon: '📱',
            tags: ['Flutter', 'Firebase', 'Dart'],
            details: 'Flutter/Dart로 개발된 웹 애플리케이션으로, 일기 CRUD, 댓글, 스티커 반응, 감정 이모지, 오프라인 지원 등의 기능을 제공합니다.',
            order: 1
        },
        {
            title: '포트폴리오 웹사이트',
            description: '개인 포트폴리오 및 자기소개 웹사이트',
            category: 'web',
            icon: '🌐',
            tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
            details: '따뜻하고 부드러운 디자인의 개인 포트폴리오 웹사이트입니다.',
            order: 2
        }
    ];
    
    for (const item of portfolioItems) {
        await db.collection('portfolio').add(item);
    }
    
    // Upload skills
    const skillsItems = [
        {
            category: 'Frontend',
            icon: '💻',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Flutter'],
            level: 85,
            order: 1
        },
        {
            category: 'Backend',
            icon: '⚙️',
            tags: ['Node.js', 'Express', 'Python', 'Django'],
            level: 75,
            order: 2
        }
    ];
    
    for (const skill of skillsItems) {
        await db.collection('skills').add(skill);
    }
    
    // Upload experience
    const experienceItems = [
        {
            title: '시니어 풀스택 개발자',
            company: 'Tech Company',
            period: '2022.01 - 현재',
            description: '웹 및 모바일 애플리케이션 개발, 프론트엔드 아키텍처 설계',
            order: 1
        }
    ];
    
    for (const exp of experienceItems) {
        await db.collection('experience').add(exp);
    }
    
    console.log('Sample data uploaded successfully!');
}

// Call this function in your browser console to upload data:
// uploadSampleData();
*/

