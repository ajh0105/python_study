# 🐍 파이썬 & 딥러닝 워크북

파이썬 기초(CH01~CH07)부터 딥러닝 퍼셉트론까지, 처음 배우는 사람도 이해할 수 있도록 한 줄씩 자세히 설명하는 학습 워크북입니다.

## 📚 목차

### 🐍 파이썬 기초
- CH01 - 첫 출력 & 환경 설정
- CH02 - 변수 · 자료형 · 입출력
- CH03 - 컬렉션 프레임워크 (리스트, 튜플, 셋, 딕셔너리)
- CH04 - 연산자 · 조건문 · 반복문 · 내포문
- CH05 - 함수 · 클래스 · 모듈 · 라이브러리
- CH06 - 예외 처리 & 파일 입출력
- CH07 - NumPy & Pandas

### 🧠 딥러닝 입문
- DL01 - 퍼셉트론 기초 (햄버거 퍼셉트론)
- DL02 - AND / OR 논리 퍼셉트론
- DL03 - 멀티 퍼셉트론 & 실제 학습

## 🚀 GitHub Pages 배포 방법

### 1단계: GitHub 저장소 생성
1. GitHub에 로그인
2. 우측 상단 `+` → `New repository`
3. Repository name: `python-workbook` (원하는 이름)
4. **Public** 선택
5. `Create repository` 클릭

### 2단계: 파일 업로드
```bash
# 방법 A: Git 명령어 사용
git init
git add .
git commit -m "첫 번째 워크북 배포"
git branch -M main
git remote add origin https://github.com/사용자명/python-workbook.git
git push -u origin main
```

또는 GitHub 웹사이트에서 직접 파일을 드래그앤드롭으로 업로드할 수 있어요!

### 3단계: GitHub Pages 설정
1. 저장소 페이지에서 `Settings` 탭 클릭
2. 왼쪽 메뉴에서 `Pages` 클릭
3. Source: `Deploy from a branch`
4. Branch: `main` / `/ (root)` 선택
5. `Save` 클릭

### 4단계: 배포 확인
- 약 1~2분 후 `https://사용자명.github.io/python-workbook/` 주소로 접속!

## 📁 파일 구조
```
workbook/
├── index.html              ← 메인 페이지
├── css/
│   └── style.css           ← 스타일시트
├── js/
│   ├── app.js              ← 네비게이션 로직
│   └── content/
│       ├── python-ch01.js  ← CH01 강의 내용
│       ├── python-ch02.js
│       ├── python-ch03.js
│       ├── python-ch04.js
│       ├── python-ch05.js
│       ├── python-ch06.js
│       ├── python-ch07.js
│       ├── deep-ch01.js    ← DL01 강의 내용
│       ├── deep-ch02.js
│       └── deep-ch03.js
└── README.md
```

## ✨ 기능
- 📖 챕터별 학습 내용 제공
- ✅ 학습 진행률 추적 (브라우저에 저장)
- 📱 모바일 반응형 지원
- 🌙 다크 테마
- ⌨️ 코드 하이라이팅
