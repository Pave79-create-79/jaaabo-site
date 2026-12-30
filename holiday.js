(()=>{
  const root=document.documentElement,hero=document.querySelector('.hero');
  if(!hero)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const banner=document.createElement('div');
  banner.className='jj-holiday';
  banner.innerHTML='<span class="jj-greeting">✦ С Новым 2027 годом!</span><button type="button" aria-pressed="true">Праздничный режим</button>';
  hero.before(banner);
  const lights=document.createElement('div');
  lights.className='jj-garland';lights.setAttribute('aria-hidden','true');banner.after(lights);
  for(let i=0;i<28;i++){const bulb=document.createElement('i');bulb.style.setProperty('--jj-delay',(-i*.37)+'s');lights.append(bulb);}
  const canvas=document.createElement('canvas');
  canvas.className='jj-snow-canvas';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);
  const ctx=canvas.getContext('2d'),button=banner.querySelector('button');
  let enabled=true;
  try{enabled=localStorage.getItem('jj-winter')!=='off';}catch(e){}
  let raf=0,last=0,w=0,h=0,flakes=[];
  function resize(){
    w=innerWidth;h=innerHeight;
    const d=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    if(ctx)ctx.setTransform(d,0,0,d,0,0);
    const count=w<650?18:42;
    flakes=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*1.5,v:12+Math.random()*24,p:Math.random()*6.28}));
  }
  function frame(t){
    raf=0;
    if(!enabled||reduced.matches||document.hidden||!ctx)return;
    const dt=Math.min((t-(last||t))/1000,.05);last=t;
    ctx.clearRect(0,0,w,h);ctx.fillStyle='rgba(255,244,226,.58)';ctx.beginPath();
    for(const f of flakes){
      f.y+=f.v*dt;f.x+=Math.sin(t/1600+f.p)*7*dt;
      if(f.y>h+4){f.y=-4;f.x=Math.random()*w;}
      if(f.x>w+4)f.x=-4;if(f.x< -4)f.x=w+4;
      ctx.moveTo(f.x+f.r,f.y);ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    }
    ctx.fill();raf=requestAnimationFrame(frame);
  }
  function sync(){
    root.classList.toggle('jj-holiday-on',enabled);root.classList.toggle('jj-holiday-off',!enabled);
    button.setAttribute('aria-pressed',String(enabled));button.textContent='Праздничный режим: '+(enabled?'вкл.':'выкл.');
    cancelAnimationFrame(raf);raf=0;last=0;
    if(ctx)ctx.clearRect(0,0,w,h);
    if(enabled&&!reduced.matches&&!document.hidden&&ctx)raf=requestAnimationFrame(frame);
  }
  button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem('jj-winter',enabled?'on':'off');}catch(e){}sync();});
  addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
  resize();sync();
})();
