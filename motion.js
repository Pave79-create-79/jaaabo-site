(()=> {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(pointer:fine)');
  if(!reduced.matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(!isIntersecting)return;
        target.classList.add('jj-motion-in');
        observer.unobserve(target);
      });
    },{threshold:.08});
    document.querySelectorAll('.section-head,.jj-case,.price-card,.features>.card,.process>.card,.stats-grid>.stat,.hero-grid>div,.jj-offer').forEach(el=>{
      if(el.classList.contains('reveal'))return;
      const i=Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty('--jj-stagger',Math.min(i,4)*65+'ms');
      observer.observe(el);
    });
  }
  const hero=document.querySelector('.hero'),offer=hero?.querySelector('.jj-offer');
  if(!offer)return;
  let raf=0,x=0,y=0,tx=0,ty=0;
  function tick(){
    raf=0;
    x+=(tx-x)*.12;y+=(ty-y)*.12;
    if(Math.abs(tx-x)+Math.abs(ty-y)<.08){x=tx;y=ty;}
    offer.style.translate=x+'px '+y+'px';
    if(x!==tx||y!==ty)raf=requestAnimationFrame(tick);
  }
  function reset(){cancelAnimationFrame(raf);raf=0;x=y=tx=ty=0;offer.style.removeProperty('translate');}
  hero.addEventListener('pointermove',e=>{
    if(reduced.matches||!fine.matches||innerWidth<900)return;
    const b=hero.getBoundingClientRect();
    tx=((e.clientX-b.left)/b.width-.5)*12;
    ty=((e.clientY-b.top)/b.height-.5)*8;
    if(!raf)raf=requestAnimationFrame(tick);
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{tx=ty=0;if(!raf&&!reduced.matches)raf=requestAnimationFrame(tick);});
  reduced.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
})();
