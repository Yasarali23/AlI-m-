/* ============================================================
   MERI KHUSHI — behaviour
   ============================================================ */
(function(){
"use strict";

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- LOADER ---------------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.classList.add('loaded');
    revealHero();
  }, 2200);
});

/* ---------------- HERO TYPING + REVEAL ---------------- */
function revealHero(){
  if(reduceMotion){
    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => el.style.opacity = 1);
  } else if(window.gsap){
    gsap.timeline()
      .to('.eyebrow', {opacity:1, y:0, duration:0.8, ease:'power2.out'})
      .fromTo('.script-word', {opacity:0, scale:0.8, y:20}, {opacity:1, scale:1, y:0, duration:1.1, ease:'back.out(1.6)'}, '-=0.4')
      .to('.hero-title .heart-mark', {opacity:1, duration:0.6}, '-=0.5')
      .to('.hero-subtitle', {opacity:1, y:0, duration:0.9, ease:'power2.out'}, '-=0.3')
      .to('.typing-wrap', {opacity:1, duration:0.4}, '-=0.2')
      .call(startTyping)
      .to('.scroll-cue', {opacity:0.5, duration:0.8}, '+=0.6');
  } else {
    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => el.style.opacity = 1);
    startTyping();
  }
}

function startTyping(){
  const text = "I am truly sorry...";
  const el = document.getElementById('typingText');
  let i = 0;
  (function type(){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 85);
    }
  })();
}

/* ---------------- SCROLL REVEALS (GSAP ScrollTrigger) ---------------- */
if(window.gsap && window.ScrollTrigger && !reduceMotion){
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.section .reveal-up').forEach(el => {
    if(el.closest('.hero')) return;
    gsap.fromTo(el, {opacity:0, y:36}, {
      opacity:1, y:0, duration:1, ease:'power3.out',
      scrollTrigger:{ trigger: el, start:'top 85%' }
    });
  });
  gsap.utils.toArray('.reveal-scale').forEach(el => {
    if(el.closest('.hero')) return;
    gsap.fromTo(el, {opacity:0, scale:0.92, y:30}, {
      opacity:1, scale:1, y:0, duration:1.1, ease:'power3.out',
      scrollTrigger:{ trigger: el, start:'top 85%' }
    });
  });

  // subtle parallax on the rose watermark + section titles
  gsap.utils.toArray('.section-title').forEach(el=>{
    gsap.fromTo(el, {opacity:0, y:24},{opacity:1,y:0,duration:0.9,ease:'power2.out',
      scrollTrigger:{trigger:el, start:'top 88%'}});
  });
  gsap.to('.rose-mark', {
    yPercent: 25, ease:'none',
    scrollTrigger:{ trigger:'.message-section', start:'top bottom', end:'bottom top', scrub:1 }
  });
} else {
  document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => el.style.opacity = 1);
}

/* ---------------- 100 REASONS ---------------- */
const reasonWords = [
  "Your smile","Your care","Your kindness","Your love","Your support","Your innocence",
  "Your laugh","Your hugs","Everything about you","The way you say my name","Your patience with me",
  "Your morning voice","How you worry about me","Your honesty","Your strength","Your softness",
  "The way you forgive","Your cooking","Your handwriting","Your stubbornness, even","How you hold grudges gently",
  "Your loyalty","Your tears when a movie gets sad","How you take care of everyone but yourself",
  "Your jealousy — it means you care","Your voice notes","The way you sleep","Your messy hair in the morning",
  "How you say Ammi so softly","Your temper, because it's honest","Your prayers for me","Your silence when you're hurt",
  "How you still stay","Your forehead kisses","Your scoldings","Your excitement over small things",
  "How you remember everything","Your jokes that only I understand","Your grip on my hand","Your worry-lines",
  "How you fix my collar","Your voice when you're sleepy","Your tantrums","Your calm after the storm",
  "How you never really leave","Your dreams","Your ambition","Your softness with children",
  "Your protectiveness","How you say 'khana khaya?'","Your late-night texts","Your good morning texts",
  "The way you look when you're proud of me","How you carry our home","Your grace under pressure",
  "Your sarcasm","Your tears of joy","How you still pick up my calls","Your trust in me",
  "How you forgive faster than I deserve","Your eyes when you're thinking","Your hands","Your feet",
  "Your walk","Your perfume","Your comfort","Your warmth on cold nights","How safe I feel with you",
  "Your questions I can't answer","Your competitiveness","Your softness with strangers","Your generosity",
  "How you never stop believing in me","Your patience with my mistakes","Your gentle scolding",
  "Your voice when you sing to Aazan","Your love for our child","Your sacrifices, mostly silent",
  "How you make a house feel like home","Your discipline","Your humor at 2am","Your fierce love",
  "How you never really stay mad","Your forgiveness, again and again","Your quiet strength",
  "Your loud laugh","Your shy smile","How you say my name when you need me","Your presence, simply",
  "Your dreams for us","Your faith","Your prayers","Your resilience","Your softness under all that strength",
  "How you make ordinary days feel special","Your voice, always","Your heart, entirely",
  "How you chose me","How you still choose me","Your forever","My favourite person — you",
  "How every reason always circles back to you"
];
const reasonsGrid = document.getElementById('reasonsGrid');
reasonWords.slice(0,100).forEach((text, idx) => {
  const card = document.createElement('div');
  card.className = 'reason-card';
  card.innerHTML = `<span class="reason-num">${String(idx+1).padStart(2,'0')}</span>❤ ${text}`;
  reasonsGrid.appendChild(card);
});

