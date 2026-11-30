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


// V20 — dark particles magnetically stream from both sides into each section's text.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas=document.createElement('canvas');
  canvas.className='particle-type-vfx';canvas.setAttribute('aria-hidden','true');
  document.body.insertBefore(canvas,document.body.firstChild);
  const ctx=canvas.getContext('2d',{alpha:true});
  const sample=document.createElement('canvas');
  const sctx=sample.getContext('2d',{willReadFrequently:true});
  if(!ctx||!sctx)return;
  let w=0,h=0,dpr=1,targets=[],activeKey='',mode='text',lastCheck=0,burstStarted=0;
  const count=Math.min(720,Math.max(340,Math.round(innerWidth*innerHeight/1650)));
  const particles=Array.from({length:count},(_,i)=>({
    x:Math.random()<.5?-30:innerWidth+30,y:Math.random()*innerHeight,
    vx:0,vy:0,tx:innerWidth/2,ty:innerHeight/2,
    size:.8+Math.random()*1.7,phase:Math.random()*Math.PI*2,
    seed:i,side:i%2
  }));
  const sections=[
    ['home','.hero-title'],['approach','.manifesto h2'],['work','.work-heading h2'],
    ['interlude','.interlude h2'],['about','.about-title h2'],['skills','.skills-intro h2'],
    ['packages','.packages-head h2'],['contact','.contact-title']
  ];
  function resize(){
    dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function visibleHeading(){
    let best=null,scoreMax=0;
    sections.forEach(([key,selector])=>{
      const el=document.querySelector(selector);if(!el)return;
      const r=el.getBoundingClientRect();
      const vh=Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,0));
      const vw=Math.max(0,Math.min(r.right,w)-Math.max(r.left,0));
      const score=vh*vw/(1+Math.abs((r.top+r.bottom)/2-h*.48)*.02);
      if(score>scoreMax){scoreMax=score;best={key,el,r};}
    });
    return scoreMax>1000?best:null;
  }
  function formText(item){
    const {el,r}=item,text=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
    if(!text)return;
    const style=getComputedStyle(el),fontSize=Math.min(parseFloat(style.fontSize)||60,92);
    const width=Math.min(w*.9,Math.max(r.width,260));
    sample.width=Math.ceil(width);sample.height=Math.ceil(Math.min(210,Math.max(82,r.height+34)));
    sctx.clearRect(0,0,sample.width,sample.height);
    sctx.font='800 '+fontSize+'px '+style.fontFamily;
    sctx.textAlign='center';sctx.textBaseline='middle';sctx.fillStyle='#fff';
    const words=text.split(' ');let lines=[],line='';
    words.forEach(word=>{
      const test=line?line+' '+word:word;
      if(sctx.measureText(test).width>width*.94&&line){lines.push(line);line=word;}else line=test;
    });
    if(line)lines.push(line);
    const lh=Math.min(fontSize*1.04,sample.height/Math.max(1,lines.length));
    lines.forEach((ln,i)=>sctx.fillText(ln,sample.width/2,sample.height/2+(i-(lines.length-1)/2)*lh,width*.96));
    const pixels=sctx.getImageData(0,0,sample.width,sample.height).data,spots=[];
    const step=fontSize>72?3:2;
    for(let y=0;y<sample.height;y+=step)for(let x=0;x<sample.width;x+=step)
      if(pixels[(y*sample.width+x)*4+3]>110)spots.push({x,y});
    if(!spots.length)return;
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    targets=spots.map(p=>({x:cx+p.x-sample.width/2,y:cy+p.y-sample.height/2}));
    particles.forEach((p,i)=>{
      const t=targets[(i*13)%targets.length];
      p.tx=t.x;p.ty=t.y;
      // Re-enter from alternating left/right edges to create a magnetic pull into the lettering.
      p.x=p.side===0?-24-Math.random()*w*.12:w+24+Math.random()*w*.12;
      p.y=Math.max(-20,Math.min(h+20,t.y+(Math.random()-.5)*h*.75));
      p.vx=p.side===0?5+Math.random()*5:-(5+Math.random()*5);
      p.vy=(t.y-p.y)*.018+(Math.random()-.5)*2;
    });
    activeKey=item.key;mode='text';
  }
  function cornerBurst(){
    mode='burst';burstStarted=performance.now();activeKey='top-burst';targets=[];
    particles.forEach((p,i)=>{
      const corner=i%4;
      const dest=[
        {x:4+Math.random()*w*.2,y:4+Math.random()*h*.18},
        {x:w-4-Math.random()*w*.2,y:4+Math.random()*h*.18},
        {x:4+Math.random()*w*.2,y:h-4-Math.random()*h*.18},
        {x:w-4-Math.random()*w*.2,y:h-4-Math.random()*h*.18}
      ][corner];
      const dx=dest.x-w/2,dy=dest.y-h/2,len=Math.hypot(dx,dy)||1;
      p.vx=dx/len*(12+Math.random()*10);p.vy=dy/len*(12+Math.random()*10);
      p.tx=dest.x;p.ty=dest.y;
    });
  }
  function updateMode(){
    if(scrollY<45){if(mode!=='burst')cornerBurst();return;}
    const item=visibleHeading();
    if(item&&item.key!==activeKey)formText(item);
  }
  function frame(now){
    requestAnimationFrame(frame);
    if(now-lastCheck>220){updateMode();lastCheck=now;}
    ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
    particles.forEach((p,i)=>{
      if(mode==='burst'){
        const age=now-burstStarted;
        p.vx*=.982;p.vy*=.982;p.x+=p.vx;p.y+=p.vy;
        if(age>700){p.x+=(p.tx-p.x)*.012;p.y+=(p.ty-p.y)*.012;}
      }else{
        const dx=p.tx-p.x,dy=p.ty-p.y;
        // Fast but damped spring: magnetic attraction with no jittery snapping.
        p.vx+=dx*.026;p.vy+=dy*.026;
        p.vx*=.82;p.vy*=.82;
        const max=13,spd=Math.hypot(p.vx,p.vy);
        if(spd>max){p.vx=p.vx/spd*max;p.vy=p.vy/spd*max;}
        p.x+=p.vx;p.y+=p.vy;
        // Tiny magnetic shimmer around the glyph positions once particles settle.
        if(Math.abs(dx)+Math.abs(dy)<18){
          p.x+=Math.sin(now*.0022+p.seed)*.12;
          p.y+=Math.cos(now*.002+p.seed)*.12;
        }
      }
      const pulse=.72+.28*(.5+.5*Math.sin(now*.004+p.phase));
      const rad=p.size*(mode==='burst'?1.1:1.18);
      ctx.beginPath();
      ctx.fillStyle='rgba(48,23,10,'+(pulse*.92)+')';
      ctx.shadowColor='rgba(58,28,12,.95)';ctx.shadowBlur=mode==='burst'?9:11;
      ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.fill();
      if(i%3===0){
        ctx.beginPath();ctx.strokeStyle='rgba(65,31,13,'+(pulse*(mode==='burst'?.42:.3))+')';
        ctx.lineWidth=.85;ctx.moveTo(p.x-p.vx*1.9,p.y-p.vy*1.9);ctx.lineTo(p.x,p.y);ctx.stroke();
      }
    });
    ctx.shadowBlur=0;
  }
  resize();window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('scroll',()=>{lastCheck=0;},{passive:true});
  frame(0);
})();
