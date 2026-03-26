const CH04_CONTENT = `
<h1>
  <div class="chapter-tag">CH 04</div><br/>
  연산자 · 조건문 · 반복문 · 내포문
</h1>

<h2>⚡ 연산자 (Operator)</h2>

<h3>할당 연산자</h3>
<pre><code>a = <span class="tok-num">10</span>
a += <span class="tok-num">5</span>    <span class="tok-cmt"># a = a + 5  → 15</span>
a -= <span class="tok-num">3</span>    <span class="tok-cmt"># a = a - 3  → 12</span>
a *= <span class="tok-num">2</span>    <span class="tok-cmt"># a = a * 2  → 24</span>
a /= <span class="tok-num">4</span>    <span class="tok-cmt"># a = a / 4  → 6.0</span>
a **= <span class="tok-num">3</span>   <span class="tok-cmt"># a = a ** 3 → 216</span>
a %= <span class="tok-num">4</span>    <span class="tok-cmt"># a = a % 4  → 0</span></code></pre>

<h3>멤버십 연산자 (in, not in)</h3>
<pre><code>numbers = [<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>]
<span class="tok-fn">print</span>(<span class="tok-num">20</span> <span class="tok-kw">in</span> numbers)      <span class="tok-cmt"># True</span>
<span class="tok-fn">print</span>(<span class="tok-num">5</span> <span class="tok-kw">not in</span> numbers)   <span class="tok-cmt"># True</span></code></pre>

<h3>식별 연산자 (is, is not)</h3>
<pre><code>a = [<span class="tok-num">3</span>, <span class="tok-num">4</span>, <span class="tok-num">5</span>]
c = [<span class="tok-num">3</span>, <span class="tok-num">4</span>, <span class="tok-num">5</span>]

<span class="tok-fn">print</span>(a == c)   <span class="tok-cmt"># True  (값이 같냐?)</span>
<span class="tok-fn">print</span>(a <span class="tok-kw">is</span> c)   <span class="tok-cmt"># False (같은 객체냐? 주소가 다름!)</span></code></pre>

<h3>삼항 연산자 (한 줄 if)</h3>
<pre><code>x, y = <span class="tok-num">10</span>, <span class="tok-num">20</span>
max_value = x <span class="tok-kw">if</span> x > y <span class="tok-kw">else</span> y   <span class="tok-cmt"># → 20</span>
grade = <span class="tok-str">"합격"</span> <span class="tok-kw">if</span> score >= <span class="tok-num">60</span> <span class="tok-kw">else</span> <span class="tok-str">"불합격"</span></code></pre>

<hr/>
<h2>🔀 조건문 (Condition)</h2>

<h3>if / elif / else</h3>
<pre><code>score = <span class="tok-num">82</span>
<span class="tok-kw">if</span> score >= <span class="tok-num">90</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"A"</span>)
<span class="tok-kw">elif</span> score >= <span class="tok-num">80</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"B"</span>)   <span class="tok-cmt"># ← 여기서 멈춤! 아래는 검사 안 함</span>
<span class="tok-kw">elif</span> score >= <span class="tok-num">70</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"C"</span>)
<span class="tok-kw">else</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"F"</span>)</code></pre>

<div class="callout">
  <div class="callout-title">⚠️ 중요</div>
  위에서부터 순서대로 검사하고, <strong>처음 맞는 조건에서 멈춰요!</strong>
</div>

<h3>and / or / not 조합</h3>
<pre><code>age = <span class="tok-num">20</span>; is_student = <span class="tok-kw">True</span>

<span class="tok-kw">if</span> age >= <span class="tok-num">18</span> <span class="tok-kw">and</span> is_student:
    <span class="tok-fn">print</span>(<span class="tok-str">"성인 학생"</span>)

<span class="tok-kw">if</span> score &lt;= <span class="tok-num">59</span> <span class="tok-kw">or not</span>(is_student):
    <span class="tok-fn">print</span>(<span class="tok-str">"보강 대상"</span>)</code></pre>

<h3>match ~ case (Python 3.10+)</h3>
<pre><code>grade = <span class="tok-str">"B"</span>
<span class="tok-kw">match</span> grade:
    <span class="tok-kw">case</span> <span class="tok-str">"A"</span>:
        <span class="tok-fn">print</span>(<span class="tok-str">"최고의 점수"</span>)
    <span class="tok-kw">case</span> <span class="tok-str">"B"</span>:
        <span class="tok-fn">print</span>(<span class="tok-str">"좋은 점수"</span>)   <span class="tok-cmt"># ← 여기 실행</span>
    <span class="tok-kw">case</span> _:             <span class="tok-cmt"># ← 나머지 전부 (else 역할)</span>
        <span class="tok-fn">print</span>(<span class="tok-str">"다시 노력!"</span>)</code></pre>

<hr/>
<h2>🔁 반복문 (Loop)</h2>

<h3>for 문</h3>
<pre><code><span class="tok-cmt"># 리스트 순회</span>
<span class="tok-kw">for</span> fruit <span class="tok-kw">in</span> [<span class="tok-str">"apple"</span>, <span class="tok-str">"banana"</span>]:
    <span class="tok-fn">print</span>(fruit)

<span class="tok-cmt"># range() 활용</span>
<span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">3</span>):      <span class="tok-cmt"># 0, 1, 2</span>
    <span class="tok-fn">print</span>(i)
<span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">1</span>, <span class="tok-num">4</span>):   <span class="tok-cmt"># 1, 2, 3</span>
    <span class="tok-fn">print</span>(i)
<span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">0</span>, <span class="tok-num">10</span>, <span class="tok-num">2</span>): <span class="tok-cmt"># 0,2,4,6,8</span>
    <span class="tok-fn">print</span>(i)

<span class="tok-cmt"># enumerate: 인덱스 + 값</span>
<span class="tok-kw">for</span> idx, color <span class="tok-kw">in</span> <span class="tok-fn">enumerate</span>([<span class="tok-str">"red"</span>,<span class="tok-str">"blue"</span>]):
    <span class="tok-fn">print</span>(idx, color)  <span class="tok-cmt"># 0 red / 1 blue</span></code></pre>

<h3>중첩 for 문 (구구단)</h3>
<pre><code><span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">1</span>, <span class="tok-num">10</span>):
    <span class="tok-kw">for</span> j <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">2</span>, <span class="tok-num">10</span>):
        <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>j<span class="tok-op">}</span><span class="tok-str">×</span><span class="tok-op">{</span>i<span class="tok-op">}</span><span class="tok-str">=</span><span class="tok-op">{</span>i*j<span class="tok-op">}</span><span class="tok-str">"</span>, end=<span class="tok-str">"\\t"</span>)</code></pre>

<h3>while 문</h3>
<pre><code>i = <span class="tok-num">0</span>
<span class="tok-kw">while</span> i &lt;= <span class="tok-num">10</span>:
    <span class="tok-fn">print</span>(i)
    i += <span class="tok-num">2</span>        <span class="tok-cmt"># ← 증감식 없으면 무한루프!</span>

<span class="tok-cmt"># 비밀번호 확인</span>
<span class="tok-kw">while</span> in_data != real_password:
    in_data = <span class="tok-fn">input</span>(<span class="tok-str">"비밀번호: "</span>)</code></pre>

<h3>break / continue</h3>
<pre><code><span class="tok-cmt"># break: 반복문 완전 탈출</span>
<span class="tok-kw">while</span> <span class="tok-kw">True</span>:
    data = <span class="tok-fn">input</span>(<span class="tok-str">"exit 입력시 종료: "</span>)
    <span class="tok-kw">if</span> data == <span class="tok-str">'exit'</span>:
        <span class="tok-kw">break</span>

<span class="tok-cmt"># continue: 이번 반복만 건너뜀</span>
<span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">10</span>):
    <span class="tok-kw">if</span> i % <span class="tok-num">2</span> == <span class="tok-num">1</span>:
        <span class="tok-kw">continue</span>   <span class="tok-cmt"># 홀수 건너뜀</span>
    <span class="tok-fn">print</span>(i)    <span class="tok-cmt"># 짝수만 출력</span></code></pre>

<hr/>
<h2>⭐ 내포문 (Comprehension)</h2>

<pre><code><span class="tok-cmt"># 기본: [표현식 for 변수 in 반복대상]</span>
numbers = [i <span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">10</span>)]

<span class="tok-cmt"># 필터링: if 조건 추가</span>
evens = [i <span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">101</span>) <span class="tok-kw">if</span> i%<span class="tok-num">2</span>==<span class="tok-num">0</span>]

<span class="tok-cmt"># 변환: if~else 조합</span>
nums = [i <span class="tok-kw">if</span> i%<span class="tok-num">2</span>==<span class="tok-num">0</span> <span class="tok-kw">else</span> i**<span class="tok-num">2</span> <span class="tok-kw">for</span> i <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">1</span>,<span class="tok-num">21</span>)]

<span class="tok-cmt"># 문자열 처리</span>
words = [<span class="tok-str">"python"</span>, <span class="tok-str">"java"</span>]
upper = [w.<span class="tok-fn">upper</span>() <span class="tok-kw">for</span> w <span class="tok-kw">in</span> words]
<span class="tok-cmt"># → ['PYTHON', 'JAVA']</span>

<span class="tok-cmt"># 2차원 → 1차원 (평탄화)</span>
matrix = [[<span class="tok-num">1</span>,<span class="tok-num">2</span>,<span class="tok-num">3</span>],[<span class="tok-num">4</span>,<span class="tok-num">5</span>,<span class="tok-num">6</span>],[<span class="tok-num">7</span>,<span class="tok-num">8</span>,<span class="tok-num">9</span>]]
flat = [col <span class="tok-kw">for</span> row <span class="tok-kw">in</span> matrix <span class="tok-kw">for</span> col <span class="tok-kw">in</span> row]
<span class="tok-cmt"># → [1, 2, 3, 4, 5, 6, 7, 8, 9]</span></code></pre>

<div class="callout info">
  <div class="callout-title">💡 내포문 조건 위치 주의!</div>
  뒤에 if → <strong>필터링</strong> (조건 맞는 것만 포함)<br/>
  앞에 if~else → <strong>변환</strong> (모두 포함하되 값을 다르게)
</div>

<div class="summary-box">
  <h3>✅ CH04 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">== vs is</div><div class="si-val">값 비교 vs 메모리(객체) 비교</div></div>
    <div class="summary-item"><div class="si-key">elif 순서</div><div class="si-val">위→아래, 처음 맞는 곳에서 멈춤</div></div>
    <div class="summary-item"><div class="si-key">break</div><div class="si-val">반복문 완전 탈출</div></div>
    <div class="summary-item"><div class="si-key">continue</div><div class="si-val">이번 반복만 건너뜀</div></div>
    <div class="summary-item"><div class="si-key">내포문</div><div class="si-val">[표현식 for 변수 in 반복대상]</div></div>
    <div class="summary-item"><div class="si-key">while 주의</div><div class="si-val">증감식 없으면 무한루프!</div></div>
  </div>
</div>
`;
