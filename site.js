(function portfolio(){
const $=q=>document.querySelector(q)
const paths={
  projects:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  articles:'<path d="M5 3h14v18H5zM9 7h6m-6 5h6m-6 5h4"/>',
  home:'<path d="m2 10 10-8 10 8M5 8v13h5v-7h4v7h5V8"/>',
  contact:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  github:'<path d="M9 21v-3c0-1 .35-1.6.85-2-3.8-.44-6.1-2.1-6.1-6.15 0-1.41.47-2.53 1.4-3.52-.2-.64-.48-1.94.18-3.75 1.58-.15 3.27.88 4.1 1.4a13 13 0 0 1 5.14 0c.83-.52 2.52-1.55 4.1-1.4.66 1.81.38 3.11.18 3.75.93.99 1.4 2.11 1.4 3.52 0 4.05-2.3 5.71-6.1 6.15.5.4.85 1 .85 2v3M9 19c-4 1.2-4.2-2.3-6-2.7"/>',
  detect:'<path d="M2 12h4l3-8 5 16 3-8h5"/><path d="M3 6h2m14 12h2"/>',
  hunt:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5" stroke-dasharray="19 13"/><path d="m12 12 8-8"/><circle cx="12" cy="12" r="1"/>',
  flow:'<rect x="2" y="3" width="7" height="6" rx="1.4"/><rect x="15" y="15" width="7" height="6" rx="1.4"/><path d="M9 6h7a3 3 0 1 1 0 6H8a3 3 0 1 0 0 6h7"/>',
  intel:'<circle cx="12" cy="12" r="3"/><circle cx="5" cy="4" r="2"/><circle cx="20" cy="7" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="20" r="2"/><path d="m6.5 5.5 3.5 4.3m4.5.7 3.8-2.3M10 14l-3.5 3.5M14 14.3l3.6 4.1"/>',
  award:'<path d="m8 14-2 8 6-3 6 3-2-8"/><circle cx="12" cy="9" r="7"/><path d="m9.2 9 2 2 3.6-4"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/>',
  linked:'<rect x="2" y="2" width="20" height="20" rx="3" stroke="none" fill="currentColor"/><path d="M6 10v7m4 0v-7m0 3a3.6 3.6 0 0 1 7 1v3" stroke="var(--side)" stroke-width="2.3" stroke-linecap="square"/><circle cx="6" cy="6.8" r="1.3" fill="var(--side)" stroke="none"/>',
  incident:'<path d="M12 2 3.5 5v6c0 5.8 4.2 9.2 8.5 11 4.3-1.8 8.5-5.2 8.5-11V5Z"/><path d="M12 7v5m0 3h.01"/>',
  network:'<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="7" height="6" rx="1"/><rect x="15" y="16" width="7" height="6" rx="1"/><path d="M12 8v4m-6.5 4v-4h13v4"/>',
  binary:'<path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8Zm0 0v6h6M8 13h1v5"/><rect x="12.5" y="13" width="3.5" height="5" rx=".8"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 12h18"/>',
  folder:'<path d="M3 5h6l3 3h9v11H3z"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`
const profile='https://www.linkedin.com/in/umutsaritas/'
const github='https://github.com/Umutsaritass'
const headline='Cybersecurity Analyst | Security Automation | AI Security'
const read=k=>{try{return localStorage.getItem('us-'+k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem('us-'+k,v)}catch{}}
let tr=read('lang')!=='en', light=read('theme')==='light', query=''
const t=(a,b)=>tr?b:a, data=n=>tr?n.tr:n.en, label=k=>topics[k][+tr]
const route=()=>{try{return location.hash.slice(2).split('/').map(decodeURIComponent)}catch{return []}}
const titles=()=>({home:t('Home','Ana sayfa'),articles:t('Articles','Yazılar'),projects:t('Projects','Projeler'),contact:t('Contact','İletişim')})
const section=()=>({projects:'projects',notes:'articles',articles:'articles',tag:'articles',topic:'articles',topics:'articles',contact:'contact'})[route()[0]]||'home'
const tagset=[...new Set(notes.flatMap(n=>n.tags))]
function shell(){
  document.documentElement.lang=t('en','tr')
  document.documentElement.dataset.theme=light?'light':'dark'
  $('.skip').textContent=t('Skip to content','İçeriğe geç')
  const current=section()
  const theme=light?t('Dark theme','Koyu tema'):t('Light theme','Açık tema')
  $('#sidebar').innerHTML=`<div class="identity"><a class="profile" href="#/"><img src="./avatar.jpg" alt="" width="104" height="104"><div><b>Umut Sarıtaş</b><span lang="en">Security Engineer</span></div></a></div>
  <nav aria-label="${t('Main','Ana menü')}">${Object.entries(titles()).map(([k,v])=>`<a href="#/${k==='home'?'':k}" ${current===k?'aria-current="page"':''}>${icon(k)}${v}</a>`).join('')}</nav>
  <div class="tools"><a href="${profile}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linked')}<span>LinkedIn</span></a>
  <button id="theme" aria-label="${theme}" title="${theme}">${icon(light?'moon':'sun')}</button></div>`
  $('.top').innerHTML=`<div class="brand"></div><div class="actions"><label>${icon('search')}<input type="search" id="search" autocomplete="off" aria-label="${t('Search articles','Yazılarda ara')}" placeholder="${t('Search articles','Yazılarda ara')}"><kbd>/</kbd></label><button id="lang" aria-label="${t('Türkçeye geç','Switch to English')}">${icon('globe')}${t('TR','EN')}</button></div>`
  $('#lang').onclick=()=>{tr=!tr;save('lang',t('en','tr'));query='';shell();show()}
  $('#theme').onclick=()=>{light=!light;save('theme',light?'light':'dark');shell();show();$('#theme').focus({preventScroll:true})}
  $('#search').value=query
  $('#search').oninput=e=>{query=e.target.value;show();window.scrollTo(0,0)}
}
const tags=items=>`<div class="tags">${items.map(v=>`<a href="#/tag/${encodeURIComponent(v)}" ${route()[1]===v?'aria-current="page"':''}>${v}</a>`).join('')}</div>`
const rail=()=>`<aside class="rail"><h2>${t('Tags','Etiketler')}</h2>${tags(tagset)}</aside>`
const card=n=>`<article class="card" style="--ink:${n.ink}"><a href="#/notes/${n.id}"><div class="teaser"><span class="eyebrow">${icon('folder')}${label(n.topic)}</span><h2>${data(n)[0]}</h2><p>${data(n)[1]}</p></div><div class="cover">${illustration(n)}</div></a></article>`
const crumb=str=>`<div class="crumb"><a href="#/articles">${titles().articles}</a><span>/</span>${str}</div>`
const arpFigures=[
  ['@arpHosts','./arp-hosts.svg',1273,846,
   ['IP and MAC addresses in the lab','Laboratuvardaki cihazların IP ve MAC adresleri'],
   ['The gateway, Windows host and Kali Linux host appear in the same device list.','Cihaz listesinde ağ geçidi, Windows ve Kali Linux makineleri görünüyor.']],
  ['@arpBefore','./arp-windows.webp',404,509,
   ['Windows ARP cache before the test','Test öncesinde Windows ARP tablosu'],
   ['The Windows ARP cache lists separate MAC addresses for the gateway and the second machine.','Windows ARP tablosunda ağ geçidi ve diğer makine için farklı MAC adresleri görünüyor.']],
  ['@arpAfter','./arp-changed.svg',1189,241,
   ['Windows ARP cache during the test','Test sırasında Windows ARP tablosu'],
   ['The red outline highlights the identical MAC addresses for two IPs.','Kırmızı çerçevede iki farklı IP için aynı MAC adresi görünüyor.']],
  ['@arpDns','./arp-dns.svg',781,156,
   ['DNS responses to the Windows host','Windows makinesine giden DNS yanıtları'],
   ['Two DNS response entries show the Windows host as the destination.','İki DNS yanıtında hedef 192.168.1.107 adresli Windows makinesi.']]
]
function arpFigure(i){
  const [,src,w,h,title,alt]=arpFigures[i]
  return `<figure class="arp-image">
    <button data-figure="${i}" aria-haspopup="dialog" aria-label="${t('Enlarge','Büyüt')} · ${title[+tr]}">
      <img src="${src}" alt="${alt[+tr]}" width="${w}" height="${h}">
    </button>
  </figure>`
}
function viewFigure(i,gallery=arpFigures){
  const dialog=document.createElement('dialog')
  dialog.className='arp-zoom'
  dialog.setAttribute('aria-labelledby','figure-title')
  dialog.innerHTML=`<header><span id="figure-title"></span><button type="button" data-close autofocus>${t('Close','Kapat')} ×</button></header>
    <div class="arp-frame" tabindex="0"><img></div>
    <footer><button type="button" data-back>← ${t('Previous','Önceki')}</button><button type="button" data-scale aria-pressed="false"></button><span aria-live="polite"></span><button type="button" data-next>${t('Next','Sonraki')} →</button></footer>`
  const image=dialog.querySelector('img'),frame=dialog.querySelector('.arp-frame'),scale=dialog.querySelector('[data-scale]')
  function resize(zoom){
    frame.classList.toggle('magnified',zoom)
    scale.textContent=zoom?t('Fit','Sığdır'):t('Enlarge','Büyüt')
    scale.setAttribute('aria-pressed',String(zoom))
    frame.scrollTo(0,0)
  }
  scale.onclick=image.onclick=()=>resize(!frame.classList.contains('magnified'))
  function display(delta){
    i=(i+delta+gallery.length)%gallery.length
    const [,src,w,,title,alt]=gallery[i]
    image.src=src
    image.alt=alt[+tr]
    image.style.setProperty('--zoom-width',Math.round(w*1.75)+'px')
    dialog.querySelector('header span').textContent=title[+tr]
    dialog.querySelector('footer span').textContent=(i+1)+' / '+gallery.length
    resize(false)
  }
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  dialog.querySelector('[data-back]').onclick=()=>display(-1)
  dialog.querySelector('[data-next]').onclick=()=>display(1)
  dialog.onkeydown=e=>{
    if(e.target===frame)return
    if(e.key==='ArrowLeft')display(-1)
    if(e.key==='ArrowRight')display(1)
  }
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.onclose=()=>dialog.remove()
  document.body.append(dialog)
  display(0)
  dialog.showModal()
}
function prose(n,block){
  if(n.id==='artex' && block==='@cveShare')return artexArticle.share(tr)
  if(n.id==='artex' && block==='@socClock')return artexArticle.clock(tr)
  if(n.id==='k-means' && typeof block==='string' && block.startsWith('@'))return kmSearches.block(block.slice(1),tr)
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  if(Array.isArray(block))return `<ul>${block.map(line=>`<li>${escape(line)}</li>`).join('')}</ul>`
  if(n.id==='arp-mitm' && block.startsWith('@arp'))return arpFigure(arpFigures.findIndex(item=>item[0]===block))
  if(block.startsWith('>'))return `<blockquote><p>${escape(block.slice(1))}</p></blockquote>`
  const content=escape(block).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
  return `<p>${n.id==='artex'?artexArticle.cite(content):content}</p>`
}
function detail(n){
  const [title,lead,...parts]=data(n)
  const arp=n.id==='arp-mitm'
  const intro=arp&&tr?lead.replace('MITM gibi görünen ancak aslında yapay olarak oluşturulmuş ARP davranışlarının','<strong>$&</strong>'):lead
  return `<div class="layout"><article class="reader${arp?' arp-reader':''}">${crumb(`<a href="#/topic/${n.topic}">${label(n.topic)}</a>`)}<h1>${title}</h1>
    ${n.subtitle?.[+tr]?`<p class="subtitle">${n.subtitle[+tr]}</p>`:''}
    <p class="lead">${intro}</p>
    ${tags(n.tags)}
    ${arp?`<div class="edition-note">${t('This edition omits the hands-on attack instructions. Black bars cover command lines in the lab screenshots.','Bu sürümde saldırının uygulama adımları çıkarıldı. Ekran görüntülerindeki siyah şeritler komut satırlarını kapatıyor.')}</div>`:''}
    ${n.id==='k-means'?`<figure class="km-photo"><img src="./kmeans-soc.png" width="1920" height="818" alt="${t('An analyst looking at two clusters and a distant point on a monitor','Ekranda iki kümeyi ve uzakta kalan tek noktayı inceleyen bir analist')}"></figure>`:''}
    <details class="km-toc"><summary>${t('Jump to a section','Bölüme git')}</summary>${parts.map(([h],i)=>`<button type="button" data-jump="part${i}">${h}</button>`).join('')}</details>
    ${parts.map(([h,...blocks],i)=>`<section id="part${i}"><h2>${h}</h2>${blocks.map(b=>prose(n,b)).join('')}</section>`).join('')}
    <div class="end"><a href="#/articles">${t('All articles','Tüm yazılar')}</a></div>
    </article><aside class="rail toc"><h2>${t('On this page','Bu yazıda')}</h2>${parts.map(([h],i)=>`<button data-jump="part${i}">${h}</button>`).join('')}</aside></div>`
}
const projects=[
  {
    name:'Phishing Triage Automation',slug:'phishing-triage-automation',version:'v0.2.0',
    image:'./phishing-triage-automation.png',category:['Email security','E-posta güvenliği'],
    lead:['Shows why a suspicious email received its risk score.','Şüpheli bir e-postanın neden riskli görüldüğünü her bulgunun puanıyla birlikte gösterir.'],
    body:['Checks sender identity, links and attachments in .eml and .msg files. An optional AI summary explains the results without changing the score.','.eml ve .msg dosyalarında göndereni, bağlantıları ve ekleri inceler. İsteğe bağlı AI özeti bulguları açıklar, risk puanını değiştirmez.'],
    stack:['Python','DKIM','Threat Intel','Pydantic'],
    facts:[['95/100','Synthetic case score','Örnek vaka puanı'],['34','Automated tests','Otomatik test'],['2','Email formats','E-posta formatı']],
    alt:['Synthetic phishing report with eight findings and a 95/100 risk score.','Sekiz bulgu ve 95/100 risk puanıyla örnek phishing raporu.']
  },
  {
    name:'Ghidra AI Static Triage',slug:'ghidra-ai-static-triage',version:'v0.1.0',
    image:'./ghidra-ai-static-triage.png',category:['Static analysis','Statik analiz'],
    lead:['Prioritizes functions for review without running the Windows executable.','Windows dosyasını çalıştırmadan incelemeye değer fonksiyonları öne çıkarır.'],
    body:['Scores PE metadata, imports and YARA matches first. Ghidra then adds decompiled code for selected functions. Optional AI commentary accompanies the evidence.','PE başlıkları, importlar ve YARA eşleşmelerinden risk puanı üretir. Ghidra seçilen fonksiyonların kodunu rapora ekler. AI yorumu isteğe bağlıdır.'],
    stack:['Python','Java','Ghidra','PE32 / PE32+','YARA'],
    facts:[['959','Functions analyzed','İncelenen fonksiyon'],['4','Functions exported','Seçilen fonksiyon'],['31 + 1','Tests passed + optional live test','Geçen test + isteğe bağlı canlı test']],
    alt:['Static analysis of harmless_demo.exe showing a 32/100 score and four findings.','Zararsız demo dosyasının dört bulgu ve 32/100 puan içeren statik analiz raporu.']
  }
]
const reportGallery=projects.map(p=>['report',p.image,1440,1100,[p.name,p.name],p.alt])
function projectRows(){
  return `<div class="project-list"><h1 class="visually-hidden">${titles().projects}</h1>${projects.map((p,i)=>{
    const repo=github+'/'+p.slug
    const cta=t('Open GitHub repository','GitHub reposunu aç')
    return `<article class="project-row">
      <div class="project-copy">
        <div class="project-meta">0${i+1} / ${p.category[+tr]} · ${p.version}</div>
        <h2><a href="${repo}" target="_blank" rel="noopener noreferrer">${p.name}</a></h2>
        <p class="project-lead">${p.lead[+tr]}</p>
        <p class="project-body">${p.body[+tr]}</p>
        <div class="project-stack">${p.stack.map(v=>`<span>${v}</span>`).join('')}</div>
        <a class="project-repo" href="${repo}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} · ${cta}">${cta} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="project-media">
        <button class="project-shot" type="button" data-report="${i}" aria-label="${t('Enlarge report','Raporu büyüt')} · ${p.name}" aria-haspopup="dialog">
          <img src="${p.image}" alt="${p.alt[+tr]}" width="1440" height="1100"><span><svg width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5" fill="none" aria-hidden="true"><path d="M3 8V3H8M12 3h5v5M17 12v5h-5M8 17H3v-5"/></svg>${t('Enlarge report','Raporu büyüt')}</span>
        </button>
        <dl>${p.facts.map(f=>`<div><dt>${f[+tr+1]}</dt><dd>${f[0]}</dd></div>`).join('')}</dl>
      </div>
    </article>`
  }).join('')}</div>`
}
function about(){
  const skills=[
    ['incident','SOC & Incident Response',
      t('Alert triage and impact assessment for cloud and Kubernetes incidents.',
        'Alarm önceliklendirme, bulut ve Kubernetes olaylarında etki analizi.')],
    ['detect','Detection Engineering',
      t('SIEM log validation, Splunk SPL rule tuning and detection testing against MITRE ATT&CK.',
        'SIEM’de log doğrulama, Splunk SPL ile kural geliştirme ve MITRE ATT&CK tabanlı testler.')],
    ['hunt','Threat Hunting',
      t('Correlating NDR and EDR/XDR events and detecting anomalies with <a href="#/notes/k-means">K-Means in Splunk MLTK</a>.',
        'NDR ve EDR/XDR verilerinin korelasyonu, <a href="#/notes/k-means">Splunk MLTK ve K-Means</a> ile anomali tespiti.')],
    ['network','Network & Identity Security',
      t('IDS/IPS and WAF alert analysis, firewall policy review and privileged account monitoring in IAM.',
        'IDS/IPS ve WAF alarm analizi, firewall kural incelemesi ve IAM’de hesap takibi.')],
    ['intel','Threat Intelligence',
      t('OSINT research on threat groups and CVEs, CTI tool development and detection workshops.',
        'OSINT ile tehdit grubu ve CVE araştırması, CTI araçları geliştirme ve atölyeler.')],
    ['flow','AI & Security Automation',
      t('Alert enrichment with Python and SOAR, and AI-generated case summaries in <a href="#/notes/artex">agentic SOC</a> workflows.',
        'Python ve SOAR ile alarm zenginleştirme, <a href="#/notes/artex">Agentic SOC</a> ile vaka özetleme.')],
    ['binary','Phishing & Malware Analysis',
      t(`<a href="${github}/phishing-triage-automation" target="_blank" rel="noopener noreferrer">Phishing triage</a> and <a href="${github}/ghidra-ai-static-triage" target="_blank" rel="noopener noreferrer">static PE analysis</a> with Ghidra and YARA.`,
        `<a href="${github}/phishing-triage-automation" target="_blank" rel="noopener noreferrer">Şüpheli e-postaların incelenmesi</a>, Ghidra ve YARA ile <a href="${github}/ghidra-ai-static-triage" target="_blank" rel="noopener noreferrer">PE dosyalarının statik analizi</a>.`)]
  ]
  const certifications=[
    ['CySA+','CompTIA','Cybersecurity Analyst',2025],
    ['eCTHPv3','INE','Certified Threat Hunting Professional',2025],
    ['BTL1','Security Blue Team','Blue Team Level 1',2024]
  ]
  const experience=[
    [t('Jan 2024 – Dec 2026','Oca 2024 – Ara 2026'),'Security Engineer','Trendyol Group',
      t('I investigated SOC alerts and worked with security teams to improve log quality, test detection rules and automate alert enrichment.',
        'SOC’ta güvenlik olaylarını inceledim. Farklı güvenlik ekipleriyle log kalitesini iyileştirdim, tespit kurallarını test ettim ve alarm zenginleştirme adımlarını otomatikleştirdim.')],
    [t('Sep 2022 – Dec 2023','Eyl 2022 – Ara 2023'),'IT Help Desk Analyst','TÜV Rheinland Asia',
      t('I resolved network and account access issues and supported workstations and business applications.',
        'Ağ bağlantısı ve hesap erişimi sorunlarını çözdüm. Kullanıcı bilgisayarları ve kurumsal uygulamalar için teknik destek verdim.')]
  ]
  const education=[
    [t('Undergraduate studies','Lisans eğitimi'),t('Management Information Systems','Yönetim Bilişim Sistemleri'),t('Anadolu University','Anadolu Üniversitesi')],
    [t('Associate degree','Ön lisans'),t('Computer Programming','Bilgisayar Programcılığı'),t('Maltepe University','Maltepe Üniversitesi')]
  ]
  const history=items=>`<ol class="career">${items.map(([time,name,org,summary])=>`<li><span>${time}</span><h3>${name}</h3><p class="org">${org}</p>${summary?`<p>${summary}</p>`:''}</li>`).join('')}</ol>`
  return `<article class="portfolio">
    <div class="intro">
      <section class="bio" aria-labelledby="bio-title">
        <h1 id="bio-title">${t('About me','Hakkımda')}</h1>
        <p class="hello" lang="en"><strong>${headline.split(' | ').map(role=>`<span>${role}</span>`).join(' <i>|</i> ')}</strong></p>
        <p>${t('I have three years of experience in security operations and detection engineering. I write Splunk rules and hunt for threats across network, endpoint and cloud logs. I use Python and SOAR to enrich alerts and AI agents to summarize incidents.',
          'SOC ve Detection Engineering alanlarında üç yıllık deneyimim var. Splunk’ta korelasyon kuralları geliştiriyor, ağ, uç nokta ve bulut verileriyle tehdit avcılığı yapıyorum. Python ve SOAR ile alarmları zenginleştiriyor, yapay zekâ ajanlarıyla vaka özetleri hazırlıyorum.')}</p>
        <div class="bio-links"><a href="#/projects">${icon('projects')}${t('View projects','Projelerim')}</a><a href="#/articles">${icon('articles')}${t('Read articles','Yazılarım')}</a></div>
      </section>
      <section class="certs">
        <h2>${t('Certifications','Sertifikalarım')}</h2>
        <ul>${certifications.map(([code,issuer,name,date])=>`<li>${icon('award')}<div><h3>${code}</h3><p lang="en">${name}</p><small>${issuer} <time>${date}</time></small></div></li>`).join('')}</ul>
      </section>
    </div>
    <section class="skills">
      <h2>${t('Technical skills','Yetkinliklerim')}</h2>
      <dl class="skill-list">${skills.map(([symbol,title,description])=>`<div><dt lang="en">${icon(symbol)}${title.replaceAll('&','&amp;')}</dt><dd>${description}</dd></div>`).join('')}</dl>
    </section>
    <div class="background">
      <section><h2>${t('Experience','Deneyim')}</h2>${history(experience)}</section>
      <section><h2>${t('Education','Eğitim')}</h2>${history(education)}</section>
    </div>
    <section class="reach" id="contact" tabindex="-1">
      <h2>${titles().contact}</h2>
      <div><a href="mailto:umut.maltepe.edu@gmail.com">${icon('contact')}umut.maltepe.edu@gmail.com</a><a href="${profile}" target="_blank" rel="noopener noreferrer">${icon('linked')}LinkedIn</a><a href="${github}" target="_blank" rel="noopener noreferrer">${icon('github')}GitHub</a></div>
    </section>
  </article>`
}
function show(){
  const [page,key]=route(), word=query.trim(), match=notes.find(n=>n.id===key)
  const main=$('#main')
  const current=word?'articles':section()
  const home=current==='home'||current==='contact'
  $('.wrap').classList.toggle('on-home',home)
  $('.brand').textContent=home?titles().home:current==='projects'?titles().projects:t('Security notes','Güvenlik notları')
  let body='', title=titles().articles
  if(word){
    title=t('Search results','Arama sonuçları')
    const clean=s=>s.replaceAll('İ','i').replaceAll('ı','i').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    const hits=notes.filter(n=>clean([label(n.topic),n.subtitle?.[+tr]||'',...n.tags,...data(n).flat(Infinity)].join(' ')).includes(clean(word)))
    body=`<div class="results"><h1 aria-live="polite">${title} (${hits.length})</h1><button data-clear>${t('Clear','Temizle')}</button></div>${hits.length?`<div class="feed">${hits.map(card).join('')}</div>`:`<p>${t('No articles found. Try another topic.','Yazı bulunamadı. Başka bir konu dene.')}</p>`}`
  }else if(page==='notes'&&match){
    title=data(match)[0];body=detail(match)
  }else if(page==='projects'){
    title=titles().projects;body=projectRows()
  }else if(home){
    title=current==='contact'?titles().contact:t('About me','Hakkımda');body=about()
  }else{
    const topic=page==='topic'&&Object.hasOwn(topics,key),tag=page==='tag'&&tagset.includes(key)
    const list=topic?notes.filter(n=>n.topic===key):tag?notes.filter(n=>n.tags.includes(key)):notes
    if(topic||tag)title=topic?label(key):key
    body=`<div class="layout"><section class="feed">${topic||tag?crumb(title):`<h1 class="visually-hidden">${titles().articles}</h1>`}${list.map(card).join('')}</section>${rail()}</div>`
  }
  document.title=title+' · Umut Sarıtaş'
  main.innerHTML=body
  if(!word && page==='notes' && key==='k-means')kmSearches.mount(main,tr)
  if(!word && page==='notes' && key==='artex')artexArticle.mount(main,tr)
  for(const btn of main.querySelectorAll('[data-figure]'))btn.onclick=()=>viewFigure(Number(btn.dataset.figure))
  for(const btn of main.querySelectorAll('[data-report]'))btn.onclick=()=>viewFigure(Number(btn.dataset.report),reportGallery)
  for(const b of document.querySelectorAll('[data-jump]'))b.onclick=()=>document.getElementById(b.dataset.jump).scrollIntoView()
  if($('[data-clear]'))$('[data-clear]').onclick=()=>{query='';$('#search').value='';show();$('#search').focus()}
}
function render(){
  document.querySelector('dialog.arp-zoom[open]')?.close()
  query='';shell();show()
  if(section()==='contact'){
    $('#contact').scrollIntoView()
    $('#contact').focus({preventScroll:true})
  }else window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]'))return
  if(e.key==='/' && !e.ctrlKey&&!e.metaKey&&e.target!==$('#search')){e.preventDefault();$('#search').focus()}
  if(e.key==='Escape'&&document.activeElement===$('#search')){query='';$('#search').value='';$('#search').blur();show()}
})
document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(a?.classList.contains('skip')){e.preventDefault();$('#main').focus()}
  if(a?.hash?.startsWith('#/')&&a.hash===location.hash){e.preventDefault();render()}
})
render()
})();
