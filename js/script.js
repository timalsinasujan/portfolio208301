/* NAV */
function tM(){document.getElementById('dr').classList.toggle('op');document.getElementById('bg').classList.toggle('op')}
function cM(){document.getElementById('dr').classList.remove('op');document.getElementById('bg').classList.remove('op')}
window.addEventListener('scroll',()=>{document.getElementById('nav').classList.toggle('sol',window.scrollY>48)},{passive:true});

/* TICKER */
const tkd=[['M20 6 9 17 4 12','polyline','24hr Turnaround'],['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z','path','100% Satisfaction'],['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z','polygon','Top-Rated Designer'],['M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8z','path','200+ Creators'],['M2 3h20v14H2zM8 21h8M12 17v4','path','1500+ Thumbnails'],['M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20','path','Worldwide Service'],['M23 7L16 12 23 17 23 7zM1 5h15v14H1z','path','Video Editing'],];
const tkEl=document.getElementById('tk');
[...tkd,...tkd,...tkd].forEach(([d,t,txt])=>{
  const el=document.createElement('div');el.className='ti';
  const tag=t==='polyline'?`<polyline points="${d}"/>`:`<${t} ${t==='path'?'d':'points'}="${d}"/>`;
  el.innerHTML=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${tag}</svg><span>${txt}</span>`;
  tkEl.appendChild(el);
});

/* THUMBNAIL SLIDERS */
function bSlider(id,imgs){
  const t=document.getElementById(id);
  [...imgs,...imgs].forEach((src,i)=>{
    const c=document.createElement('div');c.className='tc';
    c.innerHTML=`<img src="${src}" alt="Thumbnail ${(i%imgs.length)+1}" loading="lazy" draggable="false"/>`;
    t.appendChild(c);
  });
}
const th=Array.from({length:18},(_,i)=>`images/thumbnails/thumbnail${i+1}.jpg`);
bSlider('tr1',th.slice(0,6));
bSlider('tr2',th.slice(6,12));
bSlider('tr3',th.slice(12,18));

/* THUMBNAIL SLIDER MANUAL CONTROL */
document.querySelectorAll('.thumbnail-slider').forEach(viewport=>{
  const slider=viewport.querySelector('.str');
  const direction=slider.classList.contains('slR')?1:-1;
  let drag=null;

  viewport.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse'&&event.button!==0)return;
    const animation=slider.getAnimations()[0];
    const cycleWidth=slider.scrollWidth/2;
    const durationText=getComputedStyle(slider).animationDuration;
    const durationValue=parseFloat(durationText);
    const duration=durationText.trim().endsWith('ms')?durationValue:durationValue*1000;
    if(!animation||!cycleWidth||!duration)return;

    animation.pause();
    drag={pointerId:event.pointerId,startX:event.clientX,startTime:Number(animation.currentTime)||0,cycleWidth,duration,animation};
    viewport.classList.add('is-dragging');
    viewport.setPointerCapture(event.pointerId);
  });

  viewport.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.pointerId)return;
    const delta=event.clientX-drag.startX;
    if(Math.abs(delta)>3)event.preventDefault();
    const time=(drag.startTime+delta/drag.cycleWidth*drag.duration*direction)%drag.duration;
    drag.animation.currentTime=(time+drag.duration)%drag.duration;
  });

  const resume=event=>{
    if(!drag||event.pointerId!==drag.pointerId)return;
    drag.animation.play();
    drag=null;
    viewport.classList.remove('is-dragging');
  };
  viewport.addEventListener('pointerup',resume);
  viewport.addEventListener('pointercancel',resume);
  viewport.addEventListener('lostpointercapture',resume);
});

/* 20 CLIENTS – logo image, name + subs, 2 rows sliding */
const clients=[
  {img:'images/clients/client1.jpg', n:'Tonde Gamer',  s:'19M+ subscribers'},
  {img:'images/clients/client2.jpg', n:'Laka Gaming',    s:'11.5M+ subscribers'},
  {img:'images/clients/client3.jpg', n:'ABHISHEK YT',   s:'6.5M+ subscribers'},
  {img:'images/clients/client4.jpg', n:'chunu vlogs', s:'130K+ subscribers'},
  {img:'images/clients/client5.jpg', n:'Zeroth YT',        s:'300K subscribers'},
  {img:'images/clients/client6.jpg', n:'Motey FF',s:'335K+ subscribers'},
  {img:'images/clients/client7.jpg', n:'A4 Gamer',   s:'135K+ subscribers'},
  {img:'images/clients/client8.jpg', n:'TGR Sabinz',     s:'220K+ subscribers'},
  {img:'images/clients/client9.jpg', n:'AWAARA 786',        s:'40K+ subscribers'},
  {img:'images/clients/client10.jpg',n:'Iam Binayak',        s:'1.2M+ subscribers'},
  {img:'images/clients/client11.jpg',n:'KUSUM YT',      s:'935K+ subscribers'},
  {img:'images/clients/client12.jpg',n:'Tonde Brothers Live', s:'220K+ subscribers'},
  {img:'images/clients/client13.jpg',n:'Laka Plays',     s:'2.07M+ subscribers'},
  {img:'images/clients/client14.jpg',n:'KAKA GAMER',     s:'25K+ subscribers'},
  {img:'images/clients/client15.jpg',n:'SMOOKER YT',         s:'250K+ subscribers'},
  {img:'images/clients/client16.jpg',n:'MNG KING',       s:'605K+ subscribers'},
  {img:'images/clients/client17.jpg',n:'A Foot Gamer',       s:'29.5K+ subscribers'},
  {img:'images/clients/client18.jpg',n:'Aadesh Gaming',        s:'1.1M+ subscribers'},
  {img:'images/clients/client19.jpg',n:'Jerry FF',      s:'1.65M+ subscribers'},
  {img:'images/clients/client20.jpg',n:'OSR Digital',        s:'10.5M+ subscribers'},
];
function bClientRow(id,items){
  const t=document.getElementById(id);
  [...items,...items].forEach(d=>{
    const el=document.createElement('div');
    el.className='clg';
    el.innerHTML=`<div class="clg-logo"><img src="${d.img}" alt="${d.n}" loading="lazy"/></div><div class="clg-info"><div class="clg-name">${d.n}</div><div class="clg-subs">${d.s}</div></div>`;
    t.appendChild(el);
  });
}
bClientRow('cRow1',clients.slice(0,10));
bClientRow('cRow2',clients.slice(10,20));

/* FAQ */
const faqs=[
  {q:'How much do you charge for thumbnail design?',a:'Pricing starts from $5–$15 per thumbnail depending on complexity. Bulk packages are available for regular creators. Contact me on WhatsApp for a custom quote.'},
  {q:'How fast can you deliver thumbnails?',a:'Standard delivery is within 24 hours. Rush (same-day) orders are available. I always communicate timelines upfront so there are no surprises.'},
  {q:'How many revisions do I get?',a:'Unlimited revisions until you\'re 100% satisfied. I won\'t stop until the thumbnail is perfect for your channel.'},
  {q:'What information do I need to provide?',a:'Share your video title, niche, preferred style, brand colors, references, and any specific text or images. More context = better results.'},
  {q:'Do you offer A/B testing variants?',a:'Yes! I offer 2–3 design variants per video so you can A/B test and find the highest-CTR thumbnail. Data-driven creativity.'},
  {q:'Can you match my existing brand style?',a:'Absolutely. I study your existing thumbnails, colour palette, and brand identity to ensure perfect consistency.'},
  {q:'What formats will I receive?',a:'High-resolution JPG/PNG at 1280×720 optimised for YouTube. Editable source files available upon request.'},
  {q:'Do you work with small channels?',a:'Yes! I work with channels of all sizes — from brand-new creators to channels with millions of subscribers.'},
  {q:'How do I pay?',a:'Payment via eSewa, Khalti by IME, bank transfer, and other methods. I work with clients worldwide and will find a convenient payment method for your location.'},
  {q:'Can I get a trial thumbnail first?',a:'Yes! A trial thumbnail at a discounted rate is available. Reach out on WhatsApp to discuss before committing to a package.'},
];
const fl=document.getElementById('fqList');
faqs.forEach(f=>{
  const d=document.createElement('div');d.className='fqi rv';
  d.innerHTML=`<div class="fqq" onclick="tFaq(this)"><span>${f.q}</span><div class="fqa2"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg></div></div><div class="fqan"><div class="fqai">${f.a}</div></div>`;
  fl.appendChild(d);
});
function tFaq(el){
  const it=el.parentElement;
  const was=it.classList.contains('op');
  document.querySelectorAll('.fqi.op').forEach(i=>i.classList.remove('op'));
  if(!was)it.classList.add('op');
}

/* INTERACTIVE ABOUT ID CARD */
const cardStage=document.querySelector('.id-card-stage');
if(cardStage){
  const card=cardStage.querySelector('.id-card');
  const lanyard=cardStage.querySelector('.id-lanyard');
  const mount=cardStage.querySelector('.id-card-mount');
  const aboutDetails=document.querySelector('.about-details');
  const cardColumn=cardStage.parentElement;
  const strapPaths=[...lanyard.querySelectorAll('path')];
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state={x:0,y:0,angle:0,vx:0,vy:0,va:0};
  let drag=null;
  let animationFrame=0;
  let lastFrameTime=0;

  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
  const syncStickyOffset=()=>card.style.setProperty('--id-card-center-offset',`${card.offsetHeight/2}px`);
  const cardResizeObserver=new ResizeObserver(syncStickyOffset);
  cardResizeObserver.observe(card);
  syncStickyOffset();
  const render=()=>{
    card.style.transform=`translate3d(${state.x}px,${state.y}px,0) rotate(${state.angle}deg)`;
    updateLanyard();
  };
  const updateLanyard=()=>{
    const fullPage=cardStage.classList.contains('is-pulled');
    const stageRect=cardStage.getBoundingClientRect();
    const mountRect=mount.getBoundingClientRect();
    const cardRect=card.getBoundingClientRect();
    const width=fullPage?window.innerWidth:cardStage.clientWidth;
    const height=fullPage?window.innerHeight:cardStage.clientHeight;
    if(!width||!height)return;
    lanyard.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const offsetX=fullPage?0:stageRect.left;
    const offsetY=fullPage?0:stageRect.top;
    const startX=mountRect.left+mountRect.width/2-offsetX;
    const startY=mountRect.top+mountRect.height/2-offsetY;
    const endX=cardRect.left+cardRect.width/2-offsetX;
    const endY=cardRect.top-offsetY-2;
    const deltaX=endX-startX;
    const deltaY=endY-startY;
    const bend=clamp(deltaX*.12,-48,48)+(fullPage?0:2);
    const path=`M ${startX} ${startY} C ${startX+deltaX*.28+bend} ${startY+deltaY*.38}, ${startX+deltaX*.78+bend} ${startY+deltaY*.68}, ${endX} ${endY}`;
    strapPaths.forEach(strap=>strap.setAttribute('d',path));
  };
  const movementBounds=()=>{
    const left=parseFloat(card.style.left)||0;
    const top=parseFloat(card.style.top)||0;
    const width=card.offsetWidth;
    const height=card.offsetHeight;
    const angle=20*Math.PI/180;
    const extentX=(width*Math.cos(angle)+height*Math.sin(angle)-width)/2;
    const extentY=(height*Math.cos(angle)+width*Math.sin(angle)-height)/2;
    let minX=12+extentX-left;
    let maxX=window.innerWidth-12-extentX-left-width;
    let minY=12+extentY-top;
    let maxY=window.innerHeight-12-extentY-top-height;
    if(maxX<minX)minX=maxX=(window.innerWidth-width)/2-left;
    if(maxY<minY)minY=maxY=(window.innerHeight-height)/2-top;
    return {minX,maxX,minY,maxY};
  };
  const floatCard=()=>{
    if(cardStage.classList.contains('is-pulled'))return;
    const cardRect=card.getBoundingClientRect();
    const stageHeight=cardStage.getBoundingClientRect().height;
    cardStage.style.setProperty('--id-card-stage-height',`${stageHeight}px`);
    cardStage.classList.add('is-pulled');
    cardStage.parentElement.classList.add('is-card-dragging');
    card.style.left=`${cardRect.left}px`;
    card.style.top=`${cardRect.top}px`;
    card.style.width=`${cardRect.width}px`;
    card.classList.add('is-floating');
    state.x=0;state.y=0;state.angle=0;state.vx=0;state.vy=0;state.va=0;
    render();
  };
  const restoreCard=()=>{
    card.style.removeProperty('left');
    card.style.removeProperty('top');
    card.style.removeProperty('width');
    card.style.removeProperty('transform');
    card.classList.remove('is-floating','is-dragging');
    cardStage.classList.remove('is-pulled');
    cardStage.parentElement.classList.remove('is-card-dragging');
    cardStage.style.removeProperty('--id-card-stage-height');
    updateLanyard();
  };
  const stopReturn=()=>{
    if(animationFrame)cancelAnimationFrame(animationFrame);
    animationFrame=0;
    lastFrameTime=0;
  };
  const startReturn=()=>{
    stopReturn();
    if(!cardStage.classList.contains('is-pulled'))return;
    if(reducedMotion){
      state.x=0;state.y=0;state.angle=0;state.vx=0;state.vy=0;state.va=0;
      render();
      restoreCard();
      return;
    }
    const animate=time=>{
      const delta=lastFrameTime?Math.min((time-lastFrameTime)/1000,.032):0;
      lastFrameTime=time;
      state.vx+=(-180*state.x-17*state.vx)*delta;
      state.vy+=(-180*state.y-17*state.vy)*delta;
      state.va+=(-180*state.angle-17*state.va)*delta;
      state.x+=state.vx*delta;
      state.y+=state.vy*delta;
      state.angle+=state.va*delta;
      if(Math.abs(state.x)<.08&&Math.abs(state.y)<.08&&Math.abs(state.angle)<.08&&Math.abs(state.vx)<.3&&Math.abs(state.vy)<.3&&Math.abs(state.va)<.3){
        state.x=0;state.y=0;state.angle=0;state.vx=0;state.vy=0;state.va=0;
        render();
        animationFrame=0;
        lastFrameTime=0;
        restoreCard();
        return;
      }
      render();
      animationFrame=requestAnimationFrame(animate);
    };
    animationFrame=requestAnimationFrame(animate);
  };
  const finishPull=event=>{
    if(!drag||event.pointerId!==drag.pointerId)return;
    drag=null;
    card.classList.remove('is-dragging');
    startReturn();
  };

  cardStage.addEventListener('pointerdown',event=>{
    if(!event.target.closest('.id-card')&&!event.target.matches('.id-strap-hit'))return;
    if(event.pointerType==='mouse'&&event.button!==0)return;
    stopReturn();
    floatCard();
    card.focus({preventScroll:true});
    card.classList.add('is-dragging');
    drag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,originX:state.x,originY:state.y,lastTime:performance.now()};
    cardStage.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  cardStage.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.pointerId)return;
    const now=performance.now();
    const delta=Math.max((now-drag.lastTime)/1000,.008);
    const bounds=movementBounds();
    const x=clamp(drag.originX+event.clientX-drag.startX,bounds.minX,bounds.maxX);
    const y=clamp(drag.originY+event.clientY-drag.startY,bounds.minY,bounds.maxY);
    const angle=clamp(x/Math.max(Math.abs(bounds.minX),Math.abs(bounds.maxX),1)*18+y/Math.max(Math.abs(bounds.minY),Math.abs(bounds.maxY),1)*2,-20,20);
    state.vx=clamp((x-state.x)/delta,-1200,1200);
    state.vy=clamp((y-state.y)/delta,-1200,1200);
    state.va=clamp((angle-state.angle)/delta,-240,240);
    state.x=x;state.y=y;state.angle=angle;
    drag.lastTime=now;
    render();
  });
  cardStage.addEventListener('pointerup',finishPull);
  cardStage.addEventListener('pointercancel',finishPull);
  cardStage.addEventListener('lostpointercapture',finishPull);
  card.addEventListener('pointermove',event=>{
    if(drag||animationFrame)return;
    const bounds=card.getBoundingClientRect();
    state.angle=clamp((event.clientX-(bounds.left+bounds.width/2))/bounds.width*5,-2.5,2.5);
    render();
  });
  card.addEventListener('pointerleave',()=>{
    if(!drag&&!animationFrame){state.angle=0;render();}
  });

  card.addEventListener('keydown',event=>{
    const step=event.shiftKey?28:16;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();
    stopReturn();
    floatCard();
    card.classList.add('is-dragging');
    const bounds=movementBounds();
    if(event.key==='ArrowLeft')state.x=clamp(state.x-step,bounds.minX,bounds.maxX);
    if(event.key==='ArrowRight')state.x=clamp(state.x+step,bounds.minX,bounds.maxX);
    if(event.key==='ArrowUp')state.y=clamp(state.y-step,bounds.minY,bounds.maxY);
    if(event.key==='ArrowDown')state.y=clamp(state.y+step,bounds.minY,bounds.maxY);
    state.angle=clamp(state.x/Math.max(Math.abs(bounds.minX),Math.abs(bounds.maxX),1)*18+state.y/Math.max(Math.abs(bounds.minY),Math.abs(bounds.maxY),1)*2,-20,20);
    render();
  });
  card.addEventListener('keyup',event=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    card.classList.remove('is-dragging');
    startReturn();
  });
  card.addEventListener('blur',()=>{
    card.classList.remove('is-dragging');
    startReturn();
  });
  const refreshLanyard=()=>{
    if(cardStage.classList.contains('is-pulled')){
      const bounds=movementBounds();
      state.x=clamp(state.x,bounds.minX,bounds.maxX);
      state.y=clamp(state.y,bounds.minY,bounds.maxY);
      render();
    }else updateLanyard();
  };
  aboutDetails.addEventListener('toggle',()=>{
    cardColumn.classList.toggle('is-about-reading',aboutDetails.open);
    requestAnimationFrame(updateLanyard);
  });
  const handlePageScroll=()=>{
    if(!cardStage.classList.contains('is-pulled')){
      updateLanyard();
      return;
    }
    const pointerId=drag?drag.pointerId:null;
    drag=null;
    stopReturn();
    card.classList.remove('is-dragging');
    state.x=0;state.y=0;state.angle=0;state.vx=0;state.vy=0;state.va=0;
    if(pointerId!==null&&cardStage.hasPointerCapture(pointerId)){
      cardStage.releasePointerCapture(pointerId);
    }
    restoreCard();
  };
  window.addEventListener('resize',refreshLanyard,{passive:true});
  window.addEventListener('scroll',handlePageScroll,{passive:true});
  updateLanyard();
}

/* REVEAL */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);}});
},{threshold:0.07,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.rv').forEach(el=>obs.observe(el));