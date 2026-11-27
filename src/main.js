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
