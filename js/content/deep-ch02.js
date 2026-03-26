const DEEP02_CONTENT = `
<h1>
  <div class="chapter-tag">DL 02</div><br/>
  AND / OR 논리 퍼셉트론
</h1>

<h2>🔑 AND vs OR 이해하기</h2>

<div class="callout info">
  <div class="callout-title">AND 연산 = "둘 다 해야 합격"</div>
  공부도 하고 <strong>AND</strong> 출석도 해야 합격!
</div>

<table>
  <tr><th>공부(x1)</th><th>출석(x2)</th><th>AND 결과</th><th>OR 결과</th></tr>
  <tr><td>❌ 0</td><td>❌ 0</td><td>❌ 0 (불합격)</td><td>❌ 0 (불합격)</td></tr>
  <tr><td>❌ 0</td><td>✅ 1</td><td>❌ 0 (불합격)</td><td>✅ 1 (합격)</td></tr>
  <tr><td>✅ 1</td><td>❌ 0</td><td>❌ 0 (불합격)</td><td>✅ 1 (합격)</td></tr>
  <tr><td>✅ 1</td><td>✅ 1</td><td>✅ 1 (합격)</td><td>✅ 1 (합격)</td></tr>
</table>

<h2>🔍 코드 비교 - b값 하나가 AND/OR을 결정!</h2>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">perceptron</span>(x1, x2):       <span class="tok-cmt"># AND 함수</span>
    w1 = <span class="tok-num">0.5</span>; w2 = <span class="tok-num">0.5</span>
    b = -<span class="tok-num">0.7</span>   <span class="tok-cmt"># ← 억제력이 강함 (둘 다 1이어야 통과)</span>
    result = (x1 * w1) + (x2 * w2) + b
    <span class="tok-kw">return</span> <span class="tok-num">1</span> <span class="tok-kw">if</span> result >= <span class="tok-num">0</span> <span class="tok-kw">else</span> <span class="tok-num">0</span>

<span class="tok-kw">def</span> <span class="tok-fn">perceptron_or</span>(x1, x2):    <span class="tok-cmt"># OR 함수</span>
    w1 = <span class="tok-num">0.5</span>; w2 = <span class="tok-num">0.5</span>
    b = -<span class="tok-num">0.2</span>   <span class="tok-cmt"># ← 억제력이 약함 (하나만 1이어도 통과)</span>
    result = (x1 * w1) + (x2 * w2) + b
    <span class="tok-kw">return</span> <span class="tok-num">1</span> <span class="tok-kw">if</span> result >= <span class="tok-num">0</span> <span class="tok-kw">else</span> <span class="tok-num">0</span></code></pre>

<div class="callout">
  <div class="callout-title">🚪 편향(b)의 역할 비유</div>
  <strong>AND (b = -0.7)</strong>: 문이 아주 무거워요 → 두 사람이 같이 밀어야 열려요<br/>
  <strong>OR (b = -0.2)</strong>: 문이 가벼워요 → 한 사람만 밀어도 열려요
</div>

<h2>🧮 AND 계산 확인 (b = -0.7)</h2>
<pre><code><span class="tok-cmt"># 공식: result = (x1×0.5) + (x2×0.5) + (-0.7)</span>

(0, 0) → 0 + 0 - 0.7     = <strong>-0.7</strong> → 0 ✅
(0, 1) → 0 + 0.5 - 0.7   = <strong>-0.2</strong> → 0 ✅
(1, 0) → 0.5 + 0 - 0.7   = <strong>-0.2</strong> → 0 ✅
(1, 1) → 0.5 + 0.5 - 0.7 = <strong>+0.3</strong> → 1 ✅  ← 둘 다 1일 때만 합격!</code></pre>

<h2>🧮 OR 계산 확인 (b = -0.2)</h2>
<pre><code><span class="tok-cmt"># 공식: result = (x1×0.5) + (x2×0.5) + (-0.2)</span>

(0, 0) → 0 + 0 - 0.2     = <strong>-0.2</strong> → 0 ✅
(0, 1) → 0 + 0.5 - 0.2   = <strong>+0.3</strong> → 1 ✅  ← 하나만 있어도 합격!
(1, 0) → 0.5 + 0 - 0.2   = <strong>+0.3</strong> → 1 ✅
(1, 1) → 0.5 + 0.5 - 0.2 = <strong>+0.8</strong> → 1 ✅</code></pre>

<h2>📝 새로 나온 문법 설명</h2>

<h3>여러 줄 주석 """ """</h3>
<pre><code><span class="tok-str">"""AND 논리
    x1  x2  y
    0   0   0
    0   1   0
    1   0   0
    1   1   1
"""</span>
<span class="tok-cmt"># # 은 한 줄 주석</span>
<span class="tok-cmt"># """...""" 는 여러 줄 주석 (독스트링)</span></code></pre>

<h3>함수 이름이 다른 이유</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">perceptron</span>(x1, x2):     <span class="tok-cmt"># AND용</span>
<span class="tok-kw">def</span> <span class="tok-fn">perceptron_or</span>(x1, x2): <span class="tok-cmt"># OR용</span>

<span class="tok-cmt"># ⚠️ 같은 이름을 두 번 쓰면 나중 것이 앞 것을 덮어써요!</span>
<span class="tok-cmt"># 함수 이름 규칙: 소문자 + 언더바(_)</span></code></pre>

<div class="summary-box">
  <h3>✅ DL02 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">AND</div><div class="si-val">둘 다 1이어야 합격 / b = -0.7 (강한 억제)</div></div>
    <div class="summary-item"><div class="si-key">OR</div><div class="si-val">하나만 1이어도 합격 / b = -0.2 (약한 억제)</div></div>
    <div class="summary-item"><div class="si-key">w는 동일</div><div class="si-val">가중치 같아도 b 하나로 AND/OR 결정!</div></div>
    <div class="summary-item"><div class="si-key">편향(b)</div><div class="si-val">얼마나 엄격하게 판단할지 결정하는 값</div></div>
  </div>
</div>
`;