/* ---------------- MEMORY GALLERY ---------------- */
/* photo list lives in photos.js — edit that file to add your own photos */
const galleryGrid = document.getElementById('galleryGrid');
const photoList = (typeof galleryPhotos !== 'undefined' && galleryPhotos.length)
  ? galleryPhotos
  : Array.from({length:9}, (_,i)=> `https://picsum.photos/seed/khushi${i+1}/600/${700+(i%3)*100}`); // fallback placeholders

photoList.forEach((src, idx) => {
  const item = document.createElement('div');
  item.className = 'gallery-item';
  item.innerHTML = `<img src="${src}" alt="A memory, photo ${idx+1}" loading="lazy">`;
  item.addEventListener('click', () => openLightbox(src));
  galleryGrid.appendChild(item);
});

const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `<button class="lightbox-close" aria-label="Close">×</button><img alt="Memory, enlarged">`;
document.body.appendChild(lightbox);
function openLightbox(src){
  lightbox.querySelector('img').src = src;
  lightbox.classList.add('open');
}
lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox || e.target.classList.contains('lightbox-close')) lightbox.classList.remove('open');
});

/* IntersectionObserver reveal for reason + gallery cards (cheap, no scrolltrigger needed for many nodes) */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('in-view'); io.unobserve(entry.target); }
  });
}, {threshold:0.15});
document.querySelectorAll('.reason-card, .gallery-item').forEach(el => io.observe(el));

/* ---------------- MUSIC ---------------- */
const music = document.getElementById('bgMusic');
const musicWidget = document.getElementById('musicWidget');
const musicToggle = document.getElementById('musicToggle');
const volumeRange = document.getElementById('volumeRange');
music.volume = parseFloat(volumeRange.value);
let musicStarted = false;

musicToggle.addEventListener('click', () => {
  if(music.paused){
    music.play().then(()=>{
      musicStarted = true;
      musicWidget.classList.add('playing');
    }).catch(()=>{ /* file not yet supplied by user — silently ignore */ });
  } else {
    music.pause();
    musicWidget.classList.remove('playing');
  }
});
volumeRange.addEventListener('input', () => { music.volume = parseFloat(volumeRange.value); });

/* ---------------- AMBIENT PARTICLE SYSTEM (petals + hearts + twinkles) ---------------- */
const fx = document.getElementById('fx-canvas');
const ctx = fx.getContext('2d');
let W, H, DPR;
function resizeFx(){
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = fx.width = innerWidth * DPR;
  H = fx.height = innerHeight * DPR;
  fx.style.width = innerWidth+'px';
  fx.style.height = innerHeight+'px';
}
resizeFx();
window.addEventListener('resize', resizeFx);

function rand(a,b){ return a + Math.random()*(b-a); }

