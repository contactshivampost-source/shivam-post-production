// SHIVAM POST portfolio — update the project URLs and social links below.
const PROJECTS = {
  documentary: { title: "Documentary Editing", description: "Watch the documentary project.", url: "https://youtu.be/X7utxgBSWS4" },
  retention: { title: "Retention-Based Editing", description: "A high-retention edit built around hooks, rhythm and visual pacing. Add your final video URL in script.js when ready.", url: "" },
  podcast: { title: "Podcast Editing", description: "A polished conversation edit with clean pacing and audio. Add your final video URL in script.js when ready.", url: "" },
  talkinghead: { title: "Talking-Head Editing", description: "Creator-focused editing with clear structure and supporting motion. Add your final video URL in script.js when ready.", url: "" }
};
const SOCIALS = { Instagram: "", YouTube: "", GitHub: "" };


// Add subtle staggered reveal to repeating rows that should enter one after another.
const staggerSelectors = [
  '.project-info > *',
  '.skill-cloud > span',
  '.service-list > div',
  '.stats-row > div',
  '.contact-links > a',
  '.contact-bottom > *',
  '.manifesto-copy > *',
  '.footer > *'
];
staggerSelectors.forEach((selector) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (!element.classList.contains('reveal')) element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(index * 72, 360)}ms`);
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Ambient blue light follows an elliptical path as the page scrolls.
(() => {
  const orbits = [...document.querySelectorAll('.ambient-orbit')];
  if (!orbits.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  const render = () => {
    frame = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const angle = progress * Math.PI * 5.5;
    const width = window.innerWidth;
    const height = window.innerHeight;
    orbits.forEach((orb, index) => {
      const phase = angle + index * Math.PI * .92;
      const radiusX = width * (index === 0 ? .39 : .34);
      const radiusY = height * (index === 0 ? .33 : .39);
      const x = width * .5 + Math.cos(phase) * radiusX;
      const y = height * .5 + Math.sin(phase) * radiusY;
      const size = orb.getBoundingClientRect().width || 320;
      orb.style.transform = `translate3d(${(x - size / 2).toFixed(1)}px,${(y - size / 2).toFixed(1)}px,0)`;
    });
  };
  const requestRender = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', requestRender, { passive: true });
  render();
})();

// Gentle mouse-follow light
let pointerX = innerWidth / 2, pointerY = innerHeight / 2;
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
let ringX = pointerX, ringY = pointerY;
if (matchMedia("(pointer:fine)").matches) {
  document.addEventListener("mousemove", e => {
    pointerX = e.clientX; pointerY = e.clientY;
    cursorDot.style.opacity = "1"; cursorRing.style.opacity = "1";
    cursorDot.style.left = pointerX + "px"; cursorDot.style.top = pointerY + "px";
    document.documentElement.style.setProperty("--mx", pointerX + "px");
    document.documentElement.style.setProperty("--my", pointerY + "px");
  });
  function moveRing() {
    ringX += (pointerX - ringX) * .16; ringY += (pointerY - ringY) * .16;
    cursorRing.style.left = ringX + "px"; cursorRing.style.top = ringY + "px";
    requestAnimationFrame(moveRing);
  }
  moveRing();
  document.querySelectorAll("a,button,.project-visual").forEach(el => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hover"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hover"));
  });
}

// Project modal: if URL exists, open it; otherwise show a clear placeholder message.
const dialog = document.querySelector(".project-dialog");
const dialogTitle = dialog.querySelector(".dialog-title");
const dialogCopy = dialog.querySelector(".dialog-copy");
const dialogAction = dialog.querySelector(".dialog-action");
document.querySelectorAll("[data-project]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const p = PROJECTS[link.dataset.project];
    dialogTitle.textContent = p.title;
    dialogCopy.textContent = p.url ? "Your project is ready to view." : p.description;
    dialogAction.href = p.url || "#";
    dialogAction.style.display = p.url ? "inline-block" : "none";
    dialog.showModal();
  });
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

// Social URLs are intentionally left blank for later editing.
document.querySelectorAll("[data-social]").forEach(link => {
  link.addEventListener("click", e => {
    const url = SOCIALS[link.dataset.social];
    if (!url) {
      e.preventDefault();
      dialogTitle.textContent = link.dataset.social + " link";
      dialogCopy.textContent = "Add your " + link.dataset.social + " URL in the SOCIALS object inside script.js.";
      dialogAction.style.display = "none";
      dialog.showModal();
    } else {
      link.href = url;
      link.target = "_blank";
      link.rel = "noreferrer";
    }
  });
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".topbar nav");
menuToggle.addEventListener("click", () => {
  const open = nav.style.display === "flex";
  nav.style.display = open ? "" : "flex";
  nav.style.flexDirection = "column";
  nav.style.alignItems = "flex-start";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  if (innerWidth <= 800) nav.style.display = "none";
}));

// Optional soft interaction tick. Browsers require a user gesture; no sound plays until first interaction.
let audioCtx;
function softTick() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = "sine"; osc.frequency.value = 620;
    gain.gain.setValueAtTime(.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.018, audioCtx.currentTime + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + .055);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + .06);
  } catch (_) {}
}
document.querySelectorAll("a,button").forEach(el => el.addEventListener("click", softTick));


// Apple-style pointer movement: subtle magnetic tilt with a soft spring return.
// Covers the showreel, project/package cards, service rows, chips and key controls.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const pointerCards = document.querySelectorAll(
    '.hero-video-frame, .project-visual, .package-card, .project-info, ' +
    '.skills-intro, .skill-content, .skill-label, .skill-cloud, .software-pill, ' +
    '.skill-cloud span, .service-list > div, .stats-row > div, ' +
    '.contact-cta, .round-link, .topbar nav a, .contact-links a'
  );
  pointerCards.forEach((card) => {
    const tiltLimit = card.classList.contains('hero-video-frame') ? 1.15 :
      card.classList.contains('project-visual') ? 1.7 :
      card.classList.contains('package-card') ? 1.35 :
      card.matches('.project-info') ? 1.05 : .65;
    const onPointerMove = (event) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      const rotateX = (0.5 - y) * tiltLimit * 2;
      const rotateY = (x - 0.5) * tiltLimit * 2;
      card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
      card.classList.add('is-pointer-active');
    };
    const resetPointer = () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--pointer-x', '50%');
      card.style.setProperty('--pointer-y', '50%');
      card.classList.remove('is-pointer-active');
    };
    card.addEventListener('pointermove', onPointerMove, { passive: true });
    card.addEventListener('pointerleave', resetPointer);
    card.addEventListener('pointercancel', resetPointer);
  });
}

// The hero showreel is embedded from the supplied YouTube URL in index.html.


// V19 — section-aware dark-brown particle lettering + four-corner burst at page top.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'particle-type-vfx';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d', { alpha: true });
  const sample = document.createElement('canvas');
  const sctx = sample.getContext('2d', { willReadFrequently: true });
  if (!ctx || !sctx) return;

  let w=0,h=0,dpr=1,targets=[],activeKey='',mode='text',lastChoose=0,burstStarted=0;
  const count=Math.min(900,Math.max(420,Math.round(innerWidth*innerHeight/1350)));
  const particles=Array.from({length:count},(_,i)=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,
    vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,
    tx:innerWidth/2,ty:innerHeight/2,
    size:.75+Math.random()*1.8,phase:Math.random()*Math.PI*2,
    speed:.022+Math.random()*.04,seed:i,corner:i%4
  }));
  const sections=[
    {key:'home',selector:'.hero-title',section:'#home'},
    {key:'approach',selector:'.manifesto h2',section:'.manifesto'},
    {key:'work',selector:'.work-heading h2',section:'#work'},
    {key:'interlude',selector:'.interlude h2',section:'.interlude'},
    {key:'about',selector:'.about-title h2',section:'#about'},
    {key:'skills',selector:'.skills-intro h2',section:'#services'},
    {key:'packages',selector:'.packages-head h2',section:'.packages'},
    {key:'contact',selector:'.contact-title',section:'#contact'}
  ];
  function resize(){
    dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function pickVisibleSection(){
    let best=null,bestScore=0;
    sections.forEach(item=>{
      const el=document.querySelector(item.selector);
      if(!el)return;
      const r=el.getBoundingClientRect();
      const visibleH=Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,0));
      const visibleW=Math.max(0,Math.min(r.right,w)-Math.max(r.left,0));
      const centerDistance=Math.abs((r.top+r.bottom)/2-h*.48);
      const score=visibleH*visibleW/(1+centerDistance*.018);
      if(score>bestScore){bestScore=score;best={...item,el,r};}
    });
    return bestScore>900?best:null;
  }
  function formSection(item){
    if(!item)return;
    const el=item.el,r=el.getBoundingClientRect(),style=getComputedStyle(el);
    const text=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
    if(!text)return;
    const fontSize=Math.min(parseFloat(style.fontSize)||62,96);
    const maxWidth=Math.min(w*.88,Math.max(r.width,260));
    sample.width=Math.ceil(maxWidth);
    sample.height=Math.ceil(Math.min(220,Math.max(84,r.height+34)));
    sctx.clearRect(0,0,sample.width,sample.height);
    sctx.font='800 '+fontSize+'px '+style.fontFamily;
    sctx.textAlign='center';sctx.textBaseline='middle';sctx.fillStyle='#fff';
    const words=text.split(' ');let lines=[],line='';
    words.forEach(word=>{
      const test=line?line+' '+word:word;
      if(sctx.measureText(test).width>maxWidth*.94&&line){lines.push(line);line=word;}
      else line=test;
    });
    if(line)lines.push(line);
    const lineH=Math.min(fontSize*1.04,sample.height/Math.max(1,lines.length));
    lines.forEach((ln,i)=>sctx.fillText(ln,sample.width/2,sample.height/2+(i-(lines.length-1)/2)*lineH,maxWidth*.96));
    const pixels=sctx.getImageData(0,0,sample.width,sample.height).data,spots=[];
    const step=fontSize>72?3:2;
    for(let y=0;y<sample.height;y+=step)for(let x=0;x<sample.width;x+=step)
      if(pixels[(y*sample.width+x)*4+3]>110)spots.push({x,y});
    if(!spots.length)return;
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    targets=spots.map(p=>({x:cx+p.x-sample.width/2,y:cy+p.y-sample.height/2}));
    particles.forEach((p,i)=>{const t=targets[(i*11)%targets.length];p.tx=t.x;p.ty=t.y;});
    activeKey=item.key;mode='text';lastChoose=performance.now();
  }
  function setCornerBurst(){
    mode='burst';burstStarted=performance.now();activeKey='top-burst';
    const centerX=w*.5,centerY=h*.48;
    particles.forEach((p,i)=>{
      const corner=i%4;
      const end=[
        {x:8+Math.random()*w*.22,y:8+Math.random()*h*.18},
        {x:w-8-Math.random()*w*.22,y:8+Math.random()*h*.18},
        {x:8+Math.random()*w*.22,y:h-8-Math.random()*h*.18},
        {x:w-8-Math.random()*w*.22,y:h-8-Math.random()*h*.18}
      ][corner];
      p.tx=end.x;p.ty=end.y;
      const dx=end.x-centerX,dy=end.y-centerY,len=Math.hypot(dx,dy)||1;
      p.vx=dx/len*(7+Math.random()*8);
      p.vy=dy/len*(7+Math.random()*8);
    });
  }
  function chooseMode(){
    if(window.scrollY<45){
      if(mode!=='burst')setCornerBurst();
      return;
    }
    const chosen=pickVisibleSection();
    if(chosen&&chosen.key!==activeKey)formSection(chosen);
  }
  function draw(now){
    requestAnimationFrame(draw);
    if(now-lastChoose>360){chooseMode();lastChoose=now;}
    ctx.clearRect(0,0,w,h);
    const burst=mode==='burst';
    particles.forEach((p,i)=>{
      const target=targets.length&&!burst?targets[(i*11)%targets.length]:null;
      if(burst){
        const age=now-burstStarted;
        p.vx*=.985;p.vy*=.985;
        p.x+=p.vx;p.y+=p.vy;
        if(age>900){
          p.x+=(p.tx-p.x)*.018;p.y+=(p.ty-p.y)*.018;
        }
      }else if(target){
        p.vx+=(target.x-p.x)*p.speed*.9;
        p.vy+=(target.y-p.y)*p.speed*.9;
        p.vx+=(Math.random()-.5)*.09;p.vy+=(Math.random()-.5)*.09;
        p.vx*=.91;p.vy*=.91;
        p.x+=p.vx;p.y+=p.vy;
      }
      const shimmer=.66+.34*(.5+.5*Math.sin(now*.004+p.phase));
      const radius=p.size*(burst?1.05:1.22);
      ctx.beginPath();
      ctx.fillStyle='rgba(67,34,15,'+(shimmer*(burst?.9:.84))+')';
      ctx.shadowColor='rgba(74,38,16,.95)';
      ctx.shadowBlur=burst?10:14;
      ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
      if((burst&&i%2===0)||(!burst&&i%5===0)){
        ctx.beginPath();
        ctx.strokeStyle='rgba(82,43,19,'+(shimmer*(burst?.48:.25))+')';
        ctx.lineWidth=burst?1.15:.8;
        ctx.moveTo(p.x-p.vx*(burst?3.8:2.3),p.y-p.vy*(burst?3.8:2.3));
        ctx.lineTo(p.x,p.y);ctx.stroke();
      }
    });
    ctx.shadowBlur=0;
  }
  resize();
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('scroll',()=>{lastChoose=0;},{passive:true});
  draw(0);
})();
