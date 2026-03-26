const CH03_CONTENT = `
<h1>
  <div class="chapter-tag">CH 03</div><br/>
  컬렉션 프레임워크
</h1>
<p>여러 개의 데이터를 담는 <strong>4가지 그릇</strong>을 배워요!</p>

<table>
  <tr><th>이름</th><th>기호</th><th>순서</th><th>중복</th><th>수정</th><th>특징</th></tr>
  <tr><td><strong>리스트</strong></td><td><code>[ ]</code></td><td>✅</td><td>✅</td><td>✅</td><td>가장 많이 씀</td></tr>
  <tr><td><strong>튜플</strong></td><td><code>( )</code></td><td>✅</td><td>✅</td><td>❌</td><td>수정 불가</td></tr>
  <tr><td><strong>셋</strong></td><td><code>{ }</code></td><td>❌</td><td>❌</td><td>✅</td><td>중복 자동 제거</td></tr>
  <tr><td><strong>딕셔너리</strong></td><td><code>{k:v}</code></td><td>✅</td><td>key❌</td><td>✅</td><td>이름표로 찾기</td></tr>
</table>

<hr/>
<h2>📋 리스트 (List)</h2>

<h3>리스트 만들기</h3>
<pre><code>nums   = [<span class="tok-num">1</span>, <span class="tok-num">2</span>, <span class="tok-num">3</span>, <span class="tok-num">4</span>, <span class="tok-num">5</span>]
words  = [<span class="tok-str">"apple"</span>, <span class="tok-str">"banana"</span>, <span class="tok-str">"cherry"</span>]
mixed  = [<span class="tok-num">1</span>, <span class="tok-str">"kim"</span>, <span class="tok-num">3.14</span>, <span class="tok-kw">True</span>]   <span class="tok-cmt"># 섞어도 OK!</span>
nested = [[<span class="tok-num">1</span>,<span class="tok-num">2</span>], [<span class="tok-num">3</span>,<span class="tok-num">4</span>]]            <span class="tok-cmt"># 2차원!</span>

data = <span class="tok-str">"Kim ki tae"</span>
char_list = <span class="tok-fn">list</span>(data)  <span class="tok-cmt"># 문자열 → 리스트</span>
<span class="tok-cmt"># → ['K','i','m',' ','k','i',' ','t','a','e']</span></code></pre>

<h3>인덱싱 & 슬라이싱</h3>
<pre><code>fruits = [<span class="tok-str">"apple"</span>,<span class="tok-str">"banana"</span>,<span class="tok-str">"cherry"</span>,<span class="tok-str">"kiwi"</span>,<span class="tok-str">"melon"</span>]
<span class="tok-cmt">#인덱스:   0        1         2        3       4</span>

<span class="tok-fn">print</span>(fruits[<span class="tok-num">0</span>])    <span class="tok-cmt"># apple  (첫 번째)</span>
<span class="tok-fn">print</span>(fruits[-<span class="tok-num">1</span>])   <span class="tok-cmt"># melon  (마지막)</span>
<span class="tok-fn">print</span>(fruits[<span class="tok-num">1</span>:<span class="tok-num">4</span>])  <span class="tok-cmt"># ['banana','cherry','kiwi']</span>
<span class="tok-fn">print</span>(fruits[:<span class="tok-num">2</span>])   <span class="tok-cmt"># ['apple','banana']</span>
<span class="tok-fn">print</span>(fruits[<span class="tok-num">3</span>:])   <span class="tok-cmt"># ['kiwi','melon']</span></code></pre>

<h3>추가 / 제거 / 정렬</h3>
<pre><code>lst = [<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>]

<span class="tok-cmt"># 추가</span>
lst.<span class="tok-fn">append</span>(<span class="tok-num">40</span>)       <span class="tok-cmt"># [10,20,30,40]  맨 끝에</span>
lst.<span class="tok-fn">insert</span>(<span class="tok-num">1</span>, <span class="tok-num">15</span>)   <span class="tok-cmt"># [10,15,20,30,40]  1번 위치에</span>
lst.<span class="tok-fn">extend</span>([<span class="tok-num">50</span>,<span class="tok-num">60</span>]) <span class="tok-cmt"># 리스트 통째로 붙이기</span>

<span class="tok-cmt"># 제거</span>
lst.<span class="tok-fn">remove</span>(<span class="tok-num">30</span>)   <span class="tok-cmt"># 값으로 제거 (없으면 오류!)</span>
lst.<span class="tok-fn">pop</span>()        <span class="tok-cmt"># 맨 끝 제거</span>
<span class="tok-kw">del</span> lst[<span class="tok-num">1</span>]       <span class="tok-cmt"># 인덱스로 제거</span>
lst.<span class="tok-fn">clear</span>()      <span class="tok-cmt"># 전체 비우기</span>

<span class="tok-cmt"># 정렬</span>
lst.<span class="tok-fn">sort</span>()               <span class="tok-cmt"># 오름차순</span>
lst.<span class="tok-fn">sort</span>(reverse=<span class="tok-kw">True</span>)   <span class="tok-cmt"># 내림차순</span>
lst.<span class="tok-fn">reverse</span>()            <span class="tok-cmt"># 현재 순서 뒤집기</span></code></pre>

<h3>집계 & 통계</h3>
<pre><code><span class="tok-fn">print</span>(<span class="tok-fn">len</span>(lst))    <span class="tok-cmt"># 개수</span>
<span class="tok-fn">print</span>(<span class="tok-fn">sum</span>(lst))    <span class="tok-cmt"># 합계</span>
<span class="tok-fn">print</span>(<span class="tok-fn">max</span>(lst))    <span class="tok-cmt"># 최대값</span>
<span class="tok-fn">print</span>(<span class="tok-fn">min</span>(lst))    <span class="tok-cmt"># 최소값</span>

<span class="tok-kw">import</span> statistics
<span class="tok-fn">print</span>(statistics.<span class="tok-fn">mean</span>(lst))    <span class="tok-cmt"># 평균</span>
<span class="tok-fn">print</span>(statistics.<span class="tok-fn">median</span>(lst))  <span class="tok-cmt"># 중간값</span>
<span class="tok-fn">print</span>(statistics.<span class="tok-fn">stdev</span>(lst))   <span class="tok-cmt"># 표준편차</span></code></pre>

<h3>⭐ 리스트 컴프리헨션 (한 줄로!)</h3>
<pre><code><span class="tok-cmt"># 기존 방식</span>
squares = []
<span class="tok-kw">for</span> x <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">5</span>):
    squares.<span class="tok-fn">append</span>(x**<span class="tok-num">2</span>)

<span class="tok-cmt"># 컴프리헨션 (같은 결과!)</span>
squares = [x**<span class="tok-num">2</span> <span class="tok-kw">for</span> x <span class="tok-kw">in</span> <span class="tok-fn">range</span>(<span class="tok-num">5</span>)]
<span class="tok-cmt"># → [0, 1, 4, 9, 16]</span></code></pre>

<hr/>
<h2>🔒 튜플 (Tuple)</h2>
<pre><code>t = (<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>)
<span class="tok-cmt"># t[0] = 100  ❌ 수정 불가!</span>

<span class="tok-cmt"># 원소 1개짜리 튜플 ← 쉼표 필수!</span>
a = (<span class="tok-num">5</span>)    <span class="tok-cmt"># int (튜플 아님!)</span>
b = (<span class="tok-num">5</span>,)   <span class="tok-cmt"># tuple ✅</span>

<span class="tok-cmt"># 언패킹</span>
a, b, c = (<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>)
<span class="tok-fn">print</span>(a, b, c)   <span class="tok-cmt"># 10 20 30</span></code></pre>

<hr/>
<h2>🎯 셋 (Set)</h2>
<pre><code>st = {<span class="tok-num">1</span>, <span class="tok-num">2</span>, <span class="tok-num">3</span>, <span class="tok-num">3</span>, <span class="tok-num">2</span>, <span class="tok-num">1</span>}
<span class="tok-fn">print</span>(st)   <span class="tok-cmt"># {1, 2, 3}  ← 중복 자동 제거!</span>

<span class="tok-cmt"># 집합 연산</span>
A = {<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>, <span class="tok-num">40</span>}
B = {<span class="tok-num">30</span>, <span class="tok-num">40</span>, <span class="tok-num">50</span>, <span class="tok-num">60</span>}
<span class="tok-fn">print</span>(A | B)    <span class="tok-cmt"># 합집합: {10,20,30,40,50,60}</span>
<span class="tok-fn">print</span>(A &amp; B)    <span class="tok-cmt"># 교집합: {30,40}</span>
<span class="tok-fn">print</span>(A - B)    <span class="tok-cmt"># 차집합: {10,20}</span>

<span class="tok-cmt"># discard: 없어도 오류 없음 (remove는 오류!)</span>
A.<span class="tok-fn">discard</span>(<span class="tok-num">99</span>)   <span class="tok-cmt"># ✅ 안전</span></code></pre>

<hr/>
<h2>📖 딕셔너리 (Dictionary)</h2>
<pre><code>person = {<span class="tok-str">"name"</span>:<span class="tok-str">"김기태"</span>, <span class="tok-str">"age"</span>:<span class="tok-num">39</span>, <span class="tok-str">"city"</span>:<span class="tok-str">"인천"</span>}

<span class="tok-cmt"># 값 읽기</span>
<span class="tok-fn">print</span>(person[<span class="tok-str">"name"</span>])       <span class="tok-cmt"># 김기태</span>
<span class="tok-fn">print</span>(person.<span class="tok-fn">get</span>(<span class="tok-str">"hobby"</span>))  <span class="tok-cmt"># None (없어도 오류 안남!) ✅ 추천</span>

<span class="tok-cmt"># 수정 & 추가</span>
person[<span class="tok-str">"age"</span>] = <span class="tok-num">40</span>           <span class="tok-cmt"># 수정</span>
person[<span class="tok-str">"job"</span>] = <span class="tok-str">"Developer"</span>  <span class="tok-cmt"># 추가</span>

<span class="tok-cmt"># 순회 (가장 많이 쓰는 방법)</span>
<span class="tok-kw">for</span> key, value <span class="tok-kw">in</span> person.<span class="tok-fn">items</span>():
    <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>key<span class="tok-op">}</span><span class="tok-str">: </span><span class="tok-op">{</span>value<span class="tok-op">}</span><span class="tok-str">"</span>)</code></pre>

<div class="callout info">
  <div class="callout-title">💡 [] vs .get() 차이</div>
  <code>person["hobby"]</code> → hobby 없으면 <strong>오류! 프로그램 멈춤</strong><br/>
  <code>person.get("hobby")</code> → hobby 없으면 <strong>None → 계속 실행</strong> ✅
</div>

<div class="summary-box">
  <h3>✅ CH03 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">리스트 [ ]</div><div class="si-val">append, remove, sort, 컴프리헨션</div></div>
    <div class="summary-item"><div class="si-key">튜플 ( )</div><div class="si-val">수정 불가, 언패킹, (5,) 주의</div></div>
    <div class="summary-item"><div class="si-key">셋 { }</div><div class="si-val">중복 자동 제거, discard 안전</div></div>
    <div class="summary-item"><div class="si-key">딕셔너리</div><div class="si-val">.get() 추천, .items()로 순회</div></div>
  </div>
</div>
`;
