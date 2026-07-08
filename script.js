// custom cursor
  const cursor = document.getElementById('cursor');
  window.addEventListener('mousemove', e=>{
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, .build-card, .sys-card').forEach(el=>{
    el.addEventListener('mouseenter', ()=>cursor.classList.add('active'));
    el.addEventListener('mouseleave', ()=>cursor.classList.remove('active'));
  });

  // boot sequence
  const bootLines = [
    'INITIALIZING SYNTH-7 KERNEL...',
    'LOADING OPTIC ARRAY.......... OK',
    'CALIBRATING NEURAL CORE...... OK',
    'MOUNTING SERVO FRAME......... OK',
    'ESTABLISHING COMMS LINK...... OK',
    'RUNNING DIAGNOSTIC SWEEP.....',
    'ANOMALY IN MEMORY SECTOR 7 — LOGGED',
  ];
  const linesEl = document.getElementById('boot-lines');
  bootLines.forEach((line,i)=>{
    const s = document.createElement('span');
    s.textContent = line;
    s.style.animationDelay = (i*0.22)+'s';
    linesEl.appendChild(s);
  });
  setTimeout(()=>{
    document.getElementById('boot').classList.add('hidden');
  }, 2500);

  // scroll reveal (+ percentage count-up on system cards)
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        if(e.target.classList.contains('sys-card')){
          const pctTarget = parseInt(e.target.style.getPropertyValue('--pct'));
          const pctEl = e.target.querySelector('.sys-pct');
          if(pctEl && !pctEl.dataset.done){
            pctEl.dataset.done = '1';
            let cur = 0;
            const step = ()=>{
              cur += Math.max(1, Math.round((pctTarget-cur)/6));
              if(cur >= pctTarget){ cur = pctTarget; pctEl.textContent = cur+'%'; return; }
              pctEl.textContent = cur+'%';
              requestAnimationFrame(step);
            };
            setTimeout(step, 200);
          }
        }
      }
    });
  }, {threshold:0.2});
  document.querySelectorAll('.sys-card, .build-card, .frag-card').forEach(el=>io.observe(el));

  // headline glitch flicker (ambient + on hover)
  const glitchWord = document.getElementById('glitchWord');
  function fireGlitch(){
    glitchWord.classList.add('glitching');
    setTimeout(()=>glitchWord.classList.remove('glitching'), 340);
  }
  glitchWord.addEventListener('mouseenter', fireGlitch);
  setInterval(()=>{ if(Math.random() < 0.4) fireGlitch(); }, 4200);

  // ambient particle field — drifting data motes + faint connective lines
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const PALETTE = ['#00E5C7', '#8B95A5', '#FF6B6B'];
  function resizeCanvas(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  function initParticles(){
    const count = Math.min(70, Math.floor((W*H)/22000));
    particles = Array.from({length:count}, ()=>({
      x:Math.random()*W, y:Math.random()*H,
      vx:(Math.random()-0.5)*0.15, vy:(Math.random()-0.5)*0.15,
      r:Math.random()*1.4+0.4,
      c:PALETTE[Math.floor(Math.random()*PALETTE.length)],
      a:Math.random()*0.5+0.15
    }));
  }
  function tickParticles(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0) p.x = W; if(p.x > W) p.x = 0;
      if(p.y < 0) p.y = H; if(p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.a;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    // faint connective lines between nearby motes
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < 110){
          ctx.strokeStyle = 'rgba(139,149,165,'+(0.12*(1-dist/110))+')';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tickParticles);
  }
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!prefersReduced){
    resizeCanvas(); initParticles(); tickParticles();
    window.addEventListener('resize', ()=>{ resizeCanvas(); initParticles(); });
  }

  // applicant counter — ticks up like a live intake log
  const applicantEl = document.getElementById('applicantCount');
  let applicantVal = 3800 + Math.floor(Math.random()*400);
  applicantEl.textContent = String(applicantVal).padStart(4,'0');
  setInterval(()=>{
    applicantVal += Math.floor(Math.random()*3)+1;
    applicantEl.textContent = String(applicantVal).padStart(4,'0');
  }, 2600);

  // subject id — assigns a cryptic hex id to the visitor, footer + eyebrow flavor
  const subjectEl = document.getElementById('subjectId');
  const hex = () => Math.floor(Math.random()*16).toString(16).toUpperCase();
  subjectEl.textContent = 'SX-' + Array.from({length:6},hex).join('');

  // easter egg for those who open devtools — fits the "mysterious" brief
  console.log('%cSYNTH-7 // DIAGNOSTIC CHANNEL OPEN', 'color:#00E5C7;font-family:monospace;font-size:13px;');
  console.log('%cyou were not supposed to see this far into the frame.', 'color:#8B95A5;font-family:monospace;font-size:11px;');

  // button ripple on click
  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.2;
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size+'px';
      ripple.style.left = (e.clientX - rect.left - size/2)+'px';
      ripple.style.top = (e.clientY - rect.top - size/2)+'px';
      this.appendChild(ripple);
      setTimeout(()=>ripple.remove(), 600);
    });
  });

  // hero figure parallax tilt — follows cursor subtly, like it's tracking you
  const heroFigure = document.querySelector('.hero-figure');
  const heroSection = document.querySelector('.hero');
  if(heroFigure && heroSection && !prefersReduced){
    heroSection.addEventListener('mousemove', e=>{
      const rect = heroSection.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      heroFigure.style.transform = `translateY(-50%) rotateY(${relX*10}deg) rotateX(${relY*-10}deg)`;
    });
    heroSection.addEventListener('mouseleave', ()=>{
      heroFigure.style.transform = 'translateY(-50%)';
    });
  }

  // ambient static flicker — a rare full-screen glitch burst, keeps things unsettling
  if(!prefersReduced){
    const flicker = document.getElementById('static-flicker');
    setInterval(()=>{
      if(Math.random() < 0.12){
        flicker.classList.remove('on');
        void flicker.offsetWidth; // restart animation
        flicker.classList.add('on');
      }
    }, 3000);
  }
