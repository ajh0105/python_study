const CH02_CONTENT = `
<h1>
  <div class="chapter-tag">CH 02</div><br/>
  변수 · 자료형 · 입출력
</h1>

<h2>📦 변수 (Variable)</h2>

<h3>= 는 수학의 등호가 아니에요!</h3>
<p>파이썬에서 <code>=</code>는 <strong>"오른쪽 값을 왼쪽 변수에 저장해라"</strong>는 할당(Assignment) 연산자예요.</p>
<pre><code>a = <span class="tok-num">10</span>   <span class="tok-cmt"># "10이라는 값을 a라는 상자에 넣어라"</span>
b = <span class="tok-num">10</span>

<span class="tok-fn">print</span>(<span class="tok-fn">id</span>(a))  <span class="tok-cmt"># a의 메모리 주소 출력</span>
<span class="tok-fn">print</span>(<span class="tok-fn">id</span>(b))  <span class="tok-cmt"># 같은 값이면 같은 주소! (파이썬 메모리 절약)</span></code></pre>

<h3>변수 이름 규칙</h3>
<table>
  <tr><th>구분</th><th>예시</th></tr>
  <tr><td>✅ 가능 (스네이크)</td><td><code>my_name</code>, <code>user_age</code></td></tr>
  <tr><td>✅ 가능 (카멜)</td><td><code>myName</code>, <code>userAge</code></td></tr>
  <tr><td>❌ 불가 (공백)</td><td><code>my name</code></td></tr>
  <tr><td>❌ 불가 (숫자시작)</td><td><code>2abc</code></td></tr>
  <tr><td>❌ 불가 (예약어)</td><td><code>if</code>, <code>for</code>, <code>class</code></td></tr>
</table>

<h3>여러 변수 한 번에 할당</h3>
<pre><code>a, b, c = <span class="tok-num">100</span>, <span class="tok-num">200</span>, <span class="tok-num">150</span>   <span class="tok-cmt"># 한 줄에 세 변수 할당</span>

<span class="tok-cmt"># 값 교환 (파이썬만의 특기!)</span>
d, e = <span class="tok-num">300</span>, <span class="tok-num">500</span>
d, e = e, d   <span class="tok-cmt"># d=500, e=300</span>

<span class="tok-cmt"># 같은 값 동시 할당</span>
f = g = h = <span class="tok-num">100</span>

<span class="tok-cmt"># 변수 삭제</span>
<span class="tok-kw">del</span> a</code></pre>

<hr/>

<h2>🔢 숫자형 (Number)</h2>
<pre><code>a = <span class="tok-num">100</span>         <span class="tok-cmt"># 정수 (int)</span>
b = <span class="tok-num">3.14</span>        <span class="tok-cmt"># 실수 (float)</span>
c = <span class="tok-num">2</span> + <span class="tok-num">3</span>j      <span class="tok-cmt"># 복소수 (complex)</span>

binary_num = <span class="tok-num">0b1010</span>   <span class="tok-cmt"># 2진수 (0b)</span>
octal_num  = <span class="tok-num">0o12</span>    <span class="tok-cmt"># 8진수 (0o)</span>
hex_num    = <span class="tok-num">0xA</span>     <span class="tok-cmt"># 16진수 (0x)</span>

big_num   = <span class="tok-num">1.2345678e19</span>  <span class="tok-cmt"># 지수 표현 (아주 큰 수)</span>
small_num = <span class="tok-num">5e-4</span>         <span class="tok-cmt"># 0.0005</span></code></pre>

<h3>산술 연산자</h3>
<pre><code>a, b = <span class="tok-num">10</span>, <span class="tok-num">3</span>
<span class="tok-fn">print</span>(a + b)   <span class="tok-cmt"># 13  더하기</span>
<span class="tok-fn">print</span>(a - b)   <span class="tok-cmt"># 7   빼기</span>
<span class="tok-fn">print</span>(a * b)   <span class="tok-cmt"># 30  곱하기</span>
<span class="tok-fn">print</span>(a / b)   <span class="tok-cmt"># 3.333... 나누기</span>
<span class="tok-fn">print</span>(a % b)   <span class="tok-cmt"># 1   나머지 ★</span>
<span class="tok-fn">print</span>(a // b)  <span class="tok-cmt"># 3   몫 ★</span>
<span class="tok-fn">print</span>(a ** b)  <span class="tok-cmt"># 1000 거듭제곱(10³) ★</span></code></pre>

<h3>수학 함수</h3>
<pre><code><span class="tok-fn">print</span>(<span class="tok-fn">abs</span>(-<span class="tok-num">10</span>))            <span class="tok-cmt"># 10  절대값</span>
<span class="tok-fn">print</span>(<span class="tok-fn">round</span>(<span class="tok-num">3.141592</span>, <span class="tok-num">2</span>)) <span class="tok-cmt"># 3.14 반올림</span>
<span class="tok-fn">print</span>(<span class="tok-fn">max</span>(<span class="tok-num">10</span>,<span class="tok-num">20</span>,<span class="tok-num">30</span>))        <span class="tok-cmt"># 30  최대값</span>

<span class="tok-kw">import</span> math, random
<span class="tok-fn">print</span>(math.<span class="tok-fn">sqrt</span>(<span class="tok-num">16</span>))       <span class="tok-cmt"># 4.0 제곱근</span>
<span class="tok-fn">print</span>(random.<span class="tok-fn">randint</span>(<span class="tok-num">1</span>,<span class="tok-num">45</span>)) <span class="tok-cmt"># 로또 번호!</span></code></pre>

<hr/>

<h2>✅ 논리형 (Boolean)</h2>
<pre><code>x = <span class="tok-kw">True</span>
y = <span class="tok-kw">False</span>

<span class="tok-cmt"># 비교 연산 (결과가 항상 True / False)</span>
<span class="tok-fn">print</span>(<span class="tok-num">10</span> == <span class="tok-num">20</span>)   <span class="tok-cmt"># False</span>
<span class="tok-fn">print</span>(<span class="tok-num">10</span> != <span class="tok-num">20</span>)   <span class="tok-cmt"># True</span>
<span class="tok-fn">print</span>(<span class="tok-num">10</span> &lt; <span class="tok-num">20</span>)    <span class="tok-cmt"># True</span>

<span class="tok-cmt"># 논리 연산</span>
<span class="tok-fn">print</span>(<span class="tok-kw">True</span> <span class="tok-kw">and</span> <span class="tok-kw">False</span>)  <span class="tok-cmt"># False</span>
<span class="tok-fn">print</span>(<span class="tok-kw">True</span> <span class="tok-kw">or</span> <span class="tok-kw">False</span>)   <span class="tok-cmt"># True</span>
<span class="tok-fn">print</span>(<span class="tok-kw">not</span> <span class="tok-kw">True</span>)         <span class="tok-cmt"># False</span>

<span class="tok-cmt"># True=1, False=0 으로도 쓰임!</span>
<span class="tok-fn">print</span>(<span class="tok-kw">True</span> + <span class="tok-num">1</span>)    <span class="tok-cmt"># 2</span>
<span class="tok-fn">print</span>(<span class="tok-kw">False</span> * <span class="tok-num">4</span>)   <span class="tok-cmt"># 0</span></code></pre>

<div class="callout info">
  <div class="callout-title">💡 Falsy 값들</div>
  <code>0</code>, <code>""</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>None</code> → 전부 <strong>False</strong>로 취급!
</div>

<hr/>

<h2>📝 문자열 (String)</h2>
<pre><code>text = <span class="tok-str">"Hello Python~!"</span>
<span class="tok-cmt">#인덱스: 0 1 2 3 4 5 6 7 8 9 ...</span>

<span class="tok-fn">print</span>(<span class="tok-fn">len</span>(text))     <span class="tok-cmt"># 14  글자 수</span>
<span class="tok-fn">print</span>(text[<span class="tok-num">0</span>])      <span class="tok-cmt"># H   첫 번째 (0번!)</span>
<span class="tok-fn">print</span>(text[-<span class="tok-num">1</span>])     <span class="tok-cmt"># !   마지막</span>
<span class="tok-fn">print</span>(text[<span class="tok-num">1</span>:<span class="tok-num">4</span>])    <span class="tok-cmt"># ell 1~3번</span>
<span class="tok-fn">print</span>(text[::-<span class="tok-num">1</span>])   <span class="tok-cmt"># 거꾸로!</span>
<span class="tok-fn">print</span>(<span class="tok-str">"♥"</span>*<span class="tok-num">5</span>)        <span class="tok-cmt"># ♥♥♥♥♥</span></code></pre>

<hr/>

<h2>⌨️ 입력 (Input)</h2>
<pre><code>name = <span class="tok-fn">input</span>(<span class="tok-str">"이름을 입력하세요: "</span>)
<span class="tok-fn">print</span>(<span class="tok-str">f"안녕하세요 </span><span class="tok-op">{</span>name<span class="tok-op">}</span><span class="tok-str">님!"</span>)

<span class="tok-cmt"># input()은 항상 문자열! 숫자로 쓰려면 변환 필수</span>
year = <span class="tok-fn">int</span>(<span class="tok-fn">input</span>(<span class="tok-str">"출생년도: "</span>))
age  = <span class="tok-num">2026</span> - year + <span class="tok-num">1</span>
<span class="tok-fn">print</span>(<span class="tok-str">f"올해 나이: </span><span class="tok-op">{</span>age<span class="tok-op">}</span><span class="tok-str">살"</span>)</code></pre>

<div class="callout">
  <div class="callout-title">🎯 f-string (가장 많이 쓰는 출력 방식)</div>
  <pre style="background:transparent;border:none;padding:0;margin:8px 0 0"><code>name = <span class="tok-str">"홍길동"</span>; age = <span class="tok-num">39</span>; pi = <span class="tok-num">3.141592</span>
<span class="tok-fn">print</span>(<span class="tok-str">f"이름: </span><span class="tok-op">{</span>name<span class="tok-op">}</span><span class="tok-str">, 나이: </span><span class="tok-op">{</span>age<span class="tok-op">}</span><span class="tok-str">"</span>)   <span class="tok-cmt"># 이름: 홍길동, 나이: 39</span>
<span class="tok-fn">print</span>(<span class="tok-str">f"원주율: </span><span class="tok-op">{</span>pi:<span class="tok-num">.2f</span><span class="tok-op">}</span><span class="tok-str">"</span>)         <span class="tok-cmt"># 원주율: 3.14</span></code></pre>
</div>

<div class="summary-box">
  <h3>✅ CH02 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">= (할당)</div><div class="si-val">오른쪽 값을 왼쪽에 저장</div></div>
    <div class="summary-item"><div class="si-key">%, //, **</div><div class="si-val">나머지, 몫, 거듭제곱</div></div>
    <div class="summary-item"><div class="si-key">인덱스 0부터</div><div class="si-val">첫 번째가 1번이 아닌 0번!</div></div>
    <div class="summary-item"><div class="si-key">input()</div><div class="si-val">항상 문자열 → int() 변환 필수</div></div>
    <div class="summary-item"><div class="si-key">f-string</div><div class="si-val">f"값: {변수}" 형태</div></div>
    <div class="summary-item"><div class="si-key">Falsy</div><div class="si-val">0, "", [], None → False</div></div>
  </div>
</div>
`;
