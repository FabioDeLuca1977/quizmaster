/* Barra del tempo: discreta, senza suoni. Tempo.avvia(minuti, muro, ms) · muro=1 conta anche a schermo spento (lavoro su carta) */
window.Tempo=(()=>{
  let tot=0,ms=0,da=0,muro=0,el=null,t=0;
  const css=document.createElement('style');
  css.textContent='#tempo{position:sticky;top:0;z-index:5;background:#fff;max-width:620px;margin:0 auto;padding:8px 16px 4px;display:flex;align-items:center;gap:10px;font-size:15px;color:#555}#tempo[hidden]{display:none}#tempo i{flex:1;height:6px;border-radius:3px;background:#e5e7eb;overflow:hidden}#tempo b{display:block;height:100%;background:#94a3b8;border-radius:3px}';
  document.head.append(css);
  const passati=()=>ms+(da?Date.now()-da:0);
  function disegna(){if(!tot||!el)return;const p=passati(),m=Math.ceil((tot-p)/6e4);
    el.querySelector('b').style.width=Math.min(100,p/tot*100)+'%';
    el.querySelector('span').textContent=p>=tot?'Tempo finito':m<=1?'ultimo minuto':'circa '+m+' minuti'}
  function ferma(){if(da){ms=passati();da=0}clearInterval(t);if(el)el.hidden=true}
  function riparti(){if(!tot)return;if(!da)da=Date.now();el.hidden=false;clearInterval(t);t=setInterval(disegna,2000);disegna()}
  document.addEventListener('visibilitychange',()=>{if(!tot||!el||el.hidden)return;if(document.hidden&&!muro){ms=passati();da=0}else if(!document.hidden&&!da)da=Date.now();disegna()});
  return{avvia(min,m,gia){if(!(min>0))return;if(!el){el=document.createElement('div');el.id='tempo';el.innerHTML='<i aria-hidden="true"><b></b></i><span></span>';document.body.prepend(el)}
      tot=min*6e4;ms=gia||0;da=0;muro=m;riparti()},ferma,riparti,passati,finito:()=>tot>0&&passati()>=tot,minuti:()=>Math.round(tot/6e4),spegni(){ferma();tot=0}}
})();