// gentle floating petals
class Petal{
  constructor(){ this.reset(true); }
  reset(initial){
    this.x = rand(0, W);
    this.y = initial ? rand(-H, H) : -20*DPR;
    this.size = rand(6,14)*DPR;
    this.speedY = rand(0.25,0.7)*DPR;
    this.speedX = rand(-0.3,0.3)*DPR;
    this.rot = rand(0, Math.PI*2);
    this.rotSpeed = rand(-0.01,0.01);
    this.sway = rand(0.4,1.4);
    this.opacity = rand(0.35,0.75);
    this.t = rand(0, Math.PI*2);
  }
  update(){
    this.t += 0.01;
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.t)*this.sway*0.3;
    this.rot += this.rotSpeed;
    if(this.y > H + 20*DPR) this.reset(false);
  }
  draw(){
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = 'rgba(224,137,154,0.9)';
    ctx.beginPath();
    ctx.ellipse(0,0,this.size*0.55,this.size,Math.PI/4,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
}

// floating glowing hearts
class FloatHeart{
  constructor(){ this.reset(true); }
  reset(initial){
    this.x = rand(0, W);
    this.y = initial ? rand(-H, H) : H + 20*DPR;
    this.size = rand(8,18)*DPR;
    this.speed = rand(0.2,0.5)*DPR;
    this.sway = rand(0.3,1);
    this.t = rand(0, Math.PI*2);
    this.opacity = rand(0.15,0.45);
  }
  update(){
    this.t += 0.015;
    this.y -= this.speed;
    this.x += Math.sin(this.t)*this.sway*0.25;
    if(this.y < -20*DPR) this.reset(false);
  }
  draw(){
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    const s = this.size;
    ctx.fillStyle = 'rgba(230,194,201,0.9)';
    ctx.shadowColor = 'rgba(183,110,121,0.9)';
    ctx.shadowBlur = 10*DPR;
    ctx.beginPath();
    ctx.moveTo(0, s*0.3);
    ctx.bezierCurveTo(-s, -s*0.6, -s*1.4, s*0.4, 0, s*1.3);
    ctx.bezierCurveTo(s*1.4, s*0.4, s, -s*0.6, 0, s*0.3);
    ctx.fill();
    ctx.restore();
  }
}

const petalCount = window.innerWidth < 700 ? 12 : 22;
const heartCount = window.innerWidth < 700 ? 6 : 10;
const petals = Array.from({length: petalCount}, () => new Petal());
const floatHearts = Array.from({length: heartCount}, () => new FloatHeart());

/* burst systems: fireworks + confetti + heart explosion, triggered on forgive */
let bursts = [];
function spawnBurst(x, y, kind){
  const count = kind === 'heart' ? 26 : 34;
  for(let i=0;i<count;i++){
    const angle = (Math.PI*2)*(i/count) + rand(-0.2,0.2);
    const speed = rand(3,9)*DPR;
    bursts.push({
      x, y, kind,
      vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed,
      life: 1, decay: rand(0.006,0.014),
      size: rand(3,7)*DPR,
      color: kind==='confetti' ? ['#b76e79','#e6c2c9','#7a1524','#f7f1ea'][i%4] : '#e0899a',
      rot: rand(0,Math.PI*2), rotSpeed: rand(-0.1,0.1)
    });
  }
}
window.spawnFireworksField = function(){
  const cx = W/2, cy = H*0.35;
  for(let i=0;i<6;i++){
    setTimeout(()=> spawnBurst(rand(W*0.2,W*0.8), rand(H*0.15,H*0.6), i%2?'heart':'confetti'), i*260);
  }
};

function drawBursts(){
  bursts.forEach(p=>{
    p.x += p.vx; p.y += p.vy; p.vy += 0.05*DPR; p.life -= p.decay; p.rot += p.rotSpeed;
    ctx.save();
    ctx.globalAlpha = Math.max(p.life,0);
    ctx.translate(p.x,p.y); ctx.rotate(p.rot);
    if(p.kind === 'heart'){
      const s = p.size;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, s*0.3);
      ctx.bezierCurveTo(-s, -s*0.6, -s*1.4, s*0.4, 0, s*1.3);
      ctx.bezierCurveTo(s*1.4, s*0.4, s, -s*0.6, 0, s*0.3);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
    }
    ctx.restore();
  });
  bursts = bursts.filter(p => p.life > 0);
}

function loop(){
  ctx.clearRect(0,0,W,H);
  petals.forEach(p=>{ p.update(); p.draw(); });
  floatHearts.forEach(h=>{ h.update(); h.draw(); });
  drawBursts();
  requestAnimationFrame(loop);
}
if(!reduceMotion){ loop(); }
else {
  // reduced motion: draw a single static gentle frame
  petals.forEach(p=>p.draw());
  floatHearts.forEach(h=>h.draw());
}

