const CH01_CONTENT = `
<h1>
  <div class="chapter-tag">CH 01</div><br/>
  첫 출력 & 환경 설정
</h1>

<h2>👋 파이썬의 첫 번째 코드</h2>
<p>전 세계 모든 개발자가 처음 작성하는 코드가 있어요. 딱 <strong>한 줄</strong>이에요.</p>

<pre><code><span class="tok-fn">print</span>(<span class="tok-str">"Hi~! Python~!"</span>)</code></pre>

<div class="callout success">
  <div class="callout-title">✅ 실행 결과</div>
  Hi~! Python~!
</div>

<h2>🔍 한 줄 완전 해부</h2>

<h3><code>print</code> 란?</h3>
<p><strong>화면에 무언가를 출력(표시)해주는 함수</strong>예요. 프린터처럼 결과물을 눈에 보이게 찍어주는 것이에요. 파이썬에 기본으로 내장된 함수라 따로 설치 없이 바로 쓸 수 있어요.</p>

<h3><code>( )</code> 소괄호는 왜 있나요?</h3>
<p><code>()</code>는 <strong>"이 안에 있는 걸 출력해줘"</strong>라는 의미예요. 함수를 실행할 때는 항상 <code>()</code>를 붙여야 해요.</p>

<pre><code><span class="tok-fn">print</span>       <span class="tok-cmt"># ← 함수를 그냥 바라보는 것 (아무것도 안 일어남)</span>
<span class="tok-fn">print</span>()     <span class="tok-cmt"># ← 함수를 실행 (빈 줄 출력)</span>
<span class="tok-fn">print</span>(<span class="tok-str">"안녕"</span>) <span class="tok-cmt"># ← "안녕"을 출력</span></code></pre>

<h3><code>" "</code> 따옴표는 왜 있나요?</h3>
<p>따옴표로 감싼 내용을 파이썬에서 <strong>문자열(String)</strong>이라고 해요. 큰따옴표 <code>" "</code>와 작은따옴표 <code>' '</code> 둘 다 사용 가능해요.</p>

<div class="callout danger">
  <div class="callout-title">⚠️ 주의</div>
  시작과 끝의 따옴표 종류가 같아야 해요!<br/>
  <code>print("안녕')</code> ← ❌ 오류!&nbsp;&nbsp;
  <code>print("안녕")</code> ← ✅ 정상
</div>

<h2>📦 print 더 알아보기</h2>

<h3>여러 개를 한 번에 출력</h3>
<pre><code><span class="tok-fn">print</span>(<span class="tok-str">"이름:"</span>, <span class="tok-str">"홍길동"</span>)       <span class="tok-cmt"># → 이름: 홍길동</span>
<span class="tok-fn">print</span>(<span class="tok-str">"나이:"</span>, <span class="tok-num">25</span>)            <span class="tok-cmt"># → 나이: 25</span>
<span class="tok-fn">print</span>(<span class="tok-str">"키:"</span>, <span class="tok-num">175.5</span>, <span class="tok-str">"cm"</span>)     <span class="tok-cmt"># → 키: 175.5 cm</span></code></pre>

<h3>end, sep 옵션</h3>
<pre><code><span class="tok-fn">print</span>(<span class="tok-str">"안녕"</span>, end=<span class="tok-str">""</span>)  <span class="tok-cmt"># 줄바꿈 없이 출력</span>
<span class="tok-fn">print</span>(<span class="tok-str">"하세요"</span>)       <span class="tok-cmt"># → 안녕하세요</span>

<span class="tok-fn">print</span>(<span class="tok-str">"2026"</span>,<span class="tok-str">"03"</span>,<span class="tok-str">"05"</span>, sep=<span class="tok-str">"-"</span>)  <span class="tok-cmt"># → 2026-03-05</span></code></pre>

<h3>특수 문자</h3>
<table>
  <tr><th>특수문자</th><th>의미</th><th>예시</th></tr>
  <tr><td><code>\\n</code></td><td>줄바꿈</td><td><code>"1줄\\n2줄"</code></td></tr>
  <tr><td><code>\\t</code></td><td>탭(들여쓰기)</td><td><code>"이름\\t나이"</code></td></tr>
  <tr><td><code>\\'</code></td><td>작은따옴표 출력</td><td><code>'I\\'m'</code></td></tr>
  <tr><td><code>\\\\</code></td><td>역슬래시 출력</td><td><code>"C:\\\\Users"</code></td></tr>
</table>

<h2>📄 requirements.txt</h2>
<p>프로젝트에 사용하는 외부 도구 목록 파일이에요. 팀원이 같은 환경을 만들 때 씁니다.</p>
<pre><code>numpy==2.4.2
pandas==3.0.1
<span class="tok-cmt"># pip install -r requirements.txt  ← 한 방에 전부 설치!</span></code></pre>

<div class="summary-box">
  <h3>✅ CH01 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">print()</div><div class="si-val">화면에 출력하는 기본 함수</div></div>
    <div class="summary-item"><div class="si-key">" " 또는 ' '</div><div class="si-val">문자열을 감싸는 따옴표</div></div>
    <div class="summary-item"><div class="si-key">숫자</div><div class="si-val">따옴표 없이 그냥 써요</div></div>
    <div class="summary-item"><div class="si-key">\\n</div><div class="si-val">줄바꿈 특수문자</div></div>
    <div class="summary-item"><div class="si-key">requirements.txt</div><div class="si-val">프로젝트 도구 목록 파일</div></div>
  </div>
</div>
`;
