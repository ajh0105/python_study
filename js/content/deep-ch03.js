const DEEP03_CONTENT = `
<h1>
  <div class="chapter-tag">DL 03</div><br/>
  멀티 퍼셉트론 & 실제 학습 (deep03.py)
</h1>

<h2>🚧 단일 퍼셉트론의 한계 - XOR 문제</h2>

<p>단일 퍼셉트론으로 <strong>절대 해결 못하는 문제</strong>가 있어요. 바로 XOR 연산이에요.</p>

<table>
  <tr><th>x1</th><th>x2</th><th>XOR 결과</th><th>의미</th></tr>
  <tr><td>0</td><td>0</td><td>0</td><td>둘 다 같음</td></tr>
  <tr><td>0</td><td>1</td><td>1</td><td>서로 다름</td></tr>
  <tr><td>1</td><td>0</td><td>1</td><td>서로 다름</td></tr>
  <tr><td>1</td><td>1</td><td>0</td><td>둘 다 같음</td></tr>
</table>

<div class="callout danger">
  <div class="callout-title">왜 단일 퍼셉트론으로 안 되나?</div>
  단일 퍼셉트론은 <strong>직선 하나</strong>밖에 못 그어요.<br/>
  XOR의 0과 1은 직선 하나로 절대 나눌 수 없어요! (선형 분리 불가능)
</div>

<h2>💡 해결책 - 멀티 퍼셉트론</h2>
<pre><code><span class="tok-cmt">XOR = NAND + OR → AND 순서로 3개 연결</span>

         [NAND] → s1 ─┐
x1,x2 ──<              ├→ [AND] → y(결과)
         [OR]   → s2 ─┘

입력층       은닉층          출력층</code></pre>

<pre><code><span class="tok-kw">def</span> <span class="tok-fn">nand</span>(x1, x2):
    w1=-<span class="tok-num">0.5</span>; w2=-<span class="tok-num">0.5</span>; b=<span class="tok-num">0.7</span>   <span class="tok-cmt"># AND의 부호 반대!</span>
    <span class="tok-kw">return</span> <span class="tok-num">1</span> <span class="tok-kw">if</span> (x1*w1)+(x2*w2)+b >= <span class="tok-num">0</span> <span class="tok-kw">else</span> <span class="tok-num">0</span>

<span class="tok-kw">def</span> <span class="tok-fn">or_gate</span>(x1, x2):
    w1=<span class="tok-num">0.5</span>; w2=<span class="tok-num">0.5</span>; b=-<span class="tok-num">0.2</span>
    <span class="tok-kw">return</span> <span class="tok-num">1</span> <span class="tok-kw">if</span> (x1*w1)+(x2*w2)+b >= <span class="tok-num">0</span> <span class="tok-kw">else</span> <span class="tok-num">0</span>

<span class="tok-kw">def</span> <span class="tok-fn">and_gate</span>(x1, x2):
    w1=<span class="tok-num">0.5</span>; w2=<span class="tok-num">0.5</span>; b=-<span class="tok-num">0.7</span>
    <span class="tok-kw">return</span> <span class="tok-num">1</span> <span class="tok-kw">if</span> (x1*w1)+(x2*w2)+b >= <span class="tok-num">0</span> <span class="tok-kw">else</span> <span class="tok-num">0</span>

<span class="tok-kw">def</span> <span class="tok-fn">xor</span>(x1, x2):
    s1 = <span class="tok-fn">nand</span>(x1, x2)     <span class="tok-cmt"># 1층 은닉층</span>
    s2 = <span class="tok-fn">or_gate</span>(x1, x2)  <span class="tok-cmt"># 1층 은닉층</span>
    y  = <span class="tok-fn">and_gate</span>(s1, s2)  <span class="tok-cmt"># 2층 출력층</span>
    <span class="tok-kw">return</span> y</code></pre>

<hr/>
<h2>🚀 진짜 딥러닝 - 스스로 학습하는 코드 (deep03.py)</h2>

<div class="callout info">
  <div class="callout-title">이전 코드 vs 이번 코드</div>
  이전: 가중치를 <strong>사람이 직접 설정</strong> (w1 = 0.5)<br/>
  이번: 가중치를 <strong>컴퓨터가 스스로 학습</strong>해서 찾아내요!
</div>

<h3>전체 학습 흐름</h3>
<pre><code><span class="tok-cmt">1. 랜덤 가중치로 시작
2. 예측 (순전파)
3. 얼마나 틀렸는지 계산 (손실함수)
4. 거꾸로 계산 (역전파)
5. 가중치 조금 수정 (경사하강법)
6. 5000번 반복 → 점점 정확해짐!</span></code></pre>

<h3>1단계 - 데이터 준비</h3>
<pre><code><span class="tok-kw">import</span> numpy <span class="tok-kw">as</span> np

X = np.<span class="tok-fn">array</span>([[<span class="tok-num">0</span>,<span class="tok-num">0</span>],[<span class="tok-num">0</span>,<span class="tok-num">1</span>],[<span class="tok-num">1</span>,<span class="tok-num">0</span>],[<span class="tok-num">1</span>,<span class="tok-num">1</span>]])  <span class="tok-cmt"># 문제지</span>
y = np.<span class="tok-fn">array</span>([[<span class="tok-num">0</span>],[<span class="tok-num">0</span>],[<span class="tok-num">0</span>],[<span class="tok-num">1</span>]])            <span class="tok-cmt"># 정답지 (AND)</span>
<span class="tok-cmt"># y를 [0,1,1,0]으로 바꾸면 XOR 학습!</span></code></pre>

<h3>2단계 - 가중치 초기화</h3>
<pre><code>np.random.<span class="tok-fn">seed</span>(<span class="tok-num">0</span>)         <span class="tok-cmt"># 랜덤 고정 (실행마다 같은 결과)</span>
W1 = np.random.<span class="tok-fn">randn</span>(<span class="tok-num">2</span>, <span class="tok-num">2</span>)  <span class="tok-cmt"># 입력2개 → 은닉2개</span>
b1 = np.<span class="tok-fn">zeros</span>((<span class="tok-num">1</span>, <span class="tok-num">2</span>))
W2 = np.random.<span class="tok-fn">randn</span>(<span class="tok-num">2</span>, <span class="tok-num">1</span>)  <span class="tok-cmt"># 은닉2개 → 출력1개</span>
b2 = np.<span class="tok-fn">zeros</span>((<span class="tok-num">1</span>, <span class="tok-num">1</span>))</code></pre>

<h3>3단계 - 활성화 함수 (Sigmoid)</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">sigmoid</span>(x):
    <span class="tok-kw">return</span> <span class="tok-num">1</span> / (<span class="tok-num">1</span> + np.<span class="tok-fn">exp</span>(-x))
<span class="tok-cmt"># 결과를 0~1 사이 부드러운 값으로 변환
# 이전: if >= 0 → 0 또는 1 (딱딱)
# 지금: sigmoid → 0.1, 0.7 같은 소수 (부드러움!)</span>

<span class="tok-kw">def</span> <span class="tok-fn">sigmoid_derivative</span>(x):
    <span class="tok-kw">return</span> x * (<span class="tok-num">1</span> - x)    <span class="tok-cmt"># 역전파용 미분값</span></code></pre>

<h3>4단계 - 학습 반복 (핵심!)</h3>
<pre><code>learning_rate = <span class="tok-num">0.1</span>   <span class="tok-cmt"># 한 번에 수정하는 양 (보통 10%)</span>
epochs = <span class="tok-num">5000</span>         <span class="tok-cmt"># 5000번 반복</span>

<span class="tok-kw">for</span> epoch <span class="tok-kw">in</span> <span class="tok-fn">range</span>(epochs):

    <span class="tok-cmt"># 5. 순전파 (앞으로 계산 = 예측)</span>
    z1 = np.<span class="tok-fn">dot</span>(X, W1) + b1   <span class="tok-cmt"># 행렬 곱!</span>
    a1 = <span class="tok-fn">sigmoid</span>(z1)
    z2 = np.<span class="tok-fn">dot</span>(a1, W2) + b2
    a2 = <span class="tok-fn">sigmoid</span>(z2)          <span class="tok-cmt"># 최종 예측값</span>

    <span class="tok-cmt"># 6. 손실함수 (얼마나 틀렸나?)</span>
    loss = np.<span class="tok-fn">mean</span>((y - a2) ** <span class="tok-num">2</span>)  <span class="tok-cmt"># MSE (평균 제곱 오차)</span>

    <span class="tok-cmt"># 7. 역전파 (거꾸로 = 검산)</span>
    d_a2 = (a2 - y)
    d_z2 = d_a2 * <span class="tok-fn">sigmoid_derivative</span>(a2)
    d_a1 = np.<span class="tok-fn">dot</span>(d_z2, W2.T)
    d_z1 = d_a1 * <span class="tok-fn">sigmoid_derivative</span>(a1)

    <span class="tok-cmt"># 8. 기울기 계산</span>
    d_W2 = np.<span class="tok-fn">dot</span>(a1.T, d_z2)
    d_b2 = np.<span class="tok-fn">sum</span>(d_z2, axis=<span class="tok-num">0</span>, keepdims=<span class="tok-kw">True</span>)
    d_W1 = np.<span class="tok-fn">dot</span>(X.T, d_z1)
    d_b1 = np.<span class="tok-fn">sum</span>(d_z1, axis=<span class="tok-num">0</span>, keepdims=<span class="tok-kw">True</span>)

    <span class="tok-cmt"># 9. 경사하강법 (가중치 업데이트)</span>
    W2 -= learning_rate * d_W2
    b2 -= learning_rate * d_b2
    W1 -= learning_rate * d_W1
    b1 -= learning_rate * d_b1

    <span class="tok-kw">if</span> epoch % <span class="tok-num">500</span> == <span class="tok-num">0</span>:   <span class="tok-cmt"># 500번마다 출력</span>
        <span class="tok-fn">print</span>(<span class="tok-str">f"[Epoch </span><span class="tok-op">{</span>epoch<span class="tok-op">}</span><span class="tok-str">] Loss: </span><span class="tok-op">{</span>loss<span class="tok-op">}</span><span class="tok-str">"</span>)</code></pre>

<h2>📊 각 단계 설명</h2>
<table>
  <tr><th>단계</th><th>이름</th><th>역할</th></tr>
  <tr><td>5</td><td>순전파</td><td>입력 → 출력으로 앞으로 계산 (예측)</td></tr>
  <tr><td>6</td><td>손실함수(MSE)</td><td>예측이 얼마나 틀렸는지 숫자로 표현</td></tr>
  <tr><td>7</td><td>역전파</td><td>출력 → 입력으로 거꾸로 계산 (검산)</td></tr>
  <tr><td>8</td><td>기울기 계산</td><td>각 가중치를 얼마나 수정할지 계산</td></tr>
  <tr><td>9</td><td>경사하강법</td><td>가중치를 실제로 조금씩 수정</td></tr>
</table>

<h2>🎯 딥러닝 vs 딥 = 층이 깊다!</h2>
<pre><code><span class="tok-cmt">퍼셉트론 1개
      ↓
멀티 퍼셉트론 (2~3층)
      ↓
은닉층 수십~수백 개
      ↓
딥러닝 (Deep Learning) = 층이 깊다!</span></code></pre>

<div class="callout success">
  <div class="callout-title">🎓 한 줄 요약</div>
  이 코드는 컴퓨터가 <strong>"예측 → 확인 → 수정"</strong>을 5000번 반복해서<br/>
  <strong>스스로 정답을 찾아가는</strong> 코드예요. 이게 바로 딥러닝의 본질!
</div>

<div class="summary-box">
  <h3>✅ DL03 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">멀티 퍼셉트론</div><div class="si-val">퍼셉트론을 여러 층으로 연결</div></div>
    <div class="summary-item"><div class="si-key">은닉층</div><div class="si-val">입력층과 출력층 사이의 중간 계산</div></div>
    <div class="summary-item"><div class="si-key">Sigmoid</div><div class="si-val">결과를 0~1 사이 부드러운 값으로</div></div>
    <div class="summary-item"><div class="si-key">손실함수(MSE)</div><div class="si-val">얼마나 틀렸는지 측정</div></div>
    <div class="summary-item"><div class="si-key">역전파</div><div class="si-val">출력 → 입력으로 오차 거꾸로 전달</div></div>
    <div class="summary-item"><div class="si-key">경사하강법</div><div class="si-val">loss가 줄도록 가중치 조금씩 수정</div></div>
    <div class="summary-item"><div class="si-key">learning_rate</div><div class="si-val">한 번에 수정하는 양 (보통 0.1)</div></div>
    <div class="summary-item"><div class="si-key">epoch</div><div class="si-val">전체 데이터로 학습하는 횟수</div></div>
  </div>
</div>
`;
