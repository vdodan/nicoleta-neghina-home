/* nicoleta-neghina-home · built 2026-11-27T19:33:27.037Z · source: src/ · do not edit by hand */
(function(){
  if (window.__nnHome) return; window.__nnHome = 1;
  var CSS = "/* Squarespace: edge to edge, and let sticky work */\n.page-section:has(.nn), .page-section:has(.nn) .content-wrapper{padding:0!important}\n.page-section:has(.nn) .content, .page-section:has(.nn) .fluid-engine{max-width:none!important;width:100%!important}\n.page-section:has(.nn) .sqs-block, .page-section:has(.nn) .sqs-block-content{padding:0!important}\n.page-section:has(.nn), .page-section:has(.nn) .content-wrapper, .page-section:has(.nn) .content, .page-section:has(.nn) .fluid-engine,\n.page-section:has(.nn) .fe-block, .page-section:has(.nn) .sqs-block, .page-section:has(.nn) .sqs-block-content{overflow:visible!important}\nbody:has(.nn){overflow-x:clip}\n/* Fluid Engine keeps the editor-drawn block height; let our sections size to their content (fixes the white bar under block B) */\n.page-section:has(.nn) .fluid-engine{display:block!important; height:auto!important; min-height:0!important}\n.page-section:has(.nn) .fe-block{height:auto!important}\n.page-section:has(.nn) .section-background{background:transparent!important}\n\n.nn{\n  --burg:#671C29; --burg-dk:#4E1520; --mustard:#EDB255; --coral:#D25E4C; --peach:#F8DDCE; --cream:#FBF3EC; --ink:#222; --paper:#fff;\n  --m:clamp(20px,6vw,96px); --g:24px; --max:1320px;\n  --s1:8px; --s2:16px; --s3:24px; --s4:32px; --s5:48px; --s6:64px; --s7:96px; --s8:144px; --s9:192px;\n  --display:'Abril Fatface',Georgia,serif; --text:'Open Sans',system-ui,sans-serif;\n  position:relative; width:100vw; left:50%; margin-left:-50vw;\n  font-family:var(--text); font-size:17px; line-height:28px; color:var(--ink); -webkit-font-smoothing:antialiased;\n}\n.nn *, .nn *::before, .nn *::after{box-sizing:border-box}\n.nn :where(h1,h2,h3,p,ol,ul,li,figure,blockquote){margin:0;padding:0}\n.nn :where(ol,ul){list-style:none}\n.nn :where(img){display:block;max-width:100%;height:auto}\n.nn :where(a){color:inherit}\n/* her theme colours headings directly; give colour back to our sections */\n.nn :where(h1,h2,h3,h4){color:inherit}\n\n.nn-wrap{max-width:calc(var(--max) + 2*var(--m)); margin:0 auto; padding:0 var(--m);\n  display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); column-gap:var(--g)}\n.nn-wrap > *{grid-column:1/-1}\n\n/* type: Abril for two moments only (hero H1, the quote) */\n.nn-h1{font-family:var(--display); font-weight:400; font-size:clamp(36px,3.5vw,56px); line-height:1.1}\n.nn-h2{font-weight:700; font-size:clamp(28px,2.7vw,40px); line-height:1.2; letter-spacing:-.01em}\n.nn-lead{font-size:21px; line-height:32px}\n.nn-small{font-size:14px; line-height:24px}\n.nn-label{font-size:12px; line-height:16px; letter-spacing:.14em; text-transform:uppercase; font-weight:600}\n.nn-link{font-weight:600; text-decoration:underline; text-underline-offset:6px; text-decoration-thickness:1px}\n.nn-link:hover{text-decoration-thickness:2px}\n.nn-sr{position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap}\n\n/* 1 · HERO: her portrait on the crimson backdrop; the tangle above her head unwinds into one line while the hero is pinned */\n.nn-hero{position:relative; height:220svh; background:var(--hero-bg); color:#fff; --hero-bg:#4a0216}\n.nn-hero__pin{position:sticky; top:0; height:100svh; overflow:hidden; display:flex; align-items:center}\n.nn-hero__media{position:absolute; top:0; bottom:0; left:-11vw; right:0}\n/* the photo stops short of the copy column and fades into its own dark backdrop, at any screen ratio */\n.nn-hero__media img{width:70%!important; height:100%!important; max-width:none; object-fit:cover; object-position:0% 30%; -webkit-mask-image:linear-gradient(to right,#000 58%,transparent 96%); mask-image:linear-gradient(to right,#000 58%,transparent 96%)}\n.nn-hero__svg{position:absolute; inset:0; width:100%; height:100%}\n.nn-hero__svg path{fill:none; stroke:var(--coral); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; vector-effect:non-scaling-stroke}\n.nn-hero .nn-wrap{position:relative; width:100%; padding-top:clamp(64px,8svh,120px)}\n.nn-hero__copy{grid-column:8/-1}\n.nn-hero .nn-h1{font-size:clamp(32px,2.9vw,48px)}\n.nn-hero__sub{margin-top:var(--s3); max-width:34em; font-size:19px; line-height:30px; color:rgba(255,255,255,.88)}\n.nn-hero__ends{position:absolute; left:var(--m); right:var(--m); bottom:calc(8svh - 8px); display:flex; justify-content:space-between; font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:rgba(255,255,255,.7); pointer-events:none}\n.nn-hero__ends span{padding:0 var(--s2)}\n.nn-hero__ends span:first-child{padding-left:0} .nn-hero__ends span:last-child{padding-right:0}\n\n/* the straight line that carries the page */\n.nn-line{position:absolute; left:calc(var(--m)/2); top:0; width:3px; height:100%; background:var(--coral); transform-origin:top; transform:scaleY(var(--p,0)); border-radius:2px}\n.nn-untangle path{fill:none; stroke-linecap:round; stroke-linejoin:round}\n\n/* 2 · NODURILE */\n.nn-knots{position:relative; background:var(--cream); color:var(--burg); padding:var(--s8) 0 0}\n.nn-knots__head{grid-column:1/7}\n.nn-knots__list{grid-column:8/-1; margin-left:-64px; counter-reset:k} /* text lines up with the hero copy; numbers hang in the gutter */\n.nn-knots__list li{display:grid; grid-template-columns:64px 1fr; padding:var(--s3) 0; border-top:1px solid rgba(103,28,41,.2); font-size:21px; line-height:32px; color:var(--ink)}\n.nn-knots__list li:last-child{border-bottom:1px solid rgba(103,28,41,.2)}\n.nn-knots__list li::before{counter-increment:k; content:counter(k,decimal-leading-zero); font-weight:700; font-size:14px; color:var(--coral); padding-top:2px}\n.nn-closer{margin-top:var(--s8); background:#222 url(https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/8d3022d4-c1fb-4989-b96d-23577c8364b9/SpaghettiBrainWide_WhiteContinuation.jpg?format=2500w) left bottom/auto 100% no-repeat; color:#fff; min-height:72svh; display:flex; align-items:center}\n.nn-closer p{grid-column:6/-1; font-size:clamp(24px,2.3vw,34px); line-height:1.35; font-weight:600}\n.nn-answer{position:relative; overflow:hidden; padding:var(--s8) 0; background:#fff} /* white, continuing the spaghetti-head drawing above */\n/* \"Ce fac\" as a ghost word across the full width, drifting a little as it passes */\n.nn-answer__word{position:absolute; left:0; top:var(--s6); padding-left:var(--m); font-family:var(--display); font-size:31vw; line-height:.8; color:var(--burg); opacity:.07; white-space:nowrap; pointer-events:none; user-select:none; transform:translateX(calc((.5 - var(--p,.5)) * 8vw))}\n.nn-answer .nn-wrap{position:relative}\n.nn-answer .nn-h2{grid-column:1/10; color:var(--burg); font-size:clamp(30px,3vw,46px); line-height:1.18}\n.nn-answer__grid{grid-column:2/12; margin-top:var(--s7); display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:var(--s7); row-gap:var(--s6)}\n.nn-answer__grid h3{font-size:clamp(22px,1.9vw,28px); line-height:1.2; font-weight:700; color:var(--burg)}\n.nn-untangle{display:block; width:min(100%,280px); height:30px; margin:var(--s1) 0 var(--s1); overflow:visible}\n.nn-answer__grid p{max-width:40ch; font-size:17px; line-height:28px; color:var(--ink)}\n\n/* 3 · SERVICII: full-width rows, not equal cards */\n.nn-serv{background:var(--burg); color:#fff; padding:var(--s8) 0}\n.nn-serv .nn-label{color:var(--mustard); margin-bottom:var(--s5)}\n.nn-row{position:relative; display:grid; grid-template-columns:minmax(0,5fr) minmax(0,5fr) minmax(0,2fr); column-gap:var(--g); align-items:baseline; padding:var(--s5) 0}\n/* dividers: her thread, with one loop still in it, between rows only */\n.nn-row + .nn-row::before{content:\"\"; position:absolute; left:var(--div-x,0px); right:0; top:-20px; height:40px; pointer-events:none;\n  background:url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='56' height='28' viewBox='0 0 56 28'><path d='M0 14H8C16 14 20 4 29 4C37 4 40 13 34 20C28 26 17 23 21 15C25 7 39 14 56 14' fill='none' stroke='%23D25E4C' stroke-width='2.1' stroke-linecap='round'/></svg>\") left center/80px 40px no-repeat, linear-gradient(var(--coral),var(--coral)) 79px center/calc(100% - 79px) 3px no-repeat}\n.nn-row h3{font-weight:700; font-size:clamp(24px,2.2vw,32px); line-height:1.2}\n.nn-row p{color:rgba(255,255,255,.8)}\n.nn-row .nn-meta{display:block; margin-top:var(--s1); font-size:14px; line-height:24px; color:var(--mustard)}\n.nn-row .nn-link{justify-self:end; text-align:right}\n\n/* 4 · DESPRE */\n.nn-about{background:var(--ink); color:#fff}\n.nn-about__grid{display:grid; grid-template-columns:6fr 6fr}\n.nn-about__img{min-height:100svh; background:#222 url(https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/c00a60f6-74b5-4f8d-92bb-db7ec0569896/_DSC6361_redo.jpg?format=2500w) center bottom/contain no-repeat; /* whole photo, never cropped; her backdrop is #222 too */ position:sticky; top:0; align-self:start; height:100svh}\n.nn-about__img::before{content:\"\"; position:absolute; z-index:1; left:calc(var(--m)/2 - 1.5px); bottom:0; width:28px; height:28px; border:3px solid var(--coral); border-top:0; border-right:0; border-bottom-left-radius:28px}\n.nn-about__img::after{content:\"\"; position:absolute; z-index:1; left:calc(var(--m)/2 + 22px); right:var(--m); bottom:0; height:3px; border-radius:2px; background:var(--coral); box-shadow:0 10px 18px -4px rgba(0,0,0,.6)}\n@media (min-width:1024px){ .nn-about__img::before, .nn-about__img::after{display:none} } /* the shelf only where the photo stacks */\n.nn-about__copy{padding:var(--s9) var(--m) var(--s8) var(--s7); max-width:780px}\n.nn-about__copy .nn-label{color:var(--mustard)}\n.nn-about__copy .nn-h2{margin-top:var(--s3)}\n.nn-about__copy .nn-h2 span{color:var(--mustard)}\n.nn-about__copy > p{margin-top:var(--s3); color:rgba(255,255,255,.82)}\n.nn-about__copy > p.nn-lead{margin-top:var(--s5); color:#fff}\n.nn-about__cur{margin-top:var(--s6); padding-top:var(--s4); border-top:1px solid rgba(255,255,255,.2)}\n.nn-about__cur p{font-weight:700; font-size:21px; line-height:32px}\n.nn-about__cur p + p{font-weight:400; color:var(--mustard)}\n.nn-proof{margin-top:var(--s6)}\n.nn-proof__stats{display:flex; flex-wrap:wrap; gap:var(--s1) var(--s4); font-size:14px; line-height:24px; color:rgba(255,255,255,.7)}\n.nn-proof__stats b{color:#fff; font-size:17px}\n/* her original files, at their own colours */\n.nn-proof__logos{margin-top:var(--s5); display:flex; flex-wrap:wrap; align-items:center; gap:var(--s3) var(--s5)}\n.nn-proof__logos img{height:64px; width:auto}\n.nn-proof__logos img.is-wide{height:34px}\n.nn-proof__badges{margin-top:var(--s5); width:100%; max-width:620px}\n.nn-proof__emcc{margin-top:var(--s3); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-around; gap:var(--s3); max-width:620px; background:rgba(255,255,255,.92); border-radius:12px; padding:var(--s2) var(--s3)}\n.nn-proof__emcc img{height:120px; width:auto}\n\n/* the quote: the second Abril moment; a branch of the page thread arrives at it */\n.nn-quote{background:var(--burg); color:#fff; padding:var(--s9) 0}\n.nn-quote blockquote{grid-column:3/12; font-family:var(--display); font-size:clamp(32px,4vw,64px); line-height:1.12}\n.nn-quote em{font-style:normal; color:var(--mustard)}\n\n/* 5 · TESTIMONIALE: one loop on the page thread per voice; her client's key sentence left, full words right */\n.nn-testi{position:relative; background:var(--cream); padding:var(--s8) 0 var(--s6)}\n.nn-testi__item{position:relative; padding:var(--s5) 0}\n.nn-testi__item + .nn-testi__item{border-top:1px solid rgba(103,28,41,.12)}\n.nn-testi__key{grid-column:1/6; font-weight:700; font-size:clamp(22px,1.9vw,28px); line-height:1.3; color:var(--burg)}\n.nn .nn-testi__key footer{display:block; margin-top:var(--s3); font-size:16px; line-height:24px; font-weight:700; color:var(--coral)}\n.nn .nn-testi__key footer span{display:block; font-weight:400; font-size:14px; color:var(--ink); opacity:.7}\n.nn-testi__body{grid-column:7/-1}\n.nn-testi__body p{font-size:15px; line-height:25px; color:var(--ink)}\n.nn-testi__body p + p{margin-top:var(--s2)}\n\n/* block B: the line arrives */\n.nn-book{position:relative; background:var(--cream); padding:0 0 var(--s8)}\n.nn-book .nn-h2{grid-column:1/9; color:var(--burg); font-size:clamp(32px,3.4vw,52px)}\n.nn-book__cal{margin-top:var(--s6); background:var(--cream)}\n\n/* tablet + mobile */\n@media (max-width:1023px){\n  /* hero: stacked (photo, then copy), not pinned, below 1024px */\n  .nn-hero{height:auto; --hero-bg:#5a0820}\n  .nn-hero__pin{position:relative; height:auto; display:block; padding:0 0 var(--s7)}\n  .nn-hero__media{position:relative; left:0; height:88vw}\n  .nn-hero__media img{width:100%!important; object-position:28% 0%; -webkit-mask-image:none; mask-image:none}\n  .nn-hero__media::after{content:\"\"; position:absolute; left:0; right:0; bottom:0; height:30%; background:linear-gradient(transparent,var(--hero-bg)); pointer-events:none}\n  .nn-hero__svg{z-index:1}\n  .nn-hero .nn-wrap{padding-top:var(--s3)}\n  .nn-hero__ends{display:none}\n  .nn-hero__copy{grid-column:1/-1}\n  .nn-answer__grid{grid-column:1/-1; column-gap:var(--s5)}\n  /* about: photo first, full width and square, then the text */\n  .nn-about__grid{grid-template-columns:1fr}\n  .nn-about__img{position:relative; min-height:0; height:auto; aspect-ratio:1/1; max-height:100svh}\n  /* closer: text first, the head below it, larger, its neck running on into the white section */\n  .nn-closer{--hw:150vw; min-height:auto; padding:var(--s7) 0 calc(var(--hw)*0.375 + var(--s5)); background-size:var(--hw) auto; background-position:calc(50vw - var(--hw)*0.29) bottom}\n  .nn-closer p{grid-column:1/-1}\n\n  .nn-about__copy{padding:var(--s7) var(--m) var(--s8) calc(var(--m) + 24px); max-width:none}\n}\n@media (max-width:1199px){\n  .nn-wrap{padding-left:calc(var(--m) + 24px)} /* breathing room between the thread and the copy */\n  /* servicii: title | text, link under the text; same widths on every row */\n  .nn-row{grid-template-columns:minmax(0,1fr) minmax(0,1fr); row-gap:var(--s2); padding:var(--s6) 0}\n  .nn-row .nn-link{grid-column:2; justify-self:start}\n  .nn-row .nn-link{text-align:left}\n}\n@media (max-width:767px){\n  .nn-hero__media{height:132vw}\n  .nn{--g:16px; font-size:16px; line-height:24px}\n  .nn-wrap{grid-template-columns:repeat(4,minmax(0,1fr))}\n  .nn-wrap > *, .nn-hero__copy, .nn-knots__head, .nn-knots__list, .nn-closer p, .nn-answer .nn-h2, .nn-quote blockquote, .nn-testi__key, .nn-testi__body, .nn-book .nn-h2{grid-column:1/-1}\n  .nn-proof__emcc img{height:88px}\n  .nn-knots{padding-top:var(--s7)}\n  .nn-knots__list{margin-top:var(--s5); margin-left:0}\n  .nn-knots__list li{grid-template-columns:44px 1fr; font-size:18px; line-height:28px}\n  .nn-closer{--hw:250vw; margin-top:var(--s7)}\n  .nn-wrap, .nn-about__copy{padding-left:34px} /* room for the thread and its branches */\n  .nn-row{--div-x:-4px}\n  .nn-answer{padding:var(--s7) 0}\n  .nn-answer__grid{grid-template-columns:1fr; row-gap:var(--s5); margin-top:var(--s6)}\n  .nn-answer__word{font-size:38vw; top:var(--s5)}\n  .nn-testi__body{margin-top:var(--s3)}\n    .nn-serv{padding:var(--s7) 0}\n  .nn-row{grid-template-columns:minmax(0,1fr); row-gap:var(--s3); padding:var(--s7) 0}\n  .nn-row .nn-link{grid-column:1; justify-self:start}\n  .nn-about__grid{grid-template-columns:1fr}\n  .nn-about__copy{padding:var(--s7) var(--m) var(--s7) 34px}\n  .nn-quote{padding:var(--s8) 0 var(--s7)}\n}\n@media (prefers-reduced-motion:reduce){ .nn-hero{height:100svh} .nn *{transition:none!important} }\n\n/* preview only: grey wireframe on visible grid guides */\n.nn[data-wire] .nn-hero, .nn[data-wire] .nn-serv, .nn[data-wire] .nn-about{background:#d6d6d6!important; color:#222!important}\n.nn[data-wire] .nn-knots, .nn[data-wire] .nn-testi, .nn[data-wire] .nn-book{background:#efefef!important}\n.nn[data-wire] .nn-quote{background:#c8c8c8!important; color:#222!important}\n.nn[data-wire] *{color:#222!important}\n.nn[data-wire] .nn-closer, .nn[data-wire] .nn-about__img{background-color:#bbb!important; background-blend-mode:luminosity}\n.nn[data-wire] .nn-hero__svg path{stroke:#555!important}\n.nn[data-wire] .nn-line, .nn[data-wire] .nn[data-wire] img{filter:grayscale(1)!important}\n.nn[data-wire] .nn-wrap{background-image:repeating-linear-gradient(90deg,rgba(220,40,40,.07) 0 calc((100% - 11*var(--g))/12),transparent 0 calc((100% - 11*var(--g))/12 + var(--g))); background-clip:content-box; background-origin:content-box}\n";
  var MARKUP = { a: "<div class=\"nn\" lang=\"ro\">\n\n<!-- 1 · HERO -->\n<section class=\"nn-hero\" id=\"nn-hero\">\n  <div class=\"nn-hero__pin\">\n    <div class=\"nn-hero__media\">\n      <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/ba7c1699-fba0-4a6a-8579-4482b6eb02d0/_DSC6168.jpg?format=2500w\" alt=\"Nicoleta Neghina, zâmbind, cu bărbia sprijinită în palmă\" fetchpriority=\"high\">\n      <svg class=\"nn-hero__svg\" aria-hidden=\"true\"><path id=\"nn-tangle\"/></svg>\n    </div>\n    <div class=\"nn-wrap\">\n      <div class=\"nn-hero__copy\">\n        <h1 class=\"nn-h1\">Coaching pentru echipe care au nevoie să gândească mai clar, să aibă mai multă încredere și să livreze mai bine.</h1>\n        <p class=\"nn-lead nn-hero__sub\">Lucrez cu manageri și echipe care construiesc sau conduc o divizie, un hub sau o echipă nouă în companii în creștere, transformând comunicarea încâlcită, rolurile neclare și încrederea blocată în acțiune clară.</p>\n      </div>\n    </div>\n    <div class=\"nn-hero__ends\" aria-hidden=\"true\"><span>Spaghetti Brain</span><span>Untangler</span></div>\n  </div>\n</section>\n\n<!-- 2 · NODURILE -->\n<section class=\"nn-knots\" id=\"nn-noduri\">\n  <div class=\"nn-wrap\">\n    <h2 class=\"nn-h2 nn-knots__head\">Recunoști ceva din toate astea?</h2>\n    <ol class=\"nn-knots__list\">\n      <li>Cel mai bun manager al tău nu poate delega și se epuizează.</li>\n      <li>Ședințele se lungesc. Deciziile nu se mai țin.</li>\n      <li>Feedback-ul e ori prea blând, ori prea tăios.</li>\n      <li>Echipa e politicoasă pe Slack și tensionată în persoană.</li>\n      <li>Strategia e clară în prezentare, haotică în execuție.</li>\n      <li>Ai pornit un proiect, o echipă sau o divizie nouă, și toată lumea se așteaptă să funcționeze rapid.</li>\n    </ol>\n  </div>\n  <div class=\"nn-closer\" role=\"img\" aria-label=\"Un cap plin de spaghete, din care o furculiță trage un fir\">\n    <div class=\"nn-wrap\"><p>Nu ai o problemă de talent. Ai lucruri încâlcite, în felul de a gândi, în dinamici, în felul în care funcționează de fapt lucrurile, iar descâlcirea lor cere mai mult decât o discuție.</p></div>\n  </div>\n  <div class=\"nn-answer\">\n    <p class=\"nn-answer__word\" aria-hidden=\"true\">Ce fac</p>\n    <div class=\"nn-wrap\">\n      <h2 class=\"nn-h2\"><span class=\"nn-sr\">Ce fac: </span>Ajut echipele să descâlcească felul în care gândesc, felul în care lucrează și ce le ține pe loc fără să fie spus, prin experiențe directe, nu doar prin conversație.</h2>\n      <div class=\"nn-answer__grid\">\n        <div><h3 data-untangle>Claritate înainte de schimbare</h3><p>Găsim unde e, de fapt, încâlcirea înainte să tragem de ceva.</p></div>\n        <div><h3 data-untangle>Autenticitatea ca instrument</h3><p>Un leadership asumat, nu interpretat, rezistă și crește odată cu echipa.</p></div>\n        <div><h3 data-untangle>Un spațiu sigur, dar nu comod</h3><p>Fără judecată, dar te voi provoca.</p></div>\n        <div><h3 data-untangle>Experiență, nu doar cuvinte</h3><p>Instrumente vizuale, tactile și de mapare sistemică fac vizibil ce era încâlcit, nu doar discutat.</p></div>\n      </div>\n    </div>\n  </div>\n</section>\n\n<!-- 3 · SERVICII -->\n<section class=\"nn-serv\" id=\"nn-servicii\">\n  <div class=\"nn-wrap\">\n    <p class=\"nn-label\">Servicii</p>\n    <div>\n      <div class=\"nn-row\">\n        <h3>Coaching de echipă<span class=\"nn-meta\">Parteneriate de 6–12 luni</span></h3>\n        <p>Descâlcim felul în care echipa ta gândește, decide și lucrează împreună, cu instrumente practice, nu cu prelegeri.</p>\n        <a class=\"nn-link\" href=\"#nn-programare\">Programează o discuție ▸</a>\n      </div>\n      <div class=\"nn-row\">\n        <h3>Dezvoltare de leadership<span class=\"nn-meta\">Parteneriate de 3–6 luni</span></h3>\n        <p>Un partener de gândire pentru managerul care duce pe umeri o echipă complexă.</p>\n        <a class=\"nn-link\" href=\"#nn-programare\">Programează o discuție ▸</a>\n      </div>\n      <div class=\"nn-row\">\n        <h3>Workshopuri<span class=\"nn-meta\">La cerere</span></h3>\n        <p>Sesiuni de jumătate de zi sau zi întreagă despre comunicare, feedback, reziliență și construirea unui spațiu sigur.</p>\n        <a class=\"nn-link\" href=\"#nn-programare\">Cere un workshop ▸</a>\n      </div>\n      <div class=\"nn-row\">\n        <h3>Sesiunea de Claritate<span class=\"nn-meta\">Pentru tine, unu la unu · 90 de minute, online</span></h3>\n        <p>Desfacem, împreună, nodul cel mai încurcat de acum. Pleci cu un singur fir clar și un document scurt de sinteză.</p>\n        <a class=\"nn-link\" href=\"/sesiunea-de-claritate\">Detalii ▸</a>\n      </div>\n      <div class=\"nn-row\">\n        <h3>Safe Transitions<span class=\"nn-meta\">Pentru tine, unu la unu · 7 sesiuni</span></h3>\n        <p>Un program de coaching pentru femei în leadership aflate la o cotitură profesională: revenire din concediu, promovare sau schimbare de direcție.</p>\n        <a class=\"nn-link\" href=\"/safe-transitions\">Detalii ▸</a>\n      </div>\n      <div class=\"nn-row\">\n        <h3>Kintsugi<span class=\"nn-meta\">Atelier în București, open sau privat pentru echipe</span></h3>\n        <p>Spargi un bol, îl lipești cu aur și pleci acasă cu el.</p>\n        <a class=\"nn-link\" href=\"/kintsugi\">Detalii ▸</a>\n      </div>\n    </div>\n  </div>\n</section>\n\n<!-- 4 · DESPRE -->\n<section class=\"nn-about\" id=\"nn-despre\">\n  <div class=\"nn-about__grid\">\n    <div class=\"nn-about__img\" role=\"img\" aria-label=\"Nicoleta cu un castron de spaghete pe cap\"></div>\n    <div class=\"nn-about__copy\">\n      <p class=\"nn-label\">Despre</p>\n      <h2 class=\"nn-h2\">Bună! Sunt Nicoleta, <span>Spaghetti Brain Untangler</span></h2>\n      <p class=\"nn-lead\">Misiunea mea este să ajut oamenii să dizolve gardurile imaginare care îi țin departe de tot ce pot fi.</p>\n      <p>De-a lungul celor peste 20 de ani petrecuți în HR și dezvoltare organizațională, am învățat să mă uit mai întâi la om: cine e, cum gândește, ce îl blochează, și apoi la contextul în care se află: echipa, organizația, sistemul din jurul lui. Am recrutat, am făcut parte din echipa care a construit un business unit de la zero și am rămas suficient de mult încât să văd oamenii pe care i-am angajat chiar crescând.</p>\n      <p>Când am început să lucrez cu echipe, am realizat ceva simplu, dar care mi-a schimbat practic tot felul de a lucra: echipele sunt, la rândul lor, parte dintr-un sistem. Aceleași noduri pe care le desfac la nivel de persoană apar și la nivel de echipă, doar că acolo poartă alte nume: roluri neclare, comunicare încâlcită, încredere erodată.</p>\n      <p>Azi lucrez mai ales cu echipe și cu managerii care le conduc, ajutându-i să gândească mai clar, împreună. Dacă tu cauți, în schimb, coaching individual, ai mai sus programele potrivite pentru tine.</p>\n      <p>Coach acreditat internațional, mamă de două ori, incurabil curioasă despre ce sunt oamenii cu adevărat capabili să facă atunci când zgomotul se limpezește.</p>\n      <div class=\"nn-about__cur\">\n        <p>Curiozitatea e superputerea MEA!</p>\n        <p>Un spațiu de autenticitate și siguranță, mereu.</p>\n      </div>\n      <div class=\"nn-proof\">\n        <p class=\"nn-proof__stats\"><span><b>20+</b> ani</span><span><b>60+</b> organizații</span><span><b>300+</b> clienți</span><span><b>1500+</b> ore de coaching</span><span><b>350+</b> ore de coaching de echipă și grup</span></p>\n        <div class=\"nn-proof__logos\">\n          <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/fc86f86b-5e52-4ffc-a042-b49fb710c5dd/download.png?format=300w\" alt=\"redShift\">\n          <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/e439ab93-b440-458c-a0f0-ab01d2c7e7a4/Bitdefender_B-r.png?format=300w\" alt=\"Bitdefender\">\n          <img class=\"is-wide\" src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/e5eba614-7f52-4ceb-ad38-835f061d39dc/endava-logo.webp?format=300w\" alt=\"Endava\">\n          <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/b5306eac-9802-4bce-9904-ec160ddb6769/Adobe_Corporate_Vertical_Lockup_Red_RGB%5B1%5D.png?format=300w\" alt=\"Adobe\">\n        </div>\n        <img class=\"nn-proof__badges\" src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/ed13e686-5432-42af-a5a4-bea5e98f9f41/Acreditari+2026.png?format=1500w\" alt=\"Acreditări: ICF PCC, Prosci Certified Change Practitioner, Certified Transformational Coach Advanced, Positive Intelligence, SolutionsAcademy Team Coach\">\n        <div class=\"nn-proof__emcc\">\n          <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/43ca4a9c-9616-4355-a272-63d242a62b4d/EIA-SP.png?format=750w\" alt=\"EMCC Global Individual Accreditation, Senior Practitioner\">\n          <img src=\"https://images.squarespace-cdn.com/content/v1/628f1bb9d8d7d806d63d66e2/bbffa59c-a804-4d42-9d7f-f12acdc3a8e3/ITCA-P.png?format=750w\" alt=\"EMCC Global Individual Team Coaching Accreditation, Practitioner\">\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n\n<section class=\"nn-quote\">\n  <div class=\"nn-wrap\"><blockquote>Nu vedem lucrurile așa cum <em>SUNT</em>, le vedem așa cum <em>SUNTEM</em> noi.</blockquote></div>\n</section>\n\n<!-- 5 · TESTIMONIALE: each voice hangs on the page thread (programarea e în blocul B) -->\n<section class=\"nn-testi\" lang=\"en\">\n  <blockquote class=\"nn-testi__item\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>…in only 3 months, I have seen significant improvements in multiple areas.</p><footer>Alina C.<span>Senior PM</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>Overall Nicoleta helped us express more of what we are as individuals, share what's in our minds with the rest of the team, and trust that this is a safe space. Working with teams for more than 10 years, I usually see that effective collaboration, trust and vulnerability are skills teams achieve somewhere in the space of 6 months, while now, in only 3 months, I have seen significant improvements in multiple areas.</p>\n      </div>\n    </div>\n  </blockquote>\n  <blockquote class=\"nn-testi__item\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>This coaching process instilled in us the courage to be more open and vulnerable with each other.</p><footer>Aniela F.<span>HR Manager</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>This coaching process instilled in us the courage to be more open and vulnerable with each other. It heightened our awareness of our patterns and challenges, emphasizing the importance of consciously cultivating a trustworthy environment.</p>\n      </div>\n    </div>\n  </blockquote>\n  <blockquote class=\"nn-testi__item\" lang=\"ro\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>Dacă ar fi să descriu într-un singur cuvânt experiența sesiunilor, cel mai sugestiv cuvânt ar fi: conștientizarea.</p><footer>Maria P.<span>Software developer</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>Dacă ar fi să descriu într-un singur cuvânt experiența sesiunilor, cel mai sugestiv cuvânt ar fi: conștientizarea. Că tot ce spun și ce nu spun are un impact asupra echipei. Că pot să întreb când nu îmi e clar, chiar dacă de mai multe ori. Desigur, toate acestea nu se aplică doar la job.</p>\n      </div>\n    </div>\n  </blockquote>\n  <blockquote class=\"nn-testi__item\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>The conversations I had with Nicoleta helped me find other solutions to my problems.</p><footer>Valentin Z.<span>Senior Manager</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>When I contacted Nicoleta, it was 2 months after I started working in a manager role for a team of engineers. It was a period when I had received a negative feed from the company's founders: the results are missing, the team is not motivated enough. I only saw my colleagues in the office for a week before the Corona virus restrictions were put in place. And that was just one of the reasons I was not suitable for my role, this is what I was telling to myself. The conversations I had with Nicoleta helped me find other solutions to my problems.</p>\n          <p>What was different is that I made a habit of looking more closely at the options I have in front of me. A habit of observing my emotional response to those choices. I have discovered that I am able to make decisions and act in the right direction for myself and those around me. Especially when my emotions told me not to do anything, not to open a difficult subject, to ignore the problems until they became so big that they demanded my full attention in the most “heroic” way possible.</p>\n          <p>The coaching program was about me, with all my weaknesses and all my strengths. I recommend a coaching program to anyone. Nicoleta is an effective and resourceful partner to keep you honest with yourself on the path you are on to a better life, in any way you define a better life for yourself.</p>\n      </div>\n    </div>\n  </blockquote>\n  <blockquote class=\"nn-testi__item\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>Nicoleta is one of the most enthusiastic professionals I had the pleasure to work with.</p><footer>Miguel Fernandes<span>Head of SOC &amp; Cybersecurity</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>Nicoleta is one of the most enthusiastic professionals I had the pleasure to work with. It is not just about doing the work, the way she supports the customer and looks after the goals achievement, simply make me think how grateful I am for the path we did. I hope to keep collaborating with Nicoleta and continue the rest of the way I already traced. Thanks coach!</p>\n      </div>\n    </div>\n  </blockquote>\n  <blockquote class=\"nn-testi__item\">\n    <div class=\"nn-wrap\">\n      <div class=\"nn-testi__key\"><p>Really attentive, active listener.</p><footer>Rui Soares<span>Risk Management</span></footer></div>\n      <div class=\"nn-testi__body\">\n          <p>Really attentive, active listener. Don't let go of any point that bothers/worries/surfaces me.</p>\n          <p>Conducts sessions in a pleasant, easy way, even when asking the hard questions, provoking/making me confront myself.</p>\n          <p>Searches and proposes, without imposing or forcing, tools, approaches, thoughts to consider, incentivizes experimenting.</p>\n          <p>Works on me being responsible, owning it, for working on improving between sessions, homework!</p>\n          <p>Relentlessly nudges for me owning, really owning what I want to address, so we can cocreate, so I can sort it out by myself, sharing the process with me on driver's seat, both pedalling.</p>\n          <p>Centered on personal development by my request, looking on how to address traits, characteristics to improve and adjust/address in order to become more effective at work and life.</p>\n      </div>\n    </div>\n  </blockquote>\n</section>\n\n</div>\n", b: "<div class=\"nn\" lang=\"ro\">\n<section class=\"nn-book\" id=\"nn-programare\">\n  <div class=\"nn-wrap\">\n    <h2 class=\"nn-h2\">Hai să vedem dacă ne potrivim</h2>\n    <div class=\"nn-book__cal\">\n      <div class=\"calendly-inline-widget\" data-url=\"https://calendly.com/nicoleta-neghina-coach/30min?hide_gdpr_banner=1&amp;background_color=fbf3ec\" style=\"min-width:320px;height:700px;\"></div>\n    </div>\n  </div>\n</section>\n</div>\n" };
/* Behaviour for blocks A + B. Called once, after both mounts are filled. */
function nnInit(){
  var hero=document.getElementById('nn-hero'), path=document.getElementById('nn-tangle');
  if(!hero||!path) return;
  var media=hero.querySelector('.nn-hero__media'), img=media.querySelector('img');
  var svg=path.ownerSVGElement, N=420, U=[], T=[], L=[], i, LINK=null;

  /* the tangle: a looping scribble (her "busy overthinking" mark), deterministic, in unit space */
  for(i=0;i<N;i++){
    var t=i/(N-1)*Math.PI*2*5.2;
    var r=1+0.4*Math.sin(t*0.37)+0.23*Math.sin(t*1.9+1.3);
    U.push([r*Math.cos(t)+0.27*Math.sin(t*2.3), r*0.95*Math.sin(t*1.07)+0.2*Math.cos(t*3.1)]);
  }

  /* the tangle sits at 2 o'clock from her face, where her gaze goes, in photo coordinates (0..1) */
  var PHOTO_AR=2500/1667, SPOT={x0:0.50, x1:0.72, y0:0.23, y1:0.47};

  /* map a photo-space box to the media box, honouring object-fit:cover + object-position */
  function photoBox(W,H){
    var pos=getComputedStyle(img).objectPosition.split(' ').map(function(v){ return parseFloat(v)/100; });
    var sw, sh;
    if(W/H>PHOTO_AR){ sw=W; sh=W/PHOTO_AR; } else { sh=H; sw=H*PHOTO_AR; }
    var ox=(W-sw)*(pos[0]||0), oy=(H-sh)*(isNaN(pos[1])?0.5:pos[1]);
    return {x0:ox+SPOT.x0*sw, x1:ox+SPOT.x1*sw, y0:oy+SPOT.y0*sh, y1:oy+SPOT.y1*sh};
  }

  function mobile(){ return window.innerWidth<768; }
  function stacked(){ return window.innerWidth<1024; } /* hero: photo above copy, not pinned */

  function layout(){
    var b=svg.getBoundingClientRect(), W=b.width, H=b.height, mob=stacked();
    var m=Math.min(Math.max(20,window.innerWidth*0.06),96);
    svg.setAttribute('viewBox','0 0 '+W.toFixed(0)+' '+H.toFixed(0));
    var ib=img.getBoundingClientRect(), pb=photoBox(ib.width,ib.height), dx=ib.left-b.left, dy=ib.top-b.top;
    var box={x0:pb.x0+dx, x1:pb.x1+dx, y0:pb.y0+dy, y1:pb.y1+dy};
    /* keep clear of the Squarespace header on desktop, and of the screen edges */
    var top=mob?Math.max(box.y0,88):Math.max(box.y0,H*0.14);
    /* desktop: stop short of the copy column so the tangle never touches the headline */
    var copyLeft=hero.querySelector('.nn-hero__copy').getBoundingClientRect().left-b.left;
    var bx0=Math.max(box.x0,m), bx1=Math.min(box.x1,W-m,mob?W:copyLeft-40), by0=top, by1=Math.max(box.y1,top+80);
    if(bx1-bx0<80) bx0=bx1-80;
    var ux=U.map(function(u){return u[0];}), uy=U.map(function(u){return u[1];});
    var ux0=Math.min.apply(0,ux), ux1=Math.max.apply(0,ux), uy0=Math.min.apply(0,uy), uy1=Math.max.apply(0,uy);
    var s=Math.min((bx1-bx0)/(ux1-ux0),(by1-by0)/(uy1-uy0));
    var cx=(bx0+bx1)/2-(ux0+ux1)/2*s, cy=(by0+by1)/2-(uy0+uy1)/2*s;
    /* the straight line it becomes: along the bottom, between the two end labels on desktop */
    var mediaLeft=b.left-hero.getBoundingClientRect().left;
    var y=mob?H*0.9:H*0.92, x0=(mob?m:m+150)-mediaLeft, x1=(mob?W-m:window.innerWidth-m-110)-mediaLeft;
    T=U.map(function(u){ return [cx+u[0]*s, cy+u[1]*s]; });
    L=[]; for(var k=0;k<N;k++) L.push([x0+(x1-x0)*k/(N-1), y]);
    /* the link: from the line's left end, under the SPAGHETTI BRAIN label, to the page thread in the left margin */
    if(!LINK){ LINK=document.createElementNS('http://www.w3.org/2000/svg','path'); LINK.setAttribute('pathLength','1'); LINK.setAttribute('stroke-dasharray','1'); LINK.style.strokeWidth='3px'; svg.appendChild(LINK); }
    var mxp=Math.min(Math.max(20,window.innerWidth*0.06),96)/2-b.left, yh=y+(H-y)*0.5, rr=Math.min(14,(H-y)*0.25,Math.abs(x0-mxp)/2);
    LINK.setAttribute('d','M'+x0.toFixed(1)+' '+y.toFixed(1)+'Q'+x0.toFixed(1)+' '+yh.toFixed(1)+' '+(x0-rr).toFixed(1)+' '+yh.toFixed(1)+'L'+(mxp+rr).toFixed(1)+' '+yh.toFixed(1)+'Q'+mxp.toFixed(1)+' '+yh.toFixed(1)+' '+mxp.toFixed(1)+' '+(yh+rr).toFixed(1)+'L'+mxp.toFixed(1)+' '+H.toFixed(1));
  }

  function ease(x){ return x<0?0:x>1?1:x*x*(3-2*x); }
  function draw(p){
    var d='';
    for(var k=0;k<N;k++){
      /* unravel from the start of the thread: early points straighten first */
      var e=ease(p*1.7 - (k/N)*0.7);
      var x=T[k][0]+(L[k][0]-T[k][0])*e, y=T[k][1]+(L[k][1]-T[k][1])*e;
      d+=(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
    }
    path.setAttribute('d',d);
    /* the link draws in once the line is nearly straight; stacked layouts reach that earlier */
    if(LINK){ var a0=stacked()?0.45:0.8, a1=stacked()?0.75:1; LINK.setAttribute('stroke-dashoffset',(1-ease((p-a0)/(a1-a0))).toFixed(3)); }
  }

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines=[].slice.call(document.querySelectorAll('.nn [data-draw]'));
  function onScroll(){
    var r=hero.getBoundingClientRect();
    /* desktop: the pinned run; mobile: while the photo scrolls away */
    var span=stacked()?media.offsetHeight*0.8:hero.offsetHeight-window.innerHeight;
    var p=reduce?0:Math.min(1,Math.max(0,-r.top/Math.max(1,span)));
    draw(p);
    extras();
    lines.forEach(function(el){
      var b=el.parentNode.getBoundingClientRect(), vh=window.innerHeight;
      var q=reduce?1:Math.min(1,Math.max(0,(vh*0.75-b.top)/Math.max(1,b.height)));
      el.style.setProperty('--p',q.toFixed(3));
    });
  }
  /* the page thread: a looped cord (prolate cycloid) that straightens above the reading point */
  var NS='http://www.w3.org/2000/svg';
  function mk(tag,attrs,parent){ var el=document.createElementNS(NS,tag); for(var a in attrs) el.setAttribute(a,attrs[a]); if(parent) parent.appendChild(el); return el; }
  function smooth(x){ return x<0?0:x>1?1:x*x*(3-2*x); }
  /* ONE thread for the whole page: it leaves the hero line, runs down the left margin (looped below the
     reading point, straight above it), branches into the Servicii dividers and the quote, ties a knot per
     testimonial, and ends as the underline of the booking heading. Drawn in one overlay on <body>. */
  var over=mk('svg',{'class':'nn-thread','aria-hidden':'true'});
  /* Squarespace: main#page is z 9, the fixed header z 10. At z 10 and placed BEFORE the header in the DOM,
     the thread paints over the content but under the header. */
  over.style.cssText='position:absolute;left:0;top:0;pointer-events:none;overflow:visible;z-index:10';
  document.body.insertBefore(over,document.body.firstChild);
  var tg=mk('linearGradient',{id:'nn-tg',gradientUnits:'userSpaceOnUse',x1:0,x2:0},mk('defs',{},over));
  mk('stop',{offset:0,'stop-color':'#D25E4C','stop-opacity':1},tg); mk('stop',{offset:1,'stop-color':'#D25E4C','stop-opacity':.35},tg);
  var main=mk('path',{fill:'none',stroke:'url(#nn-tg)','stroke-linecap':'round','stroke-linejoin':'round'},over);
  var twigs=mk('path',{fill:'none',stroke:'#D25E4C','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},over);
  var dot=mk('circle',{r:5,fill:'#D25E4C'},over);
  /* her loop glyph (same as the Servicii dividers), 56 x 28 */
  var GLYPH=[[0,14],'H',8,'C',[16,14],[20,4],[29,4],'C',[37,4],[40,13],[34,20],'C',[28,26],[17,23],[21,15],'C',[25,7],[39,14],[56,14]];
  function glyph(gx,gy,sc){ var o='', i; for(i=0;i<GLYPH.length;i++){ var g=GLYPH[i];
      if(typeof g==='string') o+=g; else if(typeof g==='number') o+=(gx+g*sc).toFixed(1)+' '; else o+=(i===0?'M':'')+(gx+g[0]*sc).toFixed(1)+' '+(gy+(g[1]-14)*sc).toFixed(1)+' '; }
    return o; }
  var PG={};
  function pageLayout(){
    var o=over.getBoundingClientRect(), mob=mobile(), vw=window.innerWidth;
    var m=Math.min(Math.max(20,vw*0.06),96), tx=m/2;
    function Y(r){ return r-o.top; }
    var hb=stacked()?svg.getBoundingClientRect().bottom:hero.getBoundingClientRect().bottom;
    var book=document.querySelector('.nn-book .nn-h2'), lastT=[].slice.call(document.querySelectorAll('.nn-testi__item')).pop();
    var endY, endX;
    if(book){
      var rg=document.createRange(); rg.selectNodeContents(book); var rs=rg.getClientRects(), lr=rs[rs.length-1]||book.getBoundingClientRect();
      endY=Y(book.getBoundingClientRect().bottom)+16; endX=lr.right-o.left;
    } else { endY=Y(lastT?lastT.getBoundingClientRect().bottom:hb+400); endX=tx; }
    var anchors=[], knots=[], tw='';
    /* a branch: leaves the thread going down, bends right and arrives level at x2 */
    function branch(y,x2){ var dx=x2-tx, r=Math.max(12,Math.min(40,dx)), e=Math.min(x2,tx+r); anchors.push(y);
      return 'M'+tx+' '+(y-r).toFixed(1)+'C'+tx+' '+(y-r*.45).toFixed(1)+' '+(tx+(e-tx)*.45).toFixed(1)+' '+y.toFixed(1)+' '+e.toFixed(1)+' '+y.toFixed(1)+(x2>e?'L'+x2.toFixed(1)+' '+y.toFixed(1):''); }
    [].forEach.call(document.querySelectorAll('.nn-row + .nn-row'),function(r){
      var b=r.getBoundingClientRect(), off=parseFloat(getComputedStyle(r,'::before').left)||0;
      tw+=branch(Y(b.top), b.left-o.left+off);
    });
    /* the principles' underlines in the first column hang off the thread too */
    [].forEach.call(document.querySelectorAll('.nn-untangle'),function(u){
      var b=u.getBoundingClientRect(); if(b.left>vw*0.45) return;
      tw+=branch(Y(b.top+b.height/2), b.left-o.left+4);
    });
    var bq=document.querySelector('.nn-quote blockquote');
    if(bq){
      var qb=bq.getBoundingClientRect(), qx=qb.left-o.left;
      if(mob){ /* phone: the branch arrives above the quote and ends in her loop */
        var yq=Y(qb.top)-30; tw+=branch(yq,qx)+glyph(qx,yq,0.9).replace(/^M[^A-Z]*/,'L'+qx.toFixed(1)+' '+yq.toFixed(1)+' ');
      } else {
        var lh=parseFloat(getComputedStyle(bq).lineHeight)||qb.height/3, yq2=Y(qb.top)+lh*0.55, gx=qx-56*1.4-14;
        tw+=branch(yq2,gx)+glyph(gx,yq2,1.4).replace(/^M[^A-Z]*/,'L'+gx.toFixed(1)+' '+yq2.toFixed(1)+' ');
      }
    }
    [].forEach.call(document.querySelectorAll('.nn-testi__item'),function(it){ var y=Y(it.getBoundingClientRect().top)+48; knots.push(y); anchors.push(y+25); });
    anchors.push(endY); anchors.push(Y(hb)-60);
    PG={o:o, tx:tx, y0:Y(hb), endY:endY, endX:endX, anchors:anchors, knots:knots, mob:mob, r:Math.max(3,m*0.15)};
    over.setAttribute('width',Math.ceil(document.documentElement.clientWidth)); over.setAttribute('height',Math.ceil(endY+40));
    over.style.width=document.documentElement.clientWidth+'px'; over.style.height=Math.ceil(endY+40)+'px';
    twigs.setAttribute('d',tw); main.setAttribute('stroke-width',3); /* one line width on the whole page */
    dot.setAttribute('cx',endX.toFixed(1)); dot.setAttribute('cy',endY.toFixed(1));
  }
  function drawPage(){
    if(PG.endY==null) return;
    var o=over.getBoundingClientRect(), front=window.innerHeight*0.6-o.top;
    var tx=PG.tx, r=PG.r, d=r*1.7, ramp=Math.max(120,r*12), flat=reduce||PG.mob, KR=PG.mob?5:(window.innerWidth<1200?6:8), KD=PG.mob?6:(window.innerWidth<1200?9:13), KL=Math.PI*2*KR;
    var yEnd=PG.endY-24, s='M'+tx+' '+PG.y0.toFixed(1), y=PG.y0;
    function anchorF(yb){ var f=1; for(var i=0;i<PG.anchors.length;i++){ var q=Math.abs(yb-PG.anchors[i]); if(q<120) f=Math.min(f,smooth((q-30)/90)); } return f; }
    while(y<yEnd){
      var inK=-1; for(var j=0;j<PG.knots.length;j++){ if(y>=PG.knots[j]-2 && y<=PG.knots[j]+KL+2){ inK=j; break; } }
      var k=flat?0:d*smooth((y-front)/ramp)*anchorF(y);
      var step=inK>=0?1.5:(k>0.5?Math.min(3,r*0.35):10);
      y=Math.min(yEnd,y+step);
      var u=y/r, x=tx+k*Math.cos(u), yy=y-k*Math.sin(u);
      if(inK>=0){ var t=(y-PG.knots[inK])/KR; if(t>=0&&t<=Math.PI*2){ x+=KD*(1-Math.cos(t)); yy+=KD*Math.sin(t); } }
      s+='L'+x.toFixed(1)+' '+yy.toFixed(1);
    }
    s+='Q'+tx+' '+PG.endY.toFixed(1)+' '+(tx+24)+' '+PG.endY.toFixed(1)+'L'+PG.endX.toFixed(1)+' '+PG.endY.toFixed(1);
    main.setAttribute('d',s);
    tg.setAttribute('y1',front.toFixed(0)); tg.setAttribute('y2',(front+ramp*1.5).toFixed(0));
  }

  /* each principle gets its own small tangle that pulls straight as it scrolls through view */
  var untangles=[].slice.call(document.querySelectorAll('.nn [data-untangle]')).map(function(h){
    var sv=mk('svg',{'class':'nn-untangle','aria-hidden':'true'}); h.parentNode.insertBefore(sv,h.nextSibling);
    return {svg:sv, path:mk('path',{stroke:'#D25E4C','stroke-width':3},sv)};
  });
  function drawUntangle(t){
    var b=t.svg.getBoundingClientRect(), W=b.width, H=b.height, vh=window.innerHeight; if(!W) return;
    var p=reduce?1:Math.min(1,Math.max(0,(vh*0.9-b.top)/(vh*0.45)));
    var n=6, T=Math.PI*2*n, r=(W-8)/T, d=Math.min(r*2.2,H/2-2), cy=H/2, s='';
    for(var k=0;k<=96;k++){
      var u=T*k/96, e=smooth(p*1.6-(k/96)*0.6), dd=d*(1-e);
      s+=(k?'L':'M')+(4+r*u-dd*Math.sin(u)).toFixed(1)+' '+(cy+dd*Math.cos(u)).toFixed(1);
    }
    t.path.setAttribute('d',s);
  }

  var answer=document.querySelector('.nn-answer');
  function extras(){
    drawPage();
    untangles.forEach(drawUntangle);
    if(answer){
      var a=answer.getBoundingClientRect(), vh=window.innerHeight;
      answer.style.setProperty('--p',Math.min(1,Math.max(0,(vh-a.top)/(vh+a.height))).toFixed(3));
    }
  }

  var ticking=false;
  function req(){ if(!ticking){ ticking=true; requestAnimationFrame(function(){ ticking=false; onScroll(); }); } }
  function relayout(){ layout(); pageLayout(); onScroll(); }
  relayout();
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',relayout);
  if(!img.complete) img.addEventListener('load',relayout);
  window.addEventListener('load',relayout);
  /* Calendly, fonts and images change the page height after load */
  if('ResizeObserver' in window){ var rq=false; new ResizeObserver(function(){ if(!rq){ rq=true; requestAnimationFrame(function(){ rq=false; relayout(); }); } }).observe(document.body); }
}

  function head(){
    var h = document.head;
    if (!document.getElementById('nn-fonts')) {
      [['preconnect','https://fonts.googleapis.com'],['preconnect','https://fonts.gstatic.com',1]].forEach(function(p){
        var l = document.createElement('link'); l.rel = p[0]; l.href = p[1]; if (p[2]) l.crossOrigin = ''; h.appendChild(l);
      });
      var f = document.createElement('link'); f.id = 'nn-fonts'; f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap&subset=latin-ext';
      h.appendChild(f);
    }
    if (!document.getElementById('nn-css')) { var s = document.createElement('style'); s.id = 'nn-css'; s.textContent = CSS; h.appendChild(s); }
  }
  function mount(){
    head();
    var hasB = false;
    [].forEach.call(document.querySelectorAll('[data-nn-mount]'), function(el){
      var k = el.getAttribute('data-nn-mount');
      if (el.getAttribute('data-nn-ready') || !MARKUP[k]) return;
      el.setAttribute('data-nn-ready', '1'); el.innerHTML = MARKUP[k];
      if (k === 'b') hasB = true;
    });
    if (hasB && !document.getElementById('nn-calendly')) {
      var c = document.createElement('script'); c.id = 'nn-calendly'; c.async = true;
      c.src = 'https://assets.calendly.com/assets/external/widget.js'; document.body.appendChild(c);
    }
    nnInit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
