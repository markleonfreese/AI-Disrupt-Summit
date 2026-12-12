export function perth(date=new Date()){const a=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Perth',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(x=>[x.type,x.value]));return {date:a.year+'-'+a.month+'-'+a.day,time:a.hour+':'+a.minute}}
export function relation(s,n=perth()){if(s.date<n.date)return 'past';if(s.date>n.date||s.start>n.time)return 'future';if(!s.end)return 'untimed';return n.time<s.end?'live':'past'}
export function overlap(a,b){if(a.date!==b.date)return false;if(!a.end||!b.end){if(a.end&&a.end<=b.start||b.end&&b.end<=a.start)return false;return null}return a.start<b.end&&b.start<a.end}
export function clashes(items){return items.flatMap((a,i)=>items.slice(i+1).filter(b=>overlap(a,b)===true).map(b=>[a,b]))}

export function inspectClashes(items,enabled=true){
 const confirmed=[],possible=[];
 if(!enabled)return {confirmed,possible};
 const unique=[...new Map(items.map(s=>[s.id,s])).values()];
 for(let i=0;i<unique.length;i++)for(let j=i+1;j<unique.length;j++){
  const a=unique[i],b=unique[j],result=overlap(a,b);
  if(result===true)confirmed.push([a,b]);else if(result===null)possible.push([a,b]);
 }
 return {confirmed,possible};
}

export function conflictsFor(session,selected,enabled=true){
 if(!enabled)return {confirmed:[],possible:[]};
 const {confirmed,possible}=inspectClashes([session,...selected.filter(s=>s.id!==session.id)]);
 const others=pairs=>pairs.filter(([a])=>a.id===session.id).map(([,b])=>b);
 return {confirmed:others(confirmed),possible:others(possible)};
}

export function topPicks(sessions,recs,now,limit=3){
 const remaining=sessions.filter(s=>relation(s,now)!=='past');
 const archive=remaining.length===0;
 const ranked=(archive?sessions:remaining).filter(s=>Number.isInteger(recs[s.id]?.score)&&recs[s.id].score>=4&&recs[s.id].score<=5).sort((a,b)=>recs[b.id].score-recs[a.id].score||(a.date+'T'+a.start).localeCompare(b.date+'T'+b.start));
 return {items:ranked.slice(0,limit),total:ranked.length,archive};
}
