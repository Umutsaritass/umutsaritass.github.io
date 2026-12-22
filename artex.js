const artexArticle=(()=>{
  const refs={
    "crowd": "https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/",
    "cert": "https://cert.europa.eu/blog/close-the-doors-before-the-break",
    "google": "https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks",
    "wiz": "https://www.wiz.io/blog/black-october-for-ai-developer-platforms",
    "nov": "https://itldc.com/en/blog/nginx-http2-rce-check-every-hidden-copy",
    "medium": "https://medium.com/governed-at-the-source/2026-in-review-more-vulnerabilities-faster-exploits-and-a-new-operating-model-for-security-26bba7660599",
    "nvd": "https://nvd.nist.gov/developers/vulnerabilities",
    "firefox": "https://www.firefox.com/en-US/blog/ai-security-zero-day-vulnerabilities/",
    "kite": "https://blackkite.com/reports/100k-cve-report-2026",
    "ms": "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/",
    "git": "https://github.com/rod-trent/SIEMTriage",
    "trial": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/randomized-controlled-trial-for-phishing-triage-agent-accessible.pdf",
    "five": "https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/",
    "dark": "https://www.darktrace.com/blog/offensive-agents-artex-and-darktrace-response"
}
  function cite(str){
    return str.replace(/\[\[([a-z]+)\|([^\]]+)\]\]/g,(_,id,label)=>{
      if(!Object.hasOwn(refs,id))throw new Error('Unknown source '+id)
      return '<a class="study" href="'+refs[id]+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
    })
  }
  // Published records only, retrieved 2026-12-21 at 18:55–18:57 UTC.
  const nvd=[431616,15151,20687,36946,49956]
  function share(tr){
    const t=(en,tu)=>tr?tu:en
    const [all,...counts]=nvd,now=counts.reduce((a,b)=>a+b,0),ratio=100*now/all
    const fmt=n=>n.toLocaleString(tr?'tr-TR':'en-US')
    const period=t(['Jan – Mar','Apr – Jun','Jul – Sep','Oct – 21 Dec'],['Ocak – Mart','Nisan – Haziran','Temmuz – Eylül','Ekim – 21 Aralık'])
    const percent=(ratio/100).toLocaleString(tr?'tr-TR':'en-US',{style:'percent',maximumFractionDigits:1})
    return `<figure class="art-plot cve-plot">
      <figcaption>${t('Published CVE records in the NVD','NVD’de yayımlanan CVE kayıtları')}<small>${t('As of 21 December 2026','21 Aralık 2026 itibarıyla')}</small></figcaption>
      <div class="cve-key"><span>2026 <b>${fmt(now)}</b></span><strong>${percent}</strong></div>
      <div class="art-track" aria-hidden="true"><i style="width:${ratio}%"></i></div>
      <div class="cve-labels"><span>${t('Before 2026','2026 öncesi')} <b>${fmt(all-now)}</b></span><span>${t('All years','Tüm yıllar')} <b>${fmt(all)}</b></span></div>
      <details><summary>${t('How the records were counted','Hesaplama yöntemi')}</summary>
      <p>${t('Counts use NVD publication dates in UTC and exclude rejected records. The four periods and all-time total use the same filter. Figures can change as records are updated.','NVD yayın tarihleri UTC’ye göre gruplandı. Tüm yıllar ve aşağıdaki dört dönem için aynı filtre kullanıldı. Reddedilen kayıtlar toplama dahil edilmedi. Kayıtlar güncellendikçe sayılar değişebilir.')}</p>
      <dl>${counts.map((value,i)=>`<div><dt>${period[i]}</dt><dd>${fmt(value)}</dd></div>`).join('')}</dl></details>
    </figure>`
  }
  function timeline(agent,fast,frequent){
    const indexed=120+(fast?20:260),interval=frequent?60:300
    const alert=Math.ceil(indexed/interval)*interval
    return [0,120,indexed,alert,alert+(agent?120:420)]
  }
  function clock(tr){
    const t=(en,tu)=>tr?tu:en
    const options=t(['Agent gathers evidence after the alert','Make the access log entry searchable in 20 seconds','Run the search every minute'],['Alarmdan sonra kayıtları ajan toplasın','Erişim kaydı 20 saniyede aranabilir hâle gelsin','Arama her dakika çalışsın'])
    return `<figure class="art-plot clock-plot">
      <figcaption>${t('When would you see it?','Alarm kaçta düşer?')}<small>${t('Simulated shift','Kurgusal vardiya')}</small></figcaption>
      <div class="timing-options">${options.map((label,i)=>`<label><input type="checkbox" name="clock${i}"><span>${label}</span></label>`).join('')}</div>
      <div data-times aria-live="polite" aria-atomic="true">${results(tr,timeline(false,false,false))}</div>
      <div class="clock-footer"><small>${t('This example assumes a 7 min review or 2 min with help. Search runtime is excluded.','Örnek süreler ilk karar için 7 dk, ajan desteğiyle 2 dk. Aramanın çalışma süresi hesaba dahil edilmedi.')}</small><button type="button" data-rewind>${t('Reset','Sıfırla')}</button></div>
    </figure>`
  }
  const results=(tr,at)=>{
    const t=(en,tu)=>tr?tu:en
    const pad=n=>String(n).padStart(2,'0')
    const stamp=n=>'02:'+pad(Math.floor(n/60))+':'+pad(n%60)
    const labels=t(['First WAF event','Resource access','Access log searchable','Alert fires','First decision'],['İlk WAF kaydı','Kaynağa erişim','Erişim kaydı aranabilir','Alarm','İlk karar'])
    const [,,,alarm,decision]=at
    return `<ol class="event-track">${at.map((s,i)=>`<li class="tick${i}" style="--pos:${100*s/1020}%"><span>${labels[i]}</span><i aria-hidden="true"></i><time>${stamp(s)}</time></li>`).join('')}</ol>
      <div class="clock-summary"><span>${t('Detection','Tespit')} <b>${alarm/60} ${t('min','dk')}</b></span><span>${t('Review','İnceleme')} <b>${(decision-alarm)/60} ${t('min','dk')}</b></span><span>${t('Total','Toplam')} <b>${decision/60} ${t('min','dk')}</b></span></div>`
  }
  function mount(main,tr){
    const figure=main.querySelector('.clock-plot')
    if(!figure)return
    const controls=[...figure.querySelectorAll('input')]
    const render=()=>{figure.querySelector('[data-times]').innerHTML=results(tr,timeline(...controls.map(e=>e.checked)))}
    for(const input of controls)input.onchange=render
    figure.querySelector('[data-rewind]').onclick=()=>{for(const input of controls)input.checked=false; render()}
    render()
  }
  return {share,clock,mount,cite,timeline}
})()
