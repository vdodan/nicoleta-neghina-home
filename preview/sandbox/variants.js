/* Sandbox variants for /home-2027. Loaded by view.html after dist/nn-home.js has mounted.
 * ?q=1..3 swaps the quote section, ?t=1..3 swaps the testimonials. Kept after a pick (sandbox rule). */
(function(){
  var CDN='https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/';
  var FIGURE=CDN+'e885575e-2c1c-42da-9065-e826b9f5b5bb/Artboard+2+copy.png?format=1000w';
  var LOOP="<svg class='v-loop' viewBox='0 0 56 28' aria-hidden='true'><path d='M0 14H8C16 14 20 4 29 4C37 4 40 13 34 20C28 26 17 23 21 15C25 7 39 14 56 14'/></svg>";

  /* the three testimonials, verbatim; key = a sentence lifted as-is from the text */
  var T=[
    {name:'Valentin Z.', role:'Senior Manager', key:'The conversations I had with Nicoleta helped me find other solutions to my problems.', body:[
      "When I contacted Nicoleta, it was 2 months after I started working in a manager role for a team of engineers. It was a period when I had received a negative feed from the company's founders: the results are missing, the team is not motivated enough. I only saw my colleagues in the office for a week before the Corona virus restrictions were put in place. And that was just one of the reasons I was not suitable for my role, this is what I was telling to myself. The conversations I had with Nicoleta helped me find other solutions to my problems.",
      "What was different is that I made a habit of looking more closely at the options I have in front of me. A habit of observing my emotional response to those choices. I have discovered that I am able to make decisions and act in the right direction for myself and those around me. Especially when my emotions told me not to do anything, not to open a difficult subject, to ignore the problems until they became so big that they demanded my full attention in the most “heroic” way possible.",
      "The coaching program was about me, with all my weaknesses and all my strengths. I recommend a coaching program to anyone. Nicoleta is an effective and resourceful partner to keep you honest with yourself on the path you are on to a better life, in any way you define a better life for yourself."]},
    {name:'Miguel Fernandes', role:'Head of SOC & Cybersecurity', key:'Nicoleta is one of the most enthusiastic professionals I had the pleasure to work with.', body:[
      "Nicoleta is one of the most enthusiastic professionals I had the pleasure to work with. It is not just about doing the work, the way she supports the customer and looks after the goals achievement, simply make me think how grateful I am for the path we did. I hope to keep collaborating with Nicoleta and continue the rest of the way I already traced. Thanks coach!"]},
    {name:'Rui Soares', role:'Risk Management', key:'Really attentive, active listener.', body:[
      "Really attentive, active listener. Don't let go of any point that bothers/worries/surfaces me.",
      "Conducts sessions in a pleasant, easy way, even when asking the hard questions, provoking/making me confront myself.",
      "Searches and proposes, without imposing or forcing, tools, approaches, thoughts to consider, incentivizes experimenting.",
      "Works on me being responsible, owning it, for working on improving between sessions, homework!",
      "Relentlessly nudges for me owning, really owning what I want to address, so we can cocreate, so I can sort it out by myself, sharing the process with me on driver's seat, both pedalling.",
      "Centered on personal development by my request, looking on how to address traits, characteristics to improve and adjust/address in order to become more effective at work and life."]}
  ];
  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function paras(b){ return b.map(function(p){ return '<p>'+esc(p)+'</p>'; }).join(''); }

  var CSS=`
.v-loop{fill:none; stroke:var(--coral); stroke-width:1.5; stroke-linecap:round}

/* Q1 · SUNT → SUNTEM: two letters make the whole difference; they arrive on scroll */
.q1{background:var(--burg); color:#fff; padding:var(--s9) 0}
.q1 blockquote{grid-column:2/12; font-family:var(--display); font-size:clamp(40px,6vw,96px); line-height:1.08}
.q1 .w{color:var(--mustard); position:relative; white-space:nowrap}
.q1 .w1::after{content:""; position:absolute; left:0; right:0; bottom:-.06em; height:.16em; background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 12' preserveAspectRatio='none'%3E%3Cpath d='M2 7C10 1 14 11 22 6S34 1 40 8 52 2 58 6 70 11 78 5 92 2 98 8 112 3 118 6' fill='none' stroke='%23D25E4C' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat}
.q1 .w2::after{content:""; position:absolute; left:0; bottom:-.02em; height:.07em; width:100%; background:var(--coral); transform-origin:left; transform:scaleX(0); transition:transform 1s .9s cubic-bezier(.2,.7,.2,1)}
.q1 .em{display:inline-flex; max-width:0; overflow:hidden; color:var(--coral); transition:max-width 1.1s .2s cubic-bezier(.2,.7,.2,1)}
.q1.is-in .em{max-width:2.4em}
.q1.is-in .w2::after{transform:scaleX(1)}

/* Q2 · her figure thinks the tangle; the thread leaves the bubble straight and arrives at the quote */
.q2{background:#fff; color:var(--burg); padding:var(--s8) 0; overflow:hidden}
.q2 .nn-wrap{align-items:center}
.q2 figure{grid-column:1/6; position:relative}
.q2 figure img{width:100%}
.q2 .thread{position:absolute; left:83%; top:26%; width:calc(50vw); height:2px; background:var(--coral); transform-origin:left; transform:scaleX(0); transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}
.q2.is-in .thread{transform:scaleX(1)}
.q2 blockquote{grid-column:7/-1; position:relative; z-index:1; background:#fff; padding:var(--s4) 0 var(--s4) var(--s4); font-family:var(--display); font-size:clamp(34px,3.8vw,60px); line-height:1.1}
.q2 em{font-style:normal; color:var(--coral)}

/* Q3 · diptych: how things ARE | how WE are, joined by her thread with one loop at the seam */
.q3{position:relative; display:grid; grid-template-columns:1fr 1fr}
.q3 > .l, .q3 > .r{padding:var(--s9) var(--m); display:flex; align-items:center; font-family:var(--display); font-size:clamp(34px,4vw,64px); line-height:1.08}
.q3 .l{background:var(--mustard); color:var(--burg); justify-content:flex-end; text-align:right}
.q3 .r{background:var(--burg); color:#fff}
.q3 .l span, .q3 .r span{max-width:9em}
.q3 em{font-style:normal; color:var(--coral)}
.q3 .r em{color:var(--mustard)}
.q3 .seam{position:absolute; left:0; right:0; bottom:var(--s7); height:28px; pointer-events:none;
  background:linear-gradient(var(--coral),var(--coral)) left center/calc(50% - 28px) 2px no-repeat, linear-gradient(var(--coral),var(--coral)) right center/calc(50% - 28px) 2px no-repeat}
.q3 .seam .v-loop{position:absolute; left:calc(50% - 28px); top:0; width:56px; height:28px}

/* T1 · the sentence that matters, large; the full words one tap away, inline */
.t1{position:relative; background:var(--cream); padding:var(--s8) 0}
.t1 .grid{display:grid; grid-template-columns:repeat(3,1fr); column-gap:var(--s6)}
.t1 .k{font-weight:600; font-size:clamp(22px,1.9vw,28px); line-height:1.3; color:var(--burg)}
.t1 .k::before{content:"“"; display:block; font-family:var(--display); font-size:72px; line-height:.6; color:var(--coral); margin-bottom:var(--s2)}
.t1 footer{margin-top:var(--s3); font-weight:700; color:var(--ink)}
.t1 footer span{display:block; font-weight:400; font-size:14px; line-height:24px; opacity:.7}
.t1 details{margin-top:var(--s3); border-top:1px solid rgba(103,28,41,.2); padding-top:var(--s2)}
.t1 summary{cursor:pointer; font-weight:600; font-size:15px; color:var(--burg); list-style:none}
.t1 summary::-webkit-details-marker{display:none}
.t1 summary::after{content:" ▸"; font-size:12px}
.t1 details[open] summary::after{content:" ▾"}
.t1 details p{margin-top:var(--s2); font-size:15px; line-height:25px; color:var(--ink)}

/* T2 · the page's own thread (left line) gets one loop per voice; key line left, full words right */
.t2{position:relative; background:var(--cream); padding:var(--s8) 0 var(--s6)}
.t2 .item{position:relative; padding:var(--s5) 0}
.t2 .item + .item{border-top:1px solid rgba(103,28,41,.12)}
.t2 .item .v-loop{position:absolute; left:calc(var(--m)/2 + 1.5px - 28px); top:var(--s5); width:56px; height:28px; transform:rotate(90deg); background:var(--cream); stroke-width:1.2}
.t2 .k{grid-column:1/6; font-weight:700; font-size:clamp(22px,1.9vw,28px); line-height:1.3; color:var(--burg)}
.t2 .k footer{margin-top:var(--s3); font-size:16px; font-weight:700; color:var(--coral)}
.t2 .k footer span{display:block; font-weight:400; font-size:14px; color:var(--ink); opacity:.7}
.t2 .b{grid-column:7/-1}
.t2 .b p{font-size:15px; line-height:25px; color:var(--ink)}
.t2 .b p + p{margin-top:var(--s2)}

/* T3 · spotlight: one voice at a time on burgundy, names as the switch */
.t3{position:relative; background:var(--burg); color:#fff; padding:var(--s8) 0}
.t3 .stage{grid-column:2/12; min-height:24em}
.t3 .k{font-family:var(--display); font-size:clamp(32px,3.6vw,56px); line-height:1.12}
.t3 .k::before{content:"“"; color:var(--coral)}
.t3 .k::after{content:"”"; color:var(--coral)}
.t3 .b{margin-top:var(--s5); max-width:46em; columns:2 20em; column-gap:var(--s6)}
.t3 .b p{font-size:15px; line-height:25px; color:rgba(255,255,255,.78); break-inside:avoid; margin-bottom:var(--s2)}
.t3 .who{grid-column:2/12; margin-top:var(--s6); display:flex; flex-wrap:wrap; gap:var(--s2) var(--s5); border-top:1px solid rgba(255,255,255,.2); padding-top:var(--s4)}
.t3 button{all:unset; cursor:pointer; font-weight:700; color:rgba(255,255,255,.55); padding-bottom:6px; border-bottom:2px solid transparent}
.t3 button span{display:block; font-weight:400; font-size:13px}
.t3 button[aria-selected=true]{color:var(--mustard); border-color:var(--coral)}
.t3 .panel[hidden]{display:none}

@media (max-width:767px){
  .q1 blockquote, .q2 figure, .q2 blockquote{grid-column:1/-1}
  .q2 .thread{display:none}
  .q2 blockquote{padding:var(--s4) 0 0}
  .q3{grid-template-columns:1fr}
  .q3 > .l, .q3 > .r{padding:var(--s7) var(--m)}
  .q3 .l{justify-content:flex-start; text-align:left}
  .q3 .seam{bottom:auto; top:50%; margin-top:-14px}
  .t1 .grid{grid-template-columns:1fr; row-gap:var(--s6)}
  .t2 .k, .t2 .b{grid-column:1/-1}
  .t2 .b{margin-top:var(--s3)}
  .t3 .stage, .t3 .who{grid-column:1/-1}
}`;

  var Q={
    1:'<section class="nn-quote-v q1"><div class="nn-wrap"><blockquote>Nu vedem lucrurile așa cum <span class="w w1">SUNT</span>, le vedem așa cum <span class="w w2">SUNT<span class="em">EM</span></span> noi.</blockquote></div></section>',
    2:'<section class="nn-quote-v q2"><div class="nn-wrap"><figure><img src="'+FIGURE+'" alt="Ilustrație: un om cu gândurile încâlcite"><span class="thread"></span></figure><blockquote>Nu vedem lucrurile așa cum <em>SUNT</em>, le vedem așa cum <em>SUNTEM</em> noi.</blockquote></div></section>',
    3:'<section class="nn-quote-v q3" aria-label="Nu vedem lucrurile așa cum sunt, le vedem așa cum suntem noi."><div class="l"><span>Nu vedem lucrurile așa cum <em>SUNT</em>,</span></div><div class="r"><span>le vedem așa cum <em>SUNTEM</em> noi.</span></div><div class="seam">'+LOOP+'</div></section>'
  };

  function t1(){ return '<section class="nn-testi-v t1" lang="en"><div class="nn-line" data-draw></div><div class="nn-wrap"><div class="grid">'+T.map(function(t){
    return '<blockquote><p class="k">'+esc(t.key)+'</p><footer>'+esc(t.name)+'<span>'+esc(t.role)+'</span></footer><details><summary lang="ro">Citește tot</summary>'+paras(t.body)+'</details></blockquote>'; }).join('')+'</div></div></section>'; }
  function t2(){ return '<section class="nn-testi-v t2" lang="en"><div class="nn-line" data-draw></div>'+T.map(function(t){
    return '<blockquote class="item">'+LOOP+'<div class="nn-wrap"><div class="k"><p>'+esc(t.key)+'</p><footer>'+esc(t.name)+'<span>'+esc(t.role)+'</span></footer></div><div class="b">'+paras(t.body)+'</div></div></blockquote>'; }).join('')+'</section>'; }
  function t3(){ return '<section class="nn-testi-v t3" lang="en"><div class="nn-wrap"><div class="stage">'+T.map(function(t,i){
    return '<blockquote class="panel" id="t3p'+i+'" role="tabpanel"'+(i?' hidden':'')+'><p class="k">'+esc(t.key)+'</p><div class="b">'+paras(t.body)+'</div></blockquote>'; }).join('')+
    '</div><div class="who" role="tablist">'+T.map(function(t,i){
    return '<button role="tab" aria-controls="t3p'+i+'" aria-selected="'+(i?'false':'true')+'">'+esc(t.name)+'<span>'+esc(t.role)+'</span></button>'; }).join('')+'</div></div></section>'; }

  function apply(){
    var qs=new URLSearchParams(location.search), q=qs.get('q'), t=qs.get('t');
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var root=document.querySelector('.nn');
    if(q&&Q[q]){ var old=document.querySelector('.nn-quote'); old.insertAdjacentHTML('afterend',Q[q]); old.remove(); }
    if(t){ var ot=document.querySelector('.nn-testi'); ot.insertAdjacentHTML('afterend',({1:t1,2:t2,3:t3})[t]()); ot.remove(); }
    /* lines added after init are not tracked by main.js: show them drawn */
    [].forEach.call(document.querySelectorAll('.nn-testi-v .nn-line'),function(l){ l.style.setProperty('--p','1'); });
    /* scroll reveal for q1 / q2 */
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }); },{threshold:.45});
    [].forEach.call(document.querySelectorAll('.q1,.q2'),function(el){ io.observe(el); });
    /* t3 tabs */
    [].forEach.call(document.querySelectorAll('.t3 [role=tab]'),function(b){ b.addEventListener('click',function(){
      [].forEach.call(document.querySelectorAll('.t3 [role=tab]'),function(x){ x.setAttribute('aria-selected', x===b?'true':'false'); document.getElementById(x.getAttribute('aria-controls')).hidden = x!==b; });
    }); });
    var target=document.querySelector(q?'.nn-quote-v, .nn-quote':'.nn-testi-v, .nn-testi');
    if(target && !qs.has('top')) setTimeout(function(){ target.scrollIntoView({block:'start'}); }, 50);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply); else apply();
})();
