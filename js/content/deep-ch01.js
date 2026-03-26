const DEEP01_CONTENT = `
<h1>
  <div class="chapter-tag">DL 01</div><br/>
  퍼셉트론 기초 - 🍔 햄버거를 먹을까 말까?
</h1>

<h2>🧠 퍼셉트론이 뭔가요?</h2>
<p>사람의 뇌에 있는 <strong>뉴런(신경세포)</strong>을 흉내낸 것이에요. 뉴런은 여러 신호를 받아서 일정 기준 이상이면 "반응", 이하면 "무반응"을 해요. 퍼셉트론도 똑같이 여러 입력값을 받아서 <strong>0 또는 1</strong>을 출력해요.</p>

<h2>📊 햄버거 퍼셉트론 수학 공식</h2>
<pre><code><span class="tok-cmt"># 독립 변수 3가지 → 먹을지 안먹을지 결정</span>
<span class="tok-cmt"># x1 = 배고픔,  x2 = 돈,  x3 = 다이어트 여부</span>

<span class="tok-cmt"># y = x1×w1 + x2×w2 + x3×w3 + b</span>
<span class="tok-cmt"># y >= 0 : 먹는다 (1)</span>
<span class="tok-cmt"># y  < 0 : 안먹는다 (0)</span></code></pre>

<table>
  <tr><th>기호</th><th>이름</th><th>역할</th></tr>
  <tr><td><code>x1, x2, x3</code></td><td>입력값 (Input)</td><td>배고픔, 돈, 다이어트 여부</td></tr>
  <tr><td><code>w1, w2, w3</code></td><td>가중치 (Weight)</td><td>각 요소가 얼마나 중요한지</td></tr>
  <tr><td><code>b</code></td><td>편향 (Bias)</td><td>기본적인 억제/촉진 성향</td></tr>
  <tr><td><code>y</code></td><td>출력값 (Output)</td><td>먹을지 말지 최종 결과</td></tr>
</table>

<h2>🔍 코드 완전 해부</h2>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">eat_hamburger</span>(x1, x2, x3):
    <span class="tok-cmt"># 가중치 (직접 설정)</span>
    w1 = <span class="tok-num">0.6</span>    <span class="tok-cmt"># 배고픈 정도 (양수 = 먹는 쪽)</span>
    w2 = <span class="tok-num">0.4</span>    <span class="tok-cmt"># 돈의 유무 (양수 = 먹는 쪽)</span>
    w3 = -<span class="tok-num">0.8</span>   <span class="tok-cmt"># 다이어트 억제력 (음수 = 먹지 않는 쪽)</span>
    b  = -<span class="tok-num">0.5</span>   <span class="tok-cmt"># 편향 (기본 성향: 안 먹는 쪽)</span>

    result = (x1 * w1) + (x2 * w2) + (x3 * w3) + b

    <span class="tok-kw">if</span> result >= <span class="tok-num">0</span>:
        <span class="tok-kw">return</span> <span class="tok-num">1</span>    <span class="tok-cmt"># 먹는다</span>
    <span class="tok-kw">else</span>:
        <span class="tok-kw">return</span> <span class="tok-num">0</span>    <span class="tok-cmt"># 안먹는다</span></code></pre>

<h2>🧮 모든 경우 직접 계산</h2>
<table>
  <tr><th>배고픔</th><th>돈</th><th>다이어트</th><th>계산</th><th>결과</th></tr>
  <tr><td>1</td><td>1</td><td>1</td><td>0.6+0.4-0.8-0.5 = <strong>-0.3</strong></td><td>0 (안먹음)</td></tr>
  <tr><td>1</td><td>1</td><td>0</td><td>0.6+0.4+0-0.5 = <strong>0.5</strong></td><td>1 (먹음) 🍔</td></tr>
  <tr><td>1</td><td>0</td><td>0</td><td>0.6+0+0-0.5 = <strong>0.1</strong></td><td>1 (먹음) 🍔</td></tr>
  <tr><td>1</td><td>0</td><td>1</td><td>0.6+0-0.8-0.5 = <strong>-0.7</strong></td><td>0 (안먹음)</td></tr>
  <tr><td>0</td><td>1</td><td>0</td><td>0+0.4+0-0.5 = <strong>-0.1</strong></td><td>0 (안먹음)</td></tr>
</table>

<h2>💡 가중치 vs 입력값 차이</h2>
<div class="callout info">
  <div class="callout-title">핵심 개념</div>
  <strong>x (입력값)</strong> = "어떤 상황인지" 알려줌 → 함수 호출마다 바뀜<br/>
  <strong>w (가중치)</strong> = "그게 얼마나 중요한지" 결정 → 코드 안에 고정
</div>

<pre><code><span class="tok-cmt"># x1이 0이면 w1이 아무리 커도 결과에 영향 없음!</span>
x1 * w1 = <span class="tok-num">0</span> * <span class="tok-num">0.6</span> = <span class="tok-num">0</span>   <span class="tok-cmt"># ← 스위치가 꺼져 있으면 세기는 의미없음</span>
x1 * w1 = <span class="tok-num">1</span> * <span class="tok-num">0.6</span> = <span class="tok-num">0.6</span> <span class="tok-cmt"># ← 스위치가 켜져야 가중치가 작동!</span></code></pre>

<h2>🏗️ 딥러닝과의 연결고리</h2>
<pre><code><span class="tok-cmt">퍼셉트론 1개
      ↓
여러 개 연결 → 신경망 (Neural Network)
      ↓
신경망을 여러 층 → 딥러닝 (Deep Learning)</span></code></pre>

<div class="callout success">
  <div class="callout-title">🎯 핵심</div>
  지금 이 코드에서 가중치(w)는 <strong>사람이 직접 설정</strong>했어요.<br/>
  실제 딥러닝은 이 가중치를 <strong>컴퓨터가 스스로 학습</strong>해서 찾아내요. 그게 바로 "학습(Training)"!
</div>

<div class="summary-box">
  <h3>✅ DL01 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">퍼셉트론</div><div class="si-val">딥러닝의 가장 기본 단위, 뉴런을 흉내냄</div></div>
    <div class="summary-item"><div class="si-key">가중치(w)</div><div class="si-val">각 입력이 결과에 얼마나 영향을 주는지</div></div>
    <div class="summary-item"><div class="si-key">편향(b)</div><div class="si-val">기본적인 성향값</div></div>
    <div class="summary-item"><div class="si-key">활성화 함수</div><div class="si-val">결과를 0 또는 1로 결정하는 관문</div></div>
    <div class="summary-item"><div class="si-key">양수 가중치</div><div class="si-val">결과를 1 쪽으로 밀어줌</div></div>
    <div class="summary-item"><div class="si-key">음수 가중치</div><div class="si-val">결과를 0 쪽으로 억제함</div></div>
  </div>
</div>
`;
