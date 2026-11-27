/* Behaviour for blocks A + B. Called once, after both mounts are filled. */
function nnInit(){
  var hero=document.getElementById('nn-hero'), path=document.getElementById('nn-tangle');
  if(!hero||!path) return;
  var media=hero.querySelector('.nn-hero__media'), img=media.querySelector('img');
  var svg=path.ownerSVGElement, N=420, U=[], T=[], L=[], i;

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

  function layout(){
    var b=svg.getBoundingClientRect(), W=b.width, H=b.height, mob=mobile();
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
  }

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines=[].slice.call(document.querySelectorAll('.nn [data-draw]'));
  function onScroll(){
    var r=hero.getBoundingClientRect();
    /* desktop: the pinned run; mobile: while the photo scrolls away */
    var span=mobile()?media.offsetHeight*0.8:hero.offsetHeight-window.innerHeight;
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
  var threads=[].slice.call(document.querySelectorAll('.nn [data-thread]')).map(function(el,n){
    var sv=mk('svg',{'aria-hidden':'true'},el), id='nn-tg-'+n;
    var g=mk('linearGradient',{id:id,gradientUnits:'userSpaceOnUse',x1:0,x2:0},mk('defs',{},sv));
    mk('stop',{offset:0,'stop-color':'#D25E4C','stop-opacity':1},g); mk('stop',{offset:1,'stop-color':'#D25E4C','stop-opacity':.35},g);
    var pa=mk('path',{stroke:'url(#'+id+')'},sv);
    return {el:el,svg:sv,grad:g,path:pa};
  });
  function drawThread(t){
    var w=t.el.offsetWidth, h=t.el.offsetHeight; if(!h) return;
    var x0=w/2, r=Math.max(3,w*0.15), d=r*1.7, sw=w<40?2:3;
    var front=window.innerHeight*0.6-t.el.getBoundingClientRect().top, ramp=Math.max(120,r*12);
    var s='', T=h/r, dt=Math.PI/9;
    for(var u=0;u<=T+dt;u+=dt){
      var yb=Math.min(h,r*u), k=reduce?0:d*smooth((yb-front)/ramp);
      var x=x0+k*Math.cos(u), y=yb-k*Math.sin(u);
      s+=(s?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
    }
    t.path.setAttribute('d',s); t.path.setAttribute('stroke-width',sw);
    t.grad.setAttribute('y1',front.toFixed(0)); t.grad.setAttribute('y2',(front+ramp*1.5).toFixed(0));
  }

  /* each principle gets its own small tangle that pulls straight as it scrolls through view */
  var untangles=[].slice.call(document.querySelectorAll('.nn [data-untangle]')).map(function(h){
    var sv=mk('svg',{'class':'nn-untangle','aria-hidden':'true'}); h.parentNode.insertBefore(sv,h.nextSibling);
    return {svg:sv, path:mk('path',{stroke:'#D25E4C','stroke-width':2.5},sv)};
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
    threads.forEach(drawThread);
    untangles.forEach(drawUntangle);
    if(answer){
      var a=answer.getBoundingClientRect(), vh=window.innerHeight;
      answer.style.setProperty('--p',Math.min(1,Math.max(0,(vh-a.top)/(vh+a.height))).toFixed(3));
    }
  }

  /* the quote: SUNT becomes SUNTEM once it is on screen */
  var quote=document.querySelector('.nn-quote');
  if(quote){
    if(reduce||!('IntersectionObserver' in window)) quote.classList.add('is-in');
    else { var qio=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ quote.classList.add('is-in'); qio.disconnect(); } }); },{threshold:.5}); qio.observe(quote); }
  }

  var ticking=false;
  function req(){ if(!ticking){ ticking=true; requestAnimationFrame(function(){ ticking=false; onScroll(); }); } }
  function relayout(){ layout(); onScroll(); }
  relayout();
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',relayout);
  if(!img.complete) img.addEventListener('load',relayout);
  window.addEventListener('load',relayout);
}
