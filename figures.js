function illustration(note) {
  const key = note.id, col = note.ink
  let seed=971
  const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647)
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const line=(x,y,a,b,op=.5,extra='')=>`<path d="M${x} ${y}L${a} ${b}" stroke="${col}" opacity="${op}" fill="none" ${extra}/>`
  const dot=(x,y,r=2,fill=col,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/>`
  const ring=(x,y,r,opacity=.45,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" opacity="${opacity}" ${extra}/>`
  const pulse=(x,y)=>dot(x,y,17,col,.08)+dot(x,y,9,col,.18)+dot(x,y,4,'#fff')+ring(x,y,10,.8)
  let art=''
  if(note.art==='clusters'){
    const cells=[[92,84,58,38,-23],[217,72,51,39,28],[157,164,64,39,7]]
    art=line(92,84,217,72,.55,'stroke-dasharray="4 6"')+line(92,84,157,164,.55,'stroke-dasharray="4 6"')+line(157,164,217,72,.55,'stroke-dasharray="4 6"')
    cells.forEach(([x,y,w,h,a],i)=>{
      art+=`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="${w}" ry="${h}" fill="${col}" fill-opacity=".055" stroke="${col}" stroke-opacity=".63" stroke-dasharray="2 4"/>`+
      times(75,()=>{let t=rnd()*2*Math.PI,r=.09+.9*(rnd()**.64);return dot(Math.cos(t)*r*w,Math.sin(t)*r*h,1+rnd()*1.4,i===1?'#8facef':col,.38+rnd()*.62)})+
      `<path d="M-5 0H5M0 -5V5" stroke="white" stroke-width="2"/></g>`
    })
    art+=`<path d="M265 144H319M274 134V192" stroke="#ffd58b" stroke-opacity=".45" stroke-dasharray="3 3"/>`+dot(274,144,17,'#ffc987',.1)+dot(274,144,5,'#ffd697')+`<circle cx="274" cy="144" r="11" fill="none" stroke="#ffd697"/>`
  }
  if(note.art==='arp'){
    const machine=(x,y)=>`<g transform="translate(${x} ${y})" stroke="${col}" stroke-width="1.8" fill="#122540"><rect x="-24" y="-18" width="48" height="31" rx="4"/><path d="M-21 6H21M0 13V20M-12 20H12"/><circle cy="9.5" r=".8" fill="${col}" stroke="none"/></g>`
    const router=`<g transform="translate(160 50)" stroke="${col}" stroke-width="1.7" fill="#162d4d"><path d="M-24 -5V-23M24 -5V-23"/><rect x="-33" y="-6" width="66" height="19" rx="5"/><path d="M-24 4H-12M-8 4H-3M10 4H13M17 4H20M24 4H27"/></g>`
    const fork=(direction)=>`<path d="M160 64V93Q160 106 ${160+direction*14} 106H${160+direction*78}Q${160+direction*91} 106 ${160+direction*91} 119V156" stroke="${col}" stroke-width="1.8" fill="none" opacity=".85"/>`
    art=ring(160,110,88,.2,'stroke-dasharray="3 5"')+fork(-1)+fork(1)+router+machine(69,174)+machine(251,174)+pulse(97,106)+pulse(223,106)
    art+=`<g transform="translate(160 106)"><circle r="27" fill="#f8bf7311"/><path d="M0 -19L21 17H-21Z" stroke="#ffcd8d" stroke-width="1.7" stroke-linejoin="round" fill="#30261e"/><path d="M0 -6V4M0 10V11" stroke="#ffcd8d" stroke-width="3" stroke-linecap="round"/></g>`
  }
  if(note.art==='clock'){
    art=ring(174,114,92,.2,'stroke-dasharray="3 6"')+ring(174,114,78,.44)+dot(174,114,76,'#111c2c',.8)
    art+=times(60,i=>{
      const a=2*Math.PI*i/60,r=i%5===0?62:69
      return line(174+r*Math.sin(a),114-r*Math.cos(a),174+72*Math.sin(a),114-72*Math.cos(a),i%5===0?.88:.36)
    })
    art+='<path d="M174 114V58 A56 56 0 0 1 222.5 86Z" fill="#ffc082" fill-opacity=".22"/><path d="M174 58 A56 56 0 0 1 222.5 86" fill="none" stroke="#ffc082" stroke-width="2.5"/>'
    art+=times(3,i=>`<path d="M26 ${85+i*29}H${68+i*12}L${97+i*10} 114H174" fill="none" stroke="#85b9fb" opacity=".59" stroke-dasharray="3 4"/>`+dot(30+i*12,85+i*29,3,'#86baff'))
    art+=line(174,114,174,58,.94,'stroke-width="2"')+line(174,114,222.5,86,1,'stroke-width="3"')+pulse(222.5,86)+dot(174,114,5,'#fff')
    art+='<path d="M145 142H157L163 132L171 151L177 141H202" fill="none" stroke="#96dcca" stroke-width="1.6"/>'
  }
  return `<svg class="diagram" viewBox="0 0 320 230" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><pattern id="grid-${key}" width="16" height="16" patternUnits="userSpaceOnUse">${dot(1,1,.8,col,.27)}</pattern><radialGradient id="glow-${key}"><stop stop-color="${col}" stop-opacity=".14"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><rect x="-200" y="-180" width="720" height="600" fill="url(#grid-${key})"/><rect width="320" height="230" fill="url(#glow-${key})"/>${art}</svg>`
}
