/* ──────────────────────────────────────
   워크북 앱 - 네비게이션 & 렌더링
────────────────────────────────────── */

// 챕터 메타데이터
const CHAPTERS = {
  python: {
    icon: '🐍',
    label: '파이썬 기초',
    items: [
      { id: 'py-ch01', num: 'CH01', title: '첫 출력 & 환경 설정',      content: () => CH01_CONTENT },
      { id: 'py-ch02', num: 'CH02', title: '변수 · 자료형 · 입출력',   content: () => CH02_CONTENT },
      { id: 'py-ch03', num: 'CH03', title: '컬렉션 프레임워크',         content: () => CH03_CONTENT },
      { id: 'py-ch04', num: 'CH04', title: '연산자 · 조건문 · 반복문', content: () => CH04_CONTENT },
      { id: 'py-ch05', num: 'CH05', title: '함수 · 클래스 · 모듈',     content: () => CH05_CONTENT },
      { id: 'py-ch06', num: 'CH06', title: '예외 처리 & 파일 입출력',  content: () => CH06_CONTENT },
      { id: 'py-ch07', num: 'CH07', title: 'NumPy & Pandas',           content: () => CH07_CONTENT },
    ]
  },
  deep: {
    icon: '🧠',
    label: '딥러닝 입문',
    items: [
      { id: 'dl-ch01', num: 'DL01', title: '퍼셉트론 기초',            content: () => DEEP01_CONTENT },
      { id: 'dl-ch02', num: 'DL02', title: 'AND / OR 논리 퍼셉트론',   content: () => DEEP02_CONTENT },
      { id: 'dl-ch03', num: 'DL03', title: '멀티 퍼셉트론 & 학습',     content: () => DEEP03_CONTENT },
    ]
  }
};

// 모든 챕터 flat list
const ALL_CHAPTERS = [
  ...CHAPTERS.python.items,
  ...CHAPTERS.deep.items
];

// 상태
let currentChapterId = null;
let visitedSet = new Set(JSON.parse(localStorage.getItem('wb_visited') || '[]'));

// ── 초기화 ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  updateProgress();

  // 사이드바 토글 (모바일)
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // 메인 클릭 시 사이드바 닫기 (모바일)
  document.getElementById('main').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // URL hash로 직접 이동
  const hash = location.hash.replace('#', '');
  if (hash) loadChapter(hash);
});

// ── 사이드바 렌더링 ──────────────────
function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';

  Object.entries(CHAPTERS).forEach(([catKey, cat]) => {
    const catDiv = document.createElement('div');
    catDiv.className = 'nav-category open';
    catDiv.innerHTML = `
      <div class="nav-category-header" onclick="toggleCategory(this)">
        <span class="nav-category-label">
          <span class="nav-cat-icon">${cat.icon}</span>
          ${cat.label}
        </span>
        <span class="nav-category-arrow">▶</span>
      </div>
      <div class="nav-chapter-list">
        ${cat.items.map(ch => `
          <div class="nav-chapter ${currentChapterId === ch.id ? 'active' : ''}"
               id="nav-${ch.id}"
               onclick="loadChapter('${ch.id}')">
            <span class="nav-chapter-num">${ch.num}</span>
            ${ch.title}
          </div>
        `).join('')}
      </div>
    `;
    nav.appendChild(catDiv);
  });
}

function toggleCategory(el) {
  el.closest('.nav-category').classList.toggle('open');
}

// ── 카테고리 클릭 (홈 카드) ──────────
function selectCategory(catKey) {
  const first = CHAPTERS[catKey].items[0];
  loadChapter(first.id);
}

// ── 챕터 로드 ────────────────────────
function loadChapter(id) {
  const chapter = ALL_CHAPTERS.find(c => c.id === id);
  if (!chapter) return;

  currentChapterId = id;
  location.hash = id;

  // 방문 기록
  visitedSet.add(id);
  localStorage.setItem('wb_visited', JSON.stringify([...visitedSet]));

  // 화면 전환
  document.getElementById('homeScreen').style.display    = 'none';
  document.getElementById('chapterScreen').style.display = 'flex';

  // 콘텐츠
  const contentEl = document.getElementById('chapterContent');
  contentEl.innerHTML = chapter.content();
  contentEl.scrollTop = 0;
  window.scrollTo(0, 0);

  // breadcrumb
  document.getElementById('breadcrumb').textContent =
    `${chapter.num}  /  ${chapter.title}`;

  // 이전 / 다음 버튼
  const idx = ALL_CHAPTERS.findIndex(c => c.id === id);
  const prevBtn       = document.getElementById('prevBtn');
  const nextBtn       = document.getElementById('nextBtn');
  const prevBtnBottom = document.getElementById('prevBtnBottom');
  const nextBtnBottom = document.getElementById('nextBtnBottom');

  prevBtn.disabled       = idx === 0;
  prevBtnBottom.disabled = idx === 0;
  nextBtn.disabled       = idx === ALL_CHAPTERS.length - 1;
  nextBtnBottom.disabled = idx === ALL_CHAPTERS.length - 1;

  // 사이드바 active 업데이트
  document.querySelectorAll('.nav-chapter').forEach(el => el.classList.remove('active'));
  const navEl = document.getElementById(`nav-${id}`);
  if (navEl) {
    navEl.classList.add('active');
    navEl.scrollIntoView({ block: 'nearest' });
  }

  updateProgress();
  document.getElementById('sidebar').classList.remove('open');
}

// ── 이전 / 다음 이동 ─────────────────
function navigateChapter(dir) {
  const idx = ALL_CHAPTERS.findIndex(c => c.id === currentChapterId);
  const next = ALL_CHAPTERS[idx + dir];
  if (next) loadChapter(next.id);
}

// ── 홈으로 ──────────────────────────
function goHome() {
  currentChapterId = null;
  location.hash = '';
  document.getElementById('homeScreen').style.display    = 'flex';
  document.getElementById('chapterScreen').style.display = 'none';
  document.querySelectorAll('.nav-chapter').forEach(el => el.classList.remove('active'));
}

// ── 진행률 ──────────────────────────
function updateProgress() {
  const total = ALL_CHAPTERS.length;
  const done  = visitedSet.size;
  document.getElementById('progressText').textContent = `${done} / ${total} 챕터`;
  document.getElementById('progressFill').style.width = `${(done / total) * 100}%`;
}
