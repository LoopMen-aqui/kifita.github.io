/* Kifita · abertura "ilha de edição" (dez/2026)
   1. Intro: cortes rápidos dos projetos → color grading (antes/depois de Uma História da Mídia)
      → letras KIFITA coladas na mesa de corte → corte de navalha que abre o site.
      Uma vez por sessão; ?intro força; não toca com link direto para seção (#) nem com "reduzir movimento".
   2. Entrada do topo: avatar, nome letra por letra, etiquetas e adesivos depois da intro.
   3. Corte de cena: os botões do menu do topo levam à seção com um "corte" (cartela de cena + timecode). */
(function(){
  const D=document, H=D.documentElement;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OK=['pt','en','es'];
  function lang(){ const l=(H.lang||'').slice(0,2); if(OK.includes(l)&&l!=='pt') return l;
    const q=new URLSearchParams(location.search).get('lang'); if(OK.includes(q)) return q;
    try{ const s=localStorage.getItem('kifita-lang'); if(OK.includes(s)) return s; }catch(e){}
    const nl=navigator.language||'pt'; return /^es/i.test(nl)?'es':/^pt/i.test(nl)?'pt':'en'; }
  const T={
    pt:{skip:'Pular intro',tag:'Do set à capa',roles:'Câmera · Montagem · Cor · Foto · Ilustração',before:'Antes',after:'Depois',grade:'Color grading',scene:'Cena'},
    en:{skip:'Skip intro',tag:'From set to cover',roles:'Camera · Editing · Color · Photo · Illustration',before:'Before',after:'After',grade:'Color grading',scene:'Scene'},
    es:{skip:'Saltar intro',tag:'Del set a la portada',roles:'Cámara · Montaje · Color · Foto · Ilustración',before:'Antes',after:'Después',grade:'Etalonaje',scene:'Escena'}
  };
  const pad=n=>String(n).padStart(2,'0');
  const tc=ms=>{ const f=Math.floor(ms*24/1000), s=Math.floor(f/24); return '01:00:'+pad(s%60)+':'+pad(f%24); };

  /* ---------- 2. ENTRADA DO TOPO ---------- */
  function heroGo(){
    if(!H.classList.contains('hero-wait')) return;
    D.querySelectorAll('.hero-name .l').forEach((l,i)=>l.style.setProperty('--k',i));
    H.classList.add('hero-go'); H.classList.remove('hero-wait');
  }

  /* ---------- 1. INTRO ---------- */
  const play=H.classList.contains('intro-pending');
  if(play) intro(); else heroGo();

  function intro(){
    try{ sessionStorage.setItem('kifita-intro2','1'); }catch(e){}
    const t=T[lang()];
    const SHOTS=[
      // [arquivo HD, versões (srcset), arquivo leve para o fundo desfocado, legenda, ponto de foco, sempre emoldurada?]
      ['intro/hdm-c1-hd.jpg','historia-midia/c1-depois.jpg 1280w, intro/hdm-c1-hd.jpg 1920w','historia-midia/c1-depois.jpg','Uma História da Mídia','30% 30%'],
      ['cidade-errante/frame-2.jpg','','cidade-errante/frame-2.jpg','Cidade Errante','50% 50%'],
      ['img/toni/tv-03.webp','img/toni/tv-03-t.webp 439w, img/toni/tv-03.webp 1350w','img/toni/tv-03-t.webp','Mostra Toni Venturi','50% 22%'],
      ['lowparking/d02.jpg','lowparking/d02-p.jpg 534w, lowparking/d02.jpg 1066w','lowparking/d02-p.jpg','LOWPARKING','50% 55%'],
      ['fotografia/f05.jpg','fotografia/f05-p.jpg 799w, fotografia/f05.jpg 1365w','fotografia/f05-p.jpg','Foco Errado','45% 30%'],
      ['img/moda/em-03.webp','','img/moda/em-03.webp','Existe Moda em SP?','50% 28%'],
      ['eu/head-orange.jpg','','eu/head-orange.jpg','@loopim._','50% 50%',1]
    ];
    const GRADE=['historia-midia/c3-antes.jpg 1280w, intro/hdm-c3-antes-hd.jpg 1920w','historia-midia/c3-depois.jpg 1280w, intro/hdm-c3-depois-hd.jpg 1920w'];
    const SZ='(orientation:portrait) 100vh, 100vw';
    const root=D.createElement('div'); root.className='kf-in';
    const shots=SHOTS.map((s,i)=>'<figure class="kf-in__shot'+(s[5]?' fit':'')+'" style="--fp:'+s[4]+';--rot:'+(i%2?1.6:-1.8)+'deg"><img class="kf-in__bg" src="'+s[2]+'" alt=""><img class="kf-in__fg" src="'+s[0]+'"'+(s[1]?' srcset="'+s[1]+'" sizes="'+SZ+'"':'')+' alt="" decoding="async"></figure>').join('');
    const word='KIFITA'.split('').map((c,i)=>'<span style="--i:'+i+';--r:'+[-7,5,-3,8,-5,6][i]+'deg">'+c+'</span>').join('');
    // trilhas da timeline: blocos que o cursor vai "gravando"
    const v1=SHOTS.map((s,i)=>'<i style="left:'+(3+i*4.9).toFixed(1)+'%;width:4.6%"></i>').join('')+'<i class="g" style="left:37.6%;width:26%"></i><i class="k" style="left:64%;width:33%"></i>';
    root.innerHTML=
      '<div class="kf-in__all">'+
        '<div class="kf-in__stage" aria-hidden="true">'+shots+
          '<div class="kf-in__grade"><img src="historia-midia/c3-antes.jpg" srcset="'+GRADE[0]+'" sizes="'+SZ+'" alt=""><div class="kf-in__after"><img src="historia-midia/c3-depois.jpg" srcset="'+GRADE[1]+'" sizes="'+SZ+'" alt=""></div><i class="kf-in__wipe"></i>'+
            '<span class="kf-in__gl kf-in__gl--a">'+t.before+'</span><span class="kf-in__gl kf-in__gl--b">'+t.after+'</span></div>'+
          '<div class="kf-in__title mat"><div class="kf-in__word">'+word+'</div><p class="kf-in__tag">'+t.tag+'</p><p class="kf-in__roles">'+t.roles+'</p></div>'+
        '</div>'+
        '<div class="kf-in__bar kf-in__bar--top" aria-hidden="true"><span class="kf-in__rec"><i></i>REC</span><span class="kf-in__file">KIFITA_REEL_2026.prproj</span><b class="kf-in__tc">01:00:00:00</b></div>'+
        '<div class="kf-in__bar kf-in__bar--bot" aria-hidden="true"><span class="kf-in__clip"></span>'+
          '<div class="kf-in__tl"><div class="kf-in__tr"><em>V2</em><div><i class="a" style="left:37.6%;width:26%"></i></div></div><div class="kf-in__tr"><em>V1</em><div>'+v1+'</div></div><div class="kf-in__tr kf-in__tr--a"><em>A1</em><div><i style="left:0;width:97%"></i></div></div><b class="kf-in__ph"></b></div></div>'+
        '<i class="kf-in__razor" aria-hidden="true"></i>'+
      '</div>'+
      '<button type="button" class="kf-in__skip">'+t.skip+' <span aria-hidden="true">⏭</span></button>';
    D.body.appendChild(root); H.classList.add('intro-lock'); H.classList.remove('intro-pending');
    const all=root.querySelector('.kf-in__all'), tcEl=root.querySelector('.kf-in__tc'), clip=root.querySelector('.kf-in__clip');
    const shotEls=[...root.querySelectorAll('.kf-in__shot')], grade=root.querySelector('.kf-in__grade'), title=root.querySelector('.kf-in__title');
    const ok=shotEls.map(f=>{ const im=f.querySelector('.kf-in__fg'); return ()=>im.complete&&im.naturalWidth>0; });
    let done=false, exiting=false; const timers=[];
    const at=(ms,fn)=>timers.push(setTimeout(()=>{ if(!done) fn(); },ms));
    const t0=performance.now();
    (function tick(now){ if(done) return; const e=now-t0; tcEl.textContent=tc(e); root.style.setProperty('--ph',Math.min(1,e/4100).toFixed(4)); requestAnimationFrame(tick); })(t0);

    // cortes rápidos
    let cur=null;
    const stage=root.querySelector('.kf-in__stage');
    // foto muito diferente do formato da tela (vertical no computador, horizontal no celular): vira cópia emoldurada sobre fundo desfocado
    function frame(f,i){ const im=f.querySelector('.kf-in__fg'), sw=stage.clientWidth, sh=stage.clientHeight, r=im.naturalWidth/im.naturalHeight, sr=sw/sh;
      const fit=SHOTS[i][5]||Math.max(r/sr,sr/r)>1.4; f.classList.toggle('fit',fit);
      if(fit){ const k=Math.min(sw*.86/r, sh*.82); im.style.height=k.toFixed(0)+'px'; im.style.width=(k*r).toFixed(0)+'px'; } else { im.style.height=im.style.width=''; } }
    function show(el,label){ if(cur&&cur!==el) cur.classList.remove('on'); if(el){ el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); } cur=el; clip.textContent=label||''; }
    SHOTS.forEach((s,i)=>at(140+i*185,()=>{ if(ok[i]()){ frame(shotEls[i],i); show(shotEls[i],'A001_C0'+pad(i+1)+' · '+s[3]); } }));
    // color grading
    at(1480,()=>{ show(grade,t.grade+' · Uma História da Mídia'); root.classList.add('is-grade'); });
    // mesa de corte + KIFITA
    at(2620,()=>{ show(title,'KIFITA'); root.classList.add('is-title'); });
    const still=+(new URLSearchParams(location.search).get('introstill')||0); // teste: congela a intro neste milissegundo
    if(still){ at(still,()=>{ root.classList.add('kf-still'); done=true; timers.forEach(clearTimeout); }); return; }
    at(3950,exit);

    function exit(){
      if(exiting) return; exiting=true; timers.forEach(clearTimeout);
      root.classList.add('is-cut');
      setTimeout(()=>{
        const twin=all.cloneNode(true); twin.classList.add('kf-in__all--b'); all.classList.add('kf-in__all--a');
        twin.querySelector('.kf-in__tc').textContent=tcEl.textContent; all.after(twin);
        H.classList.remove('intro-lock'); heroGo();
        requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('is-open')));
        setTimeout(finish,800);
      },260);
    }
    function finish(){ if(done) return; done=true; timers.forEach(clearTimeout); root.remove(); H.classList.remove('intro-lock'); heroGo(); removeEventListener('keydown',key); }
    function key(e){ if(e.key==='Escape'||e.key==='Enter'||e.key===' ') { e.preventDefault(); exit(); } }
    addEventListener('keydown',key);
    root.addEventListener('click',exit);
    setTimeout(finish,9000); // segurança
  }

  /* ---------- 3. CORTE DE CENA NO MENU ---------- */
  if(reduce) return;
  const order=[...D.querySelectorAll('#mnav a[href^="#"]')].map(a=>a.getAttribute('href'));
  let busy=false;
  D.querySelectorAll('.nav a.pill[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const href=a.getAttribute('href'), target=D.querySelector(href);
    if(!target||busy||e.metaKey||e.ctrlKey||e.shiftKey) return;
    e.preventDefault(); busy=true;
    const n=order.indexOf(href), t=T[lang()];
    const c=D.createElement('div'); c.className='kf-cut'; c.setAttribute('aria-hidden','true');
    c.innerHTML='<span class="mono">'+t.scene+' '+pad(n<0?1:n+1)+'</span><b>'+a.textContent.trim()+'</b><span class="mono kf-cut__tc">'+tc(scrollY*20)+'</span>';
    D.body.appendChild(c);
    requestAnimationFrame(()=>c.classList.add('in'));
    setTimeout(()=>{
      target.scrollIntoView({behavior:'instant',block:'start'});
      try{ history.pushState(null,'',href); }catch(err){}
      c.classList.add('out');
      setTimeout(()=>{ c.remove(); busy=false; },420);
    },430);
  }));
})();