/* ---------------- THREE.JS STARFIELD (depth + parallax) ---------------- */
(function starfield(){
  const canvas = document.getElementById('stars-three');
  if(!window.THREE || reduceMotion){ return; }
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(innerWidth, innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 1, 2000);
  camera.position.z = 500;

  const starCount = window.innerWidth < 700 ? 700 : 1500;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(starCount*3);
  for(let i=0;i<starCount;i++){
    positions[i*3] = rand(-900,900);
    positions[i*3+1] = rand(-900,900);
    positions[i*3+2] = rand(-800,200);
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
  const material = new THREE.PointsMaterial({
    color: 0xf3d9de, size: 1.6, transparent:true, opacity:0.75, sizeAttenuation:true
  });
  const stars = new THREE.Points(geometry, material);
  scene.add(stars);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e)=>{
    mouseX = (e.clientX/innerWidth - 0.5);
    mouseY = (e.clientY/innerHeight - 0.5);
  });

  window.addEventListener('resize', ()=>{
    camera.aspect = innerWidth/innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  function animate(){
    stars.rotation.y += 0.00025;
    stars.rotation.x += 0.00008;
    camera.position.x += (mouseX*40 - camera.position.x)*0.02;
    camera.position.y += (-mouseY*40 - camera.position.y)*0.02;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ---------------- FORGIVENESS INTERACTION ---------------- */
const yesBtn = document.getElementById('yesForgive');
const thinkBtn = document.getElementById('thinkBtn');
const thinkNote = document.getElementById('thinkNote');
const finalMessage = document.getElementById('finalMessage');
const bigHeart = document.getElementById('bigHeart');

const thinkLines = [
  "Take your time... I'll wait. ❤",
  "I'm not going anywhere, Begum.",
  "Still here, still sorry, still yours.",
  "Okay okay... but my heart is still beating for you.",
  "Meri Ammi, please... one more chance?"
];
let thinkIdx = 0;
thinkBtn.addEventListener('click', () => {
  thinkNote.textContent = thinkLines[thinkIdx % thinkLines.length];
  thinkNote.classList.add('show');
  thinkIdx++;
  if(window.gsap){
    gsap.fromTo(bigHeart, {scale:1}, {scale:1.15, duration:0.3, yoyo:true, repeat:1, ease:'power1.inOut'});
  }
});

let forgiven = false;
yesBtn.addEventListener('click', () => {
  if(forgiven) return;
  forgiven = true;
  finalMessage.classList.add('show');
  thinkNote.classList.remove('show');

  // heart explosion + fireworks + confetti
  if(typeof window.spawnFireworksField === 'function') window.spawnFireworksField();
  const rect = bigHeart.getBoundingClientRect();
  spawnBurst((rect.left+rect.width/2)*DPR, (rect.top+rect.height/2)*DPR, 'heart');

  // extra petals burst
  for(let i=0;i<18;i++){
    const p = new Petal();
    p.x = rand(W*0.3,W*0.7); p.y = rand(H*0.2,H*0.5);
    p.speedY = rand(0.6,1.4)*DPR;
    petals.push(p);
  }

  // music swells slightly
  if(musicStarted){
    gsapVolumeRamp(music.volume, Math.min(music.volume + 0.15, 1));
  }

  if(window.gsap){
    gsap.fromTo(bigHeart, {scale:1}, {scale:1.3, duration:0.5, ease:'back.out(2)'});
  }

  // gentle screen-fill hearts using DOM for a few seconds
  spawnDomHeartRain();
});

function gsapVolumeRamp(from, to){
  if(!window.gsap){ music.volume = to; return; }
  gsap.to(music, {volume: to, duration:1.5});
  volumeRange.value = to;
}

function spawnDomHeartRain(){
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;inset:0;z-index:1500;pointer-events:none;overflow:hidden;';
  document.body.appendChild(container);
  const total = 40;
  for(let i=0;i<total;i++){
    setTimeout(()=>{
      const h = document.createElement('div');
      h.textContent = '❤';
      h.style.cssText = `position:absolute; left:${rand(0,100)}%; top:110%; color:${['#e6c2c9','#b76e79','#f7f1ea'][i%3]}; font-size:${rand(14,34)}px; opacity:${rand(0.5,0.95)}; filter: drop-shadow(0 0 8px rgba(183,110,121,0.6));`;
      container.appendChild(h);
      if(window.gsap){
        gsap.to(h, {
          y: `-${innerHeight+200}`, x: `+=${rand(-60,60)}`, rotation: rand(-40,40),
          duration: rand(4,7), ease:'power1.out',
          onComplete: () => h.remove()
        });
      } else {
        h.remove();
      }
    }, i*70);
  }
  setTimeout(()=> container.remove(), 9000);
}

})();
