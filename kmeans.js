const kmSearches=(()=>{
  function hourlySearches(){
    const vpn='index=vpn_logs status="success"'
    const logs='index=_internal sourcetype=splunkd'
    const code='index=code_audit'
    const night=`| eval hour=tonumber(strftime(_time,"%H"))
| eval night=if(hour>=22 OR hour<6,1,0)`
    const vpnHour=`| bin _time span=1h
| eval missing=if(isnull(bytes_in) OR isnull(bytes_out) OR isnull(src_ip),1,0)
| stats sum(bytes_in) AS bytes_in sum(bytes_out) AS bytes_out
    dc(src_ip) AS ips count AS logins max(missing) AS missing
    BY _time user
| where missing=0 AND bytes_in>=0 AND bytes_out>=0 AND ips>0
${night}`
    const codeHour=`| bin _time span=1h
| eval missing=if(isnull(api_calls) OR isnull(pipelines)
    OR isnull(repo) OR isnull(src_ip),1,0)
| stats sum(api_calls) AS calls sum(pipelines) AS runs
    dc(repo) AS repos dc(src_ip) AS ips max(missing) AS missing
    BY _time actor
| where missing=0 AND calls>=0 AND runs>=0 AND repos>0 AND ips>0
${night}`
    const counts='| stats count AS events dc(host) AS hosts avg(lag) AS delay'
    const logTrain=`| eval lag=_indextime-_time
| bin _time span=1h
${counts} BY _time sourcetype
| where hosts>0 AND delay>=0`
    const logHour=`| eval lag=_indextime-_time
${counts}
| eval _time=relative_time(now(),"-1h@h"), sourcetype="splunkd"
| eval hosts=coalesce(hosts,0), delay=if(events=0,0,delay)`

    // Reuse labels and the exact same standardized features in both searches.
    function pair(name,base,train,hour,fields,entity,sigma){
      const scaled=fields.map(f=>'SS_'+f)
      const centers=fields.map(f=>'center_'+f)
      const distance='| eval distance=sqrt(\n    '+scaled.map((f,i)=>'pow('+f+'-'+centers[i]+',2)').join(' +\n    ')+')'
      const averages=scaled.map((f,i)=>'avg('+f+') AS '+centers[i]).join('\n    ')
      const saveCenters=centers.map(f=>'first('+f+') AS '+f).join('\n    ')
      const fit=`${base} earliest=-30d@d latest=@d
${train}
| fit StandardScaler ${fields.join(' ')} into ${name}_scale
| fit KMeans ${scaled.join(' ')}
    k=3 random_state=42 into ${name}_model
| eventstats ${averages} BY cluster
${distance}
| stats count(distance) AS samples
    avg(distance) AS avg_distance stdev(distance) AS std_distance
    ${saveCenters} BY cluster
| outputlookup append=false override_if_empty=false ${name}_stats`
      const checks=[]
      if(name==='log')checks.push('events=0, "no logs"','hosts=0 OR isnull(delay) OR delay<0, "check data"')
      checks.push('isnull(distance) OR isnull(samples), "no score"')
      if(name==='vpn')checks.push('night=0, "daytime"','samples<5, "rare"')
      if(name==='cicd')checks.push('samples<10, "rare"')
      checks.push('isnull(threshold) OR std_distance<=0, "no score"','distance>threshold, "review"','true(), "normal"')
      const mask=name==='log'?`| foreach cluster samples distance threshold delay
    [ eval <<FIELD>>=if(events=0,null(),<<FIELD>>) ]
`:''
      const apply=`${base} earliest=-1h@h latest=@h
${hour}
| apply ${name}_scale
| apply ${name}_model
| lookup ${name}_stats cluster
    OUTPUT samples avg_distance std_distance ${centers.join(' ')}
${distance}
| eval threshold=avg_distance+${sigma}*std_distance
| eval result=case(
    ${checks.join(',\n    ')})
${mask}| table _time ${entity} ${fields.join(' ')}
    cluster samples distance threshold result`
      return {[name+'Fit']:fit,[name+'Apply']:apply}
    }
    return {
      ...pair('vpn',vpn,vpnHour,vpnHour,['bytes_in','bytes_out','ips','logins','night'],'user',3),
      ...pair('log',logs,logTrain,logHour,['events','hosts','delay'],'sourcetype',2.5),
      ...pair('cicd',code,codeHour,codeHour,['calls','runs','repos','ips','night'],'actor',2.5)
    }
  }
  const queries=hourlySearches()
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const labels={
    vpnFit:['VPN · fit on 30 days','VPN · 30 günlük eğitim (fit)'],
    vpnApply:['VPN · score the last full hour','VPN · son tam saati değerlendir (apply)'],
    logFit:['Log flow · fit on 30 days','Log akışı · 30 günlük eğitim (fit)'],
    logApply:['Log flow · score the last full hour','Log akışı · son tam saati değerlendir (apply)'],
    cicdFit:['CI/CD · fit on 30 days','CI/CD · 30 günlük eğitim (fit)'],
    cicdApply:['CI/CD · score the last full hour','CI/CD · son tam saati değerlendir (apply)'],
  }
  function block(id,tr){
    return `<details class="km-code"><summary>${labels[id][+tr]}</summary>
      <div class="km-bar"><span>SPL</span><button type="button" data-copy="${id}">${tr?'Kopyala':'Copy'}</button></div>
      <pre tabindex="0"><code>${esc(queries[id])}</code></pre></details>`
  }
  function mount(el,tr){
    for(const btn of el.querySelectorAll('[data-copy]'))btn.onclick=async()=>{
      const source=btn.closest('details').querySelector('code')
      try{
        await navigator.clipboard.writeText(source.textContent)
        btn.textContent=tr?'Kopyalandı':'Copied'
      }catch{
        const sel=window.getSelection(),r=document.createRange()
        r.selectNodeContents(source);sel.removeAllRanges();sel.addRange(r)
        btn.textContent=tr?'Seçildi · Ctrl+C':'Selected · Ctrl+C'
      }
      setTimeout(()=>{btn.textContent=tr?'Kopyala':'Copy'},2300)
    }
  }
  return {block,mount}
})()
