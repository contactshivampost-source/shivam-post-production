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


// V18 — bronze particle typography: particles stream into the currently visible
// section heading, briefly forming its lettering, then disperse into glowing trails.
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

  let w = 0, h = 0, dpr = 1, points = [], activeHeading = null, lastPick = 0;
  const count = Math.min(620, Math.max(260, Math.round(innerWidth * innerHeight / 1900)));
  const particles = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    vx: (Math.random() - .5) * 2.5, vy: (Math.random() - .5) * 2.5,
    tx: innerWidth / 2, ty: innerHeight / 2,
    size: .7 + Math.random() * 1.9, phase: Math.random() * Math.PI * 2,
    speed: .018 + Math.random() * .035, seed: i
  }));

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.6);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function chooseHeading() {
    const candidates = [...document.querySelectorAll('.hero-title, .manifesto h2, .work-heading h2, .interlude h2, .about-title h2, .skills-intro h2, .packages-head h2, .contact-title')];
    const visible = candidates.map(el => {
      const r = el.getBoundingClientRect();
      const visibleH = Math.max(0, Math.min(r.bottom, h) - Math.max(r.top, 0));
      const visibleW = Math.max(0, Math.min(r.right, w) - Math.max(r.left, 0));
      return { el, r, score: visibleH * visibleW };
    }).filter(x => x.score > 1200).sort((a,b) => b.score-a.score);
    if (!visible.length) return;
    const chosen = visible[0];
    if (chosen.el === activeHeading && points.length) return;
    activeHeading = chosen.el;
    const r = chosen.r;
    const style = getComputedStyle(chosen.el);
    const fontSize = Math.min(parseFloat(style.fontSize) || 64, 104);
    const text = (chosen.el.innerText || chosen.el.textContent || '').replace(/\s+/g,' ').trim();
    if (!text) return;
    const maxWidth = Math.min(w * .84, Math.max(r.width, 260));
    sample.width = Math.ceil(maxWidth);
    sample.height = Math.ceil(Math.min(190, Math.max(80, r.height + 35)));
    sctx.clearRect(0,0,sample.width,sample.height);
    sctx.font = '800 ' + fontSize + 'px ' + style.fontFamily;
    sctx.textAlign = 'center'; sctx.textBaseline = 'middle';
    sctx.fillStyle = '#fff';
    const words = text.split(' ');
    let lines = [], line = '';
    words.forEach(word => {
      const test = line ? line + ' ' + word : word;
      if (sctx.measureText(test).width > maxWidth * .94 && line) { lines.push(line); line = word; }
      else line = test;
    });
    if (line) lines.push(line);
    const lineH = Math.min(fontSize * 1.08, sample.height / Math.max(1,lines.length));
    lines.forEach((ln,i) => sctx.fillText(ln, sample.width/2, sample.height/2 + (i-(lines.length-1)/2)*lineH, maxWidth*.96));
    const data = sctx.getImageData(0,0,sample.width,sample.height).data;
    const sampled = [];
    const step = fontSize > 76 ? 4 : 3;
    for(let y=0;y<sample.height;y+=step) for(let x=0;x<sample.width;x+=step) {
      if(data[(y*sample.width+x)*4+3] > 100) sampled.push({x,y});
    }
    if (!sampled.length) return;
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    points = sampled.map(p => ({ x: cx + p.x - sample.width/2, y: cy + p.y - sample.height/2 }));
    particles.forEach((p,i) => {
      const target = points[(i * 7) % points.length];
      p.tx = target.x; p.ty = target.y;
    });
    lastPick = performance.now();
  }
  let raf = 0, frame = 0;
  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (++frame % 3 === 0 || !points.length || now-lastPick > 2200) chooseHeading();
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation = 'lighter';
    const formStrength = points.length ? .82 : .15;
    particles.forEach((p,i) => {
      const target = points.length ? points[(i*7)%points.length] : null;
      const driftX = Math.sin(now*.0014+p.phase)*8;
      const driftY = Math.cos(now*.0011+p.phase)*7;
      if (target) {
        p.tx = target.x; p.ty = target.y;
        p.vx += (p.tx-p.x)*p.speed*formStrength;
        p.vy += (p.ty-p.y)*p.speed*formStrength;
      }
      p.vx += (Math.random()-.5)*.12 + Math.sin(now*.001+p.phase)*.045;
      p.vy += (Math.random()-.5)*.12 + .055;
      p.vx *= .91; p.vy *= .91;
      const maxV = target ? 5.5 : 2.8;
      p.vx = Math.max(-maxV,Math.min(maxV,p.vx));
      p.vy = Math.max(-maxV,Math.min(maxV,p.vy));
      p.x += p.vx + (target ? driftX*.012 : 0);
      p.y += p.vy + (target ? driftY*.012 : 0);
      if (p.x < -12) p.x=w+12; if(p.x>w+12) p.x=-12;
      if (p.y < -12) p.y=h+12; if(p.y>h+12) p.y=-12;
      const shimmer = .48 + .42*(.5+.5*Math.sin(now*.003+p.phase));
      const radius = p.size * (target ? 1.18 : .85);
      ctx.beginPath(); ctx.fillStyle = 'rgba(189,126,62,'+(shimmer*.78)+')';
      ctx.shadowColor = 'rgba(198,132,66,.95)'; ctx.shadowBlur = target ? 13 : 8;
      ctx.arc(p.x,p.y,radius,0,Math.PI*2); ctx.fill();
      if (target && i%7===0) {
        ctx.beginPath(); ctx.strokeStyle='rgba(196,139,79,'+(shimmer*.32)+')';
        ctx.lineWidth=.7; ctx.moveTo(p.x-p.vx*2.2,p.y-p.vy*2.2); ctx.lineTo(p.x,p.y); ctx.stroke();
      }
    });
    ctx.shadowBlur = 0;
    ctx.globalCompositeOperation = 'source-over';
  }
  resize();
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('scroll',() => { lastPick=0; },{passive:true});
  draw(0);
})();
