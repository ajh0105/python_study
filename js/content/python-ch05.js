const CH05_CONTENT = `
<h1>
  <div class="chapter-tag">CH 05</div><br/>
  함수 · 클래스 · 모듈 · 파일 · 라이브러리
</h1>

<h2>🔧 함수 (Function)</h2>

<h3>기본 함수</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">greet</span>(name):
    <span class="tok-str">"""사용자 이름을 받아 인사하는 함수 (독스트링)"""</span>
    <span class="tok-fn">print</span>(<span class="tok-str">f"안녕하세요 </span><span class="tok-op">{</span>name<span class="tok-op">}</span><span class="tok-str">님!"</span>)

<span class="tok-kw">def</span> <span class="tok-fn">add</span>(a, b):
    <span class="tok-kw">return</span> a + b   <span class="tok-cmt"># 값을 돌려줘서 다른 곳에서 쓸 수 있음!</span>

result = <span class="tok-fn">add</span>(<span class="tok-num">75</span>, <span class="tok-num">929</span>)   <span class="tok-cmt"># → 1004</span></code></pre>

<h3>기본값 매개변수</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">greeting</span>(name=<span class="tok-str">"친구"</span>):   <span class="tok-cmt"># name 없으면 "친구" 사용</span>
    <span class="tok-fn">print</span>(<span class="tok-str">f"안녕 </span><span class="tok-op">{</span>name<span class="tok-op">}</span><span class="tok-str">야!"</span>)

<span class="tok-fn">greeting</span>(<span class="tok-str">"진구"</span>)   <span class="tok-cmt"># → 안녕 진구야!</span>
<span class="tok-fn">greeting</span>()       <span class="tok-cmt"># → 안녕 친구야!</span></code></pre>

<h3>*args (가변 매개변수)</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">print_nums</span>(*args):   <span class="tok-cmt"># 몇 개든 다 받음 → 튜플로 묶임</span>
    <span class="tok-kw">for</span> num <span class="tok-kw">in</span> args:
        <span class="tok-fn">print</span>(num, end=<span class="tok-str">" "</span>)

<span class="tok-fn">print_nums</span>(<span class="tok-num">1</span>, <span class="tok-num">2</span>, <span class="tok-num">3</span>)         <span class="tok-cmt"># 3개</span>
<span class="tok-fn">print_nums</span>(<span class="tok-num">10</span>, <span class="tok-num">20</span>, <span class="tok-num">30</span>, <span class="tok-num">40</span>)  <span class="tok-cmt"># 4개도 OK!</span></code></pre>

<h3>**kwargs (키워드 가변 매개변수)</h3>
<pre><code><span class="tok-kw">def</span> <span class="tok-fn">print_info</span>(**kwargs):  <span class="tok-cmt"># 이름=값 형태 → 딕셔너리로 묶임</span>
    <span class="tok-kw">for</span> k, v <span class="tok-kw">in</span> kwargs.<span class="tok-fn">items</span>():
        <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>k<span class="tok-op">}</span><span class="tok-str">: </span><span class="tok-op">{</span>v<span class="tok-op">}</span><span class="tok-str">"</span>)

<span class="tok-fn">print_info</span>(name=<span class="tok-str">"기태"</span>, age=<span class="tok-num">39</span>)</code></pre>

<h3>람다 (Lambda)</h3>
<pre><code>add = <span class="tok-kw">lambda</span> x, y: x + y   <span class="tok-cmt"># 한 줄짜리 함수</span>
<span class="tok-fn">print</span>(<span class="tok-fn">add</span>(<span class="tok-num">3</span>, <span class="tok-num">5</span>))   <span class="tok-cmt"># → 8</span>

<span class="tok-cmt"># sorted()와 함께 - 내림차순</span>
nums = [<span class="tok-num">3</span>,<span class="tok-num">1</span>,<span class="tok-num">5</span>,<span class="tok-num">9</span>,<span class="tok-num">2</span>]
<span class="tok-fn">sorted</span>(nums, key=<span class="tok-kw">lambda</span> x: -x)  <span class="tok-cmt"># → [9,5,3,2,1]</span></code></pre>

<hr/>
<h2>🏗️ 클래스 (Class)</h2>

<div class="callout info">
  <div class="callout-title">💡 클래스 = 붕어빵 틀</div>
  클래스 = 설계도(틀) &nbsp; / &nbsp; 객체(인스턴스) = 설계도로 만든 결과물
</div>

<h3>기본 클래스</h3>
<pre><code><span class="tok-kw">class</span> <span class="tok-cls">Person</span>:
    <span class="tok-kw">def</span> <span class="tok-fn">__init__</span>(self, name, age):   <span class="tok-cmt"># 생성자: 만들 때 자동 실행</span>
        self.name = name   <span class="tok-cmt"># self = 이 객체 자신</span>
        self.age  = age

    <span class="tok-kw">def</span> <span class="tok-fn">introduce</span>(self):
        <span class="tok-fn">print</span>(<span class="tok-str">f"이름: </span><span class="tok-op">{</span>self.name<span class="tok-op">}</span><span class="tok-str">, 나이: </span><span class="tok-op">{</span>self.age<span class="tok-op">}</span><span class="tok-str">"</span>)

p1 = <span class="tok-cls">Person</span>(<span class="tok-str">"기태"</span>, <span class="tok-num">39</span>)
p2 = <span class="tok-cls">Person</span>(<span class="tok-str">"초연"</span>, <span class="tok-num">36</span>)
p1.<span class="tok-fn">introduce</span>()   <span class="tok-cmt"># 이름: 기태, 나이: 39</span></code></pre>

<h3>상속 (Inheritance)</h3>
<pre><code><span class="tok-kw">class</span> <span class="tok-cls">Animal</span>:
    <span class="tok-kw">def</span> <span class="tok-fn">__init__</span>(self, name): self.name = name
    <span class="tok-kw">def</span> <span class="tok-fn">speak</span>(self): <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>self.name<span class="tok-op">}</span><span class="tok-str">가 소리냅니다."</span>)

<span class="tok-kw">class</span> <span class="tok-cls">Cat</span>(<span class="tok-cls">Animal</span>):        <span class="tok-cmt"># Animal을 상속받음</span>
    <span class="tok-kw">def</span> <span class="tok-fn">speak</span>(self):       <span class="tok-cmt"># 오버라이딩 (덮어씌우기)</span>
        <span class="tok-fn">print</span>(<span class="tok-str">f"</span><span class="tok-op">{</span>self.name<span class="tok-op">}</span><span class="tok-str">이 야옹~"</span>)</code></pre>

<h3>캡슐화 (정보은닉)</h3>
<pre><code><span class="tok-kw">class</span> <span class="tok-cls">BankAccount</span>:
    <span class="tok-kw">def</span> <span class="tok-fn">__init__</span>(self, owner, balance):
        self.owner = owner
        self.__balance = balance   <span class="tok-cmt"># __ = private (외부 접근 불가!)</span>

    <span class="tok-kw">def</span> <span class="tok-fn">deposit</span>(self, amount):
        self.__balance += amount

    <span class="tok-kw">def</span> <span class="tok-fn">get_balance</span>(self):
        <span class="tok-kw">return</span> self.__balance</code></pre>

<hr/>
<h2>📦 모듈 & 패키지</h2>
<pre><code><span class="tok-cmt"># import 방법 4가지</span>
<span class="tok-kw">import</span> my_module                    <span class="tok-cmt"># 1. 전체 (my_module.함수())</span>
<span class="tok-kw">from</span> my_module <span class="tok-kw">import</span> add, subtract  <span class="tok-cmt"># 2. 특정 함수만</span>
<span class="tok-kw">from</span> my_module <span class="tok-kw">import</span> *             <span class="tok-cmt"># 3. 전부 (비추천)</span>
<span class="tok-kw">import</span> my_module <span class="tok-kw">as</span> mm              <span class="tok-cmt"># 4. 별명 붙이기</span>

<span class="tok-cmt"># 직접 실행할 때만 실행</span>
<span class="tok-kw">if</span> __name__ == <span class="tok-str">"__main__"</span>:
    <span class="tok-fn">greet</span>()</code></pre>

<hr/>
<h2>📄 파일 & 라이브러리</h2>

<h3>파일 입출력 (with 문 권장!)</h3>
<pre><code><span class="tok-cmt"># 읽기</span>
<span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"파일.txt"</span>, <span class="tok-str">"r"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    content = f.<span class="tok-fn">read</span>()

<span class="tok-cmt"># 쓰기</span>
<span class="tok-kw">with</span> <span class="tok-fn">open</span>(<span class="tok-str">"파일.txt"</span>, <span class="tok-str">"w"</span>, encoding=<span class="tok-str">"utf8"</span>) <span class="tok-kw">as</span> f:
    f.<span class="tok-fn">write</span>(<span class="tok-str">"내용"</span>)</code></pre>

<h3>주요 내장 라이브러리</h3>
<pre><code><span class="tok-kw">import</span> math
math.<span class="tok-fn">sqrt</span>(<span class="tok-num">16</span>)         <span class="tok-cmt"># 4.0  제곱근</span>
math.<span class="tok-fn">factorial</span>(<span class="tok-num">4</span>)    <span class="tok-cmt"># 24   팩토리얼</span>
math.<span class="tok-fn">ceil</span>(<span class="tok-num">3.14</span>)      <span class="tok-cmt"># 4    올림</span>

<span class="tok-kw">import</span> json
json_str = json.<span class="tok-fn">dumps</span>({<span class="tok-str">"name"</span>:<span class="tok-str">"기태"</span>})  <span class="tok-cmt"># 딕셔너리 → JSON</span>
data     = json.<span class="tok-fn">loads</span>(json_str)         <span class="tok-cmt"># JSON → 딕셔너리</span>

<span class="tok-kw">import</span> os
<span class="tok-fn">print</span>(os.<span class="tok-fn">getcwd</span>())            <span class="tok-cmt"># 현재 경로</span>
API_KEY = os.<span class="tok-fn">getenv</span>(<span class="tok-str">"API_TOKEN"</span>)  <span class="tok-cmt"># 환경변수 (보안!)</span>

<span class="tok-kw">import</span> re
match = re.<span class="tok-fn">search</span>(r<span class="tok-str">"\\d{3}-\\d{4}-\\d{4}"</span>, text)
<span class="tok-fn">print</span>(match.<span class="tok-fn">group</span>())    <span class="tok-cmt"># 010-1234-5678</span></code></pre>

<div class="summary-box">
  <h3>✅ CH05 핵심 정리</h3>
  <div class="summary-grid">
    <div class="summary-item"><div class="si-key">*args</div><div class="si-val">여러 값 → 튜플로 받기</div></div>
    <div class="summary-item"><div class="si-key">**kwargs</div><div class="si-val">이름=값 쌍 → 딕셔너리로 받기</div></div>
    <div class="summary-item"><div class="si-key">self</div><div class="si-val">클래스에서 나 자신을 가리킴</div></div>
    <div class="summary-item"><div class="si-key">__변수</div><div class="si-val">private 속성 (외부 접근 불가)</div></div>
    <div class="summary-item"><div class="si-key">with open()</div><div class="si-val">파일은 with문으로! 자동 close</div></div>
    <div class="summary-item"><div class="si-key">os.getenv()</div><div class="si-val">API 키 등 민감 정보 관리</div></div>
  </div>
</div>
`;
