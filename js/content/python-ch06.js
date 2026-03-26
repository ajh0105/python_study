const CH06_CONTENT = `
<h1>
  <div class="chapter-tag">CH 06</div><br/>
  예외 처리 & 파일 입출력 심화
</h1>

<h2>🛡️ 예외 처리 (Exception Handling)</h2>

<div class="callout info">
  <div class="callout-title">💡 예외 처리가 왜 필요한가?</div>
  예외 처리 없으면 오류가 나는 순간 <strong>프로그램이 뻗어버려요!</strong><br/>
  예외 처리를 하면 오류가 나도 <strong>프로그램이 계속 실행돼요.</strong>
</div>

<h3>기본 구조</h3>
<pre><code><span class="tok-kw">try</span>:
    오류가 날 수 있는 코드   <span class="tok-cmt"># 일단 시도</span>
<span class="tok-kw">except</span> 오류종류:
    오류 났을 때 실행할 코드 <span class="tok-cmt"># 오류 나면 여기로!</span></code></pre>

<h3>try01 - 기본 예외 처리</h3>
<pre><code><span class="tok-kw">try</span>:
    x = <span class="tok-num">10</span> / <span class="tok-num">0</span>      <span class="tok-cmt"># ZeroDivisionError 발생!</span>
<span class="tok-kw">except</span> <span class="tok-cls">ZeroDivisionError</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"0으로 나눌 수 없습니다."</span>)

<span class="tok-fn">print</span>(<span class="tok-str">"연산 완료"</span>)   <span class="tok-cmt"># ← 이건 항상 실행됨!</span></code></pre>

<h3>자주 만나는 오류 종류</h3>
<table>
  <tr><th>오류 이름</th><th>언제 발생?</th><th>예시</th></tr>
  <tr><td><code>ZeroDivisionError</code></td><td>0으로 나눌 때</td><td><code>10 / 0</code></td></tr>
  <tr><td><code>ValueError</code></td><td>값 형식 틀릴 때</td><td><code>int("abc")</code></td></tr>
  <tr><td><code>FileNotFoundError</code></td><td>파일이 없을 때</td><td><code>open("없는파일")</code></td></tr>
  <tr><td><code>IndexError</code></td><td>인덱스 범위 초과</td><td><code>lst[100]</code></td></tr>
  <tr><td><code>KeyError</code></td><td>딕셔너리 없는 키</td><td><code>dic["없는키"]</code></td></tr>
  <tr><td><code>TypeError</code></td><td>타입 맞지 않을 때</td><td><code>"a" + 1</code></td></tr>
</table>

<h3>try03 - else 추가</h3>
<pre><code><span class="tok-kw">try</span>:
    num = <span class="tok-num">10</span> / <span class="tok-num">2</span>
<span class="tok-kw">except</span> <span class="tok-cls">ZeroDivisionError</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"오류 발생!"</span>)
<span class="tok-kw">else</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"성공! 결과:"</span>, num)  <span class="tok-cmt"># try가 성공했을 때만 실행!</span></code></pre>

<h3>try04 - finally 추가</h3>
<pre><code><span class="tok-kw">try</span>:
    file = <span class="tok-fn">open</span>(<span class="tok-str">"test.txt"</span>, <span class="tok-str">"r"</span>)
    data = file.<span class="tok-fn">read</span>()
<span class="tok-kw">except</span> <span class="tok-cls">FileNotFoundError</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"파일이 없습니다."</span>)
<span class="tok-kw">finally</span>:
    file.<span class="tok-fn">close</span>()   <span class="tok-cmt"># 오류가 나든 안 나든 무조건 실행!</span></code></pre>

<div class="callout">
  <div class="callout-title">🎯 finally 비유</div>
  "어떤 일이 있어도 퇴근 전에 불 끄고 가기" 같은 거예요!
</div>

<h3>try05 - 여러 예외 동시 처리</h3>
<pre><code><span class="tok-kw">try</span>:
    x = <span class="tok-fn">int</span>(<span class="tok-fn">input</span>(<span class="tok-str">"정수 입력:"</span>))
    result = <span class="tok-num">10</span> / x
<span class="tok-kw">except</span> <span class="tok-cls">ValueError</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"숫자가 아닙니다."</span>)
<span class="tok-kw">except</span> <span class="tok-cls">ZeroDivisionError</span>:
    <span class="tok-fn">print</span>(<span class="tok-str">"0으로 나눌 수 없습니다."</span>)
<span class="tok-kw">except</span> <span class="tok-cls">Exception</span> <span class="tok-kw">as</span> e:
    <span class="tok-fn">print</span>(<span class="tok-str">f"알 수 없는 오류: </span><span class="tok-op">{</span>e<span class="tok-op">}</span><span class="tok-str">"</span>)   <span class="tok-cmt"># 항상 맨 마지막!</span></code></pre>

<div class="callout danger">
  <div class="callout-title">⚠️ 중요</div>
  <code>except Exception as e</code>는 모든 오류를 잡아버리므로 <strong>항상 맨 마지막</strong>에 써야 해요!
</div>

<h3>try06 - 커스텀 예외</h3>
<pre><code><span class="tok-kw">class</span> <span class="tok-cls">CustomError</span>(<span class="tok-cls">Exception</span>):
    <span class="tok-kw">pass</span>

<span class="tok-kw">try</span>:
    <span class="tok-kw">raise</span> <span class="tok-cls">CustomError</span>(<span class="tok-str">"사용자 정의 예외!"</span>)
<span class="tok-kw">except</span> <span class="tok-cls">CustomError</span> <span class="tok-kw">as</span> e:
    <span class="tok-fn">print</span>(<span class="tok-str">f"예외 발생: </span><span class="tok-op">{</span>e<span class="tok-op">}</span><span class="tok-str">"</span>)</code></pre>

<hr/>
<h2>📄 파일 입출력 심화</h2>

<h3>파일 모드</h3>
<table>
  <tr><th>모드</th><th>의미</th><th>특징</th></tr>
  <tr><td><code>"r"</code></td><td>읽기</td><td>파일 없으면 오류</td></tr>
  <tr><td><code>"w"</code></td><td>쓰기</td><td>없으면 생성, <strong>있으면 덮어씀</strong></td></tr>
  <tr><td><code>"a"</code></td><td>추가</td><td>없으면 생성, <strong>있으면 이어씀</strong></td></tr>
  <tr><td><code>"b"</code></td><td>바이너리</td><td>이미지, 동영상 등</td></tr>
</table>

<h3>file02 - 줄 단위 읽기</h3>
<pre><code><span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"example.txt"</span>, <span class="tok-str">"r"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    n = <span class="tok-num">0</span>
    line = f.<span class="tok-fn">readline</span>()    <span class="tok-cmt"># 한 줄 읽기</span>
    <span class="tok-kw">while</span> line:
        n += <span class="tok-num">1</span>
        <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>n<span class="tok-op">}</span><span class="tok-str">: </span><span class="tok-op">{</span>line.<span class="tok-fn">strip</span>()<span class="tok-op">}</span><span class="tok-str">"</span>)  <span class="tok-cmt"># strip()으로 \\n 제거</span>
        line = f.<span class="tok-fn">readline</span>()  <span class="tok-cmt"># 다음 줄</span></code></pre>

<h3>file04 - 여러 줄 쓰기</h3>
<pre><code><span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"example.txt"</span>, <span class="tok-str">"w"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    lines = [<span class="tok-str">"첫 번째 줄\\n"</span>, <span class="tok-str">"두 번째 줄\\n"</span>, <span class="tok-str">"세 번째 줄\\n"</span>]
    f.<span class="tok-fn">writelines</span>(lines)   <span class="tok-cmt"># 리스트 한 번에 씀</span>
    <span class="tok-cmt"># ⚠️ \\n은 직접 붙여야 함!</span></code></pre>

<h3>file06 - with문으로 깔끔하게 (권장!)</h3>
<pre><code><span class="tok-cmt"># 읽기</span>
<span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"example.txt"</span>, <span class="tok-str">"r"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    content = f.<span class="tok-fn">read</span>()

<span class="tok-cmt"># 쓰기 (자동 close! 안전!)</span>
<span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"example2.txt"</span>, <span class="tok-str">"w"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    f.<span class="tok-fn">write</span>(content + <span class="tok-str">"추가 내용\\n"</span>)</code></pre>

<div class="callout success">
  <div class="callout-title">✅ 실무 팁</div>
  파일은 항상 <code>with</code>문으로 열어야 안전하고 깔끔해요!<br/>
  <code>close()</code>를 깜빡 잊어도 자동으로 처리됩니다.
</div>

<div class="summary-box">
  <h3>✅ CH06 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">try~except</div><div class="si-val">오류가 나도 프로그램 안 죽게!</div></div>
    <div class="summary-item"><div class="si-key">finally</div><div class="si-val">오류 상관없이 무조건 실행</div></div>
    <div class="summary-item"><div class="si-key">Exception as e</div><div class="si-val">항상 맨 마지막에!</div></div>
    <div class="summary-item"><div class="si-key">"w" vs "a"</div><div class="si-val">덮어씀 vs 이어붙임</div></div>
    <div class="summary-item"><div class="si-key">with open()</div><div class="si-val">자동 close, 항상 이 방식!</div></div>
    <div class="summary-item"><div class="si-key">strip()</div><div class="si-val">줄 끝 \\n 제거</div></div>
  </div>
</div>
`;
