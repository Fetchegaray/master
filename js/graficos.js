"use strict";
/* Gráficos en SVG, sin bibliotecas. El color sigue a la app o al elemento, no a su puesto. Paleta validada para daltonismo sobre #151a21. */
const Graf=(()=>{
  const COL=['#3987e5','#d95926','#199e70','#c98500'], OTROS='#77818c';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), nf=n=>Number(n).toLocaleString('es-AR');
  const tope=m=>{ if(m<=4) return 4; const p=10**Math.floor(Math.log10(m)); return [1,2,4,5,10].map(k=>k*p).find(v=>v>=m); };
  const dia=(d,l)=>new Date(d+'T12:00').toLocaleDateString('es-AR',l?{weekday:'short',day:'numeric',month:'short'}:{day:'numeric',month:'short'});
  const leyenda=S=>S.length>1?`<div class="ley">${S.map(s=>`<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div>`:'';
  /* X: fechas, S: [{n,c,v:[]}] · forma 'lineas' o 'barras' (apiladas) */
  function tiempo(X,S,forma,W=900){ const H=250,L=38,B=26,T=10,w=W-L-8,h=H-T-B,n=X.length, tot=X.map((_,i)=>S.reduce((a,s)=>a+s.v[i],0)), mx=tope(Math.max(1,...(forma==='barras'?tot:S.flatMap(s=>s.v)))), y=v=>T+h-h*v/mx, bw=w/n, x=i=>L+bw*(i+.5); let g='';
    for(let k=0;k<=4;k++){ const v=mx*k/4; g+=`<line x1="${L}" x2="${W-8}" y1="${y(v)}" y2="${y(v)}" stroke="#29313c" stroke-width="1"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end">${nf(v)}</text>`; }
    const paso=Math.max(1,Math.ceil(n/(W/90))); X.forEach((d,i)=>{ if(i%paso===0) g+=`<text x="${x(i)}" y="${H-7}" text-anchor="middle">${dia(d)}</text>`; });
    if(forma==='barras') X.forEach((_,i)=>{ let a=0; const u=S.filter(s=>s.v[i]>0), an=Math.min(24,Math.max(2,bw-2)); u.forEach((s,k)=>{ const y1=y(a),y0=y(a+s.v[i]), al=Math.max(1,y1-y0-(k?2:0)), r=k===u.length-1?Math.min(4,al,an/2):0, xx=x(i)-an/2; g+=`<path fill="${s.c}" d="M${xx},${y0+al}V${y0+r}q0,${-r} ${r},${-r}h${an-2*r}q${r},0 ${r},${r}V${y0+al}z"/>`; a+=s.v[i]; }); });
    else S.forEach(s=>{ g+=`<polyline fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${s.v.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}"/>`; });
    g+=`<line class="cur" y1="${T}" y2="${T+h}" stroke="#77818c" visibility="hidden"/>`; X.forEach((d,i)=>{ const t=`<b>${dia(d,1)}</b>`+S.map(s=>`<div><span><i style="background:${s.c}"></i>${esc(s.n)}</span><b>${nf(s.v[i])}</b></div>`).join(''); g+=`<rect data-tip="${esc(t)}" data-x="${x(i)}" x="${L+bw*i}" y="${T}" width="${bw}" height="${h}" fill="transparent"/>`; });
    return leyenda(S)+`<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Actividad por día">${g}</svg>`; }
  const tabla=(X,S,tot=true)=>`<div class="ts" style="max-height:290px;overflow:auto"><table><thead><tr><th>Día</th>${S.map(s=>`<th class="n">${esc(s.n)}</th>`).join('')}${tot?'<th class="n">Total</th>':''}</tr></thead><tbody>${X.map((d,i)=>[d,i]).reverse().map(([d,i])=>`<tr><td>${dia(d,1)}</td>${S.map(s=>`<td class="n">${nf(s.v[i])}</td>`).join('')}${tot?`<td class="n"><b>${nf(S.reduce((a,s)=>a+s.v[i],0))}</b></td>`:''}</tr>`).join('')}</tbody></table></div>`;
  const ranking=(F,c)=>{ const m=Math.max(1,...F.map(f=>f.v)); return F.length?`<div class="hb">${F.map(f=>`<button ${f.at||''} title="${esc(f.n)}"><span>${esc(f.n)}</span><i style="width:${100*f.v/m}%;background:${f.c||c||COL[0]}"></i><b>${nf(f.v)}</b></button>`).join('')}</div>`:'<p class="hint">Sin actividad en este período.</p>'; };
  return {COL,OTROS,esc,nf,dia,tiempo,tabla,ranking};
})();
