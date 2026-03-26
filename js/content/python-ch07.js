const CH07_CONTENT = `
<h1>
  <div class="chapter-tag">CH 07</div><br/>
  NumPy & Pandas
</h1>

<h2>🔢 NumPy - 빠른 수학 계산 도구</h2>

<div class="callout info">
  <div class="callout-title">💡 NumPy가 필요한 이유</div>
  파이썬 리스트: <code>[1,2,3] + 10</code> → ❌ 오류!<br/>
  NumPy 배열: <code>arr + 10</code> → ✅ <code>[11, 12, 13]</code> 자동 계산!
</div>

<h3>배열 만들기</h3>
<pre><code><span class="tok-kw">import</span> numpy <span class="tok-kw">as</span> np

arr    = np.<span class="tok-fn">array</span>([<span class="tok-num">1</span>, <span class="tok-num">2</span>, <span class="tok-num">3</span>, <span class="tok-num">4</span>])         <span class="tok-cmt"># 1차원</span>
arr_2d = np.<span class="tok-fn">array</span>([[<span class="tok-num">1</span>,<span class="tok-num">2</span>],[<span class="tok-num">3</span>,<span class="tok-num">4</span>]])       <span class="tok-cmt"># 2차원 (행렬)</span>

<span class="tok-cmt"># 특수 행렬</span>
np.<span class="tok-fn">zeros</span>((<span class="tok-num">2</span>,<span class="tok-num">2</span>))       <span class="tok-cmt"># 0으로 가득</span>
np.<span class="tok-fn">ones</span>((<span class="tok-num">3</span>,<span class="tok-num">3</span>))        <span class="tok-cmt"># 1로 가득</span>
np.<span class="tok-fn">eye</span>(<span class="tok-num">2</span>)             <span class="tok-cmt"># 단위행렬 (대각선=1)</span>
np.random.<span class="tok-fn">rand</span>(<span class="tok-num">3</span>,<span class="tok-num">3</span>)  <span class="tok-cmt"># 랜덤 행렬</span></code></pre>

<h3>브로드캐스팅 (배열 전체 연산)</h3>
<pre><code>arr = np.<span class="tok-fn">array</span>([<span class="tok-num">100</span>, <span class="tok-num">200</span>, <span class="tok-num">300</span>])

<span class="tok-fn">print</span>(arr + <span class="tok-num">10</span>)   <span class="tok-cmt"># → [110, 210, 310]</span>
<span class="tok-fn">print</span>(arr * <span class="tok-num">2</span>)    <span class="tok-cmt"># → [200, 400, 600]</span>

<span class="tok-cmt"># 배열끼리 연산 (같은 위치끼리)</span>
a = np.<span class="tok-fn">array</span>([<span class="tok-num">1</span>,<span class="tok-num">2</span>,<span class="tok-num">3</span>])
b = np.<span class="tok-fn">array</span>([<span class="tok-num">4</span>,<span class="tok-num">5</span>,<span class="tok-num">6</span>])
<span class="tok-fn">print</span>(a + b)   <span class="tok-cmt"># → [5, 7, 9]</span></code></pre>

<h3>⭐ 행렬 곱 - 딥러닝의 핵심!</h3>
<pre><code>A = np.<span class="tok-fn">array</span>([[<span class="tok-num">1</span>,<span class="tok-num">2</span>],[<span class="tok-num">3</span>,<span class="tok-num">4</span>]])
B = np.<span class="tok-fn">array</span>([[<span class="tok-num">5</span>,<span class="tok-num">6</span>],[<span class="tok-num">7</span>,<span class="tok-num">8</span>]])

<span class="tok-fn">print</span>(A * B)          <span class="tok-cmt"># 같은 위치끼리 곱</span>
<span class="tok-fn">print</span>(A @ B)          <span class="tok-cmt"># 행렬의 곱 ← 딥러닝에서 많이 씀</span>
<span class="tok-fn">print</span>(np.<span class="tok-fn">dot</span>(A, B))   <span class="tok-cmt"># 행렬의 곱 (같은 결과)</span>
<span class="tok-fn">print</span>(A.T)            <span class="tok-cmt"># 전치 (행↔열 뒤집기)</span></code></pre>

<div class="callout">
  <div class="callout-title">🧠 딥러닝 연결</div>
  deep03.py에서 봤던 <code>np.dot(X, W1)</code>이 바로 행렬 곱!<br/>
  딥러닝의 <strong>모든 계산</strong>이 결국 행렬 곱으로 이뤄져요.
</div>

<h3>행렬 특성 & 통계</h3>
<pre><code>A = np.<span class="tok-fn">array</span>([[<span class="tok-num">1</span>,<span class="tok-num">2</span>],[<span class="tok-num">3</span>,<span class="tok-num">4</span>]])

<span class="tok-fn">print</span>(A.shape)    <span class="tok-cmt"># (2, 2)  크기</span>
<span class="tok-fn">print</span>(A.ndim)     <span class="tok-cmt"># 2       차원</span>
<span class="tok-fn">print</span>(A.size)     <span class="tok-cmt"># 4       요소 개수</span>

<span class="tok-fn">print</span>(np.<span class="tok-fn">sum</span>(A))           <span class="tok-cmt"># 10   전체 합</span>
<span class="tok-fn">print</span>(np.<span class="tok-fn">mean</span>(A))          <span class="tok-cmt"># 2.5  평균</span>
<span class="tok-fn">print</span>(np.<span class="tok-fn">sum</span>(A, axis=<span class="tok-num">0</span>))  <span class="tok-cmt"># [4,6]  열 합계 (↓방향)</span>
<span class="tok-fn">print</span>(np.<span class="tok-fn">sum</span>(A, axis=<span class="tok-num">1</span>))  <span class="tok-cmt"># [3,7]  행 합계 (→방향)</span></code></pre>

<h3>슬라이싱 & 결합</h3>
<pre><code><span class="tok-fn">print</span>(A[<span class="tok-num">0</span>, <span class="tok-num">0</span>])    <span class="tok-cmt"># 1      (0행 0열)</span>
<span class="tok-fn">print</span>(A[A > <span class="tok-num">2</span>])   <span class="tok-cmt"># [3, 4] (불리언 인덱싱)</span>

np.<span class="tok-fn">vstack</span>((A, B))  <span class="tok-cmt"># 세로로 쌓기</span>
np.<span class="tok-fn">hstack</span>((A, B))  <span class="tok-cmt"># 가로로 붙이기</span>

a = np.<span class="tok-fn">arange</span>(<span class="tok-num">6</span>)         <span class="tok-cmt"># [0,1,2,3,4,5]</span>
a.<span class="tok-fn">reshape</span>(<span class="tok-num">2</span>, <span class="tok-num">3</span>)           <span class="tok-cmt"># 2행 3열로 변환</span></code></pre>

<h3>차원 변환</h3>
<pre><code>a = np.<span class="tok-fn">array</span>([<span class="tok-num">1</span>,<span class="tok-num">2</span>,<span class="tok-num">3</span>])         <span class="tok-cmt"># shape: (3,)</span>

b = np.<span class="tok-fn">expand_dims</span>(a, axis=<span class="tok-num">0</span>)  <span class="tok-cmt"># (1,3) 차원 확대</span>
c = np.<span class="tok-fn">expand_dims</span>(a, axis=<span class="tok-num">1</span>)  <span class="tok-cmt"># (3,1) 차원 확대</span>

d = np.<span class="tok-fn">array</span>([[[<span class="tok-num">1</span>,<span class="tok-num">2</span>,<span class="tok-num">3</span>]]])      <span class="tok-cmt"># (1,1,3)</span>
np.<span class="tok-fn">squeeze</span>(d)                   <span class="tok-cmt"># (3,)  크기1 축 제거</span>

<span class="tok-cmt"># keepdims: 차원 유지하면서 축소</span>
np.<span class="tok-fn">sum</span>(A, axis=<span class="tok-num">1</span>, keepdims=<span class="tok-kw">True</span>)  <span class="tok-cmt"># (2,1) 유지</span></code></pre>

<hr/>
<h2>📊 Pandas - 데이터 표 처리 도구</h2>

<h3>기본 자료구조</h3>
<pre><code><span class="tok-kw">import</span> pandas <span class="tok-kw">as</span> pd

<span class="tok-cmt"># Series = 1차원 (열 하나)</span>
s = pd.<span class="tok-cls">Series</span>([<span class="tok-num">1</span>,<span class="tok-num">2</span>,<span class="tok-num">3</span>], index=[<span class="tok-str">'a'</span>,<span class="tok-str">'b'</span>,<span class="tok-str">'c'</span>])

<span class="tok-cmt"># DataFrame = 2차원 (표 전체)</span>
data = {
    <span class="tok-str">'Name'</span>: [<span class="tok-str">'안지환'</span>, <span class="tok-str">'노산군'</span>],
    <span class="tok-str">'Age'</span>:  [<span class="tok-num">33</span>, <span class="tok-num">99</span>],
    <span class="tok-str">'City'</span>: [<span class="tok-str">'인천'</span>, <span class="tok-str">'조선'</span>]
}
df = pd.<span class="tok-cls">DataFrame</span>(data)
<span class="tok-fn">print</span>(df)</code></pre>

<h3>파일 읽기 / 쓰기</h3>
<pre><code><span class="tok-cmt"># CSV</span>
df = pd.<span class="tok-fn">read_csv</span>(<span class="tok-str">'data.csv'</span>)
df.<span class="tok-fn">to_csv</span>(<span class="tok-str">'output.csv'</span>, index=<span class="tok-kw">False</span>)

<span class="tok-cmt"># 엑셀 (pip install openpyxl 필요)</span>
df = pd.<span class="tok-fn">read_excel</span>(<span class="tok-str">'data.xlsx'</span>)
df.<span class="tok-fn">to_excel</span>(<span class="tok-str">'output.xlsx'</span>, index=<span class="tok-kw">False</span>)</code></pre>

<div class="callout danger">
  <div class="callout-title">⚠️ pandas02~04 오류 원인</div>
  코드가 읽으려는 <code>data.csv</code>, <code>employees.xlsx</code>, <code>game.csv</code> 파일이 같은 폴더에 없어서 발생한 <code>FileNotFoundError</code>예요.<br/>
  가상환경 폴더(pydev7)를 제외하면서 데이터 파일도 같이 빠진 것이에요.
</div>

<h3>데이터 전처리 주요 메서드</h3>
<pre><code>df.<span class="tok-fn">dropna</span>()                    <span class="tok-cmt"># NaN(빈값) 행 제거</span>
df[<span class="tok-str">'컬럼'</span>].str.<span class="tok-fn">strip</span>()          <span class="tok-cmt"># 앞뒤 공백 제거</span>
df[<span class="tok-str">'컬럼'</span>].str.<span class="tok-fn">split</span>(<span class="tok-str">","</span>)       <span class="tok-cmt"># 쉼표로 분리</span>
df.<span class="tok-fn">apply</span>(<span class="tok-kw">lambda</span> x: ...)         <span class="tok-cmt"># 각 행/열에 함수 적용</span>
df.<span class="tok-fn">explode</span>(<span class="tok-str">"keywords"</span>)         <span class="tok-cmt"># 리스트 → 여러 행으로</span>
df.<span class="tok-fn">head</span>()                       <span class="tok-cmt"># 상위 5개 미리보기</span></code></pre>

<div class="summary-box">
  <h3>✅ CH07 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">브로드캐스팅</div><div class="si-val">배열 전체에 한 번에 연산!</div></div>
    <div class="summary-item"><div class="si-key">np.dot(A,B)</div><div class="si-val">행렬 곱 = 딥러닝의 핵심</div></div>
    <div class="summary-item"><div class="si-key">axis=0 / 1</div><div class="si-val">열 방향(↓) / 행 방향(→)</div></div>
    <div class="summary-item"><div class="si-key">reshape</div><div class="si-val">배열 모양 바꾸기 (개수 같아야!)</div></div>
    <div class="summary-item"><div class="si-key">read_csv()</div><div class="si-val">파일 → DataFrame</div></div>
    <div class="summary-item"><div class="si-key">to_csv()</div><div class="si-val">DataFrame → 파일</div></div>
  </div>
</div>
`;
