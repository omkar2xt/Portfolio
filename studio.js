'use strict';
// Profile and case studies
const views={
  software:{
    role:'Full-stack developer.', lead:'I build Python APIs and React apps, from a retail floor plan simulator to a live security dashboard.',
    demo:'store',button:'Try the demos',theme:'light',order:['store','cyber','yodhra']
  },
  security:{
    role:'Cybersecurity developer.', lead:'I build tools to spot phishing, investigate incidents and recover files after ransomware attacks.',
    demo:'cyber',button:'Try security lab',theme:'dark',order:['cyber','yodhra','store']
  }
};
const flow={
  cyber:['File monitor','FastAPI','WebSockets','React alerts'],
  store:['Video input','YOLO11','ByteTrack','Zone analytics'],
  yodhra:['Message / QR','Extract domain','Risk checks','Staff reports']
};
function prepareCase(p) {
  $('#pipeline').replaceChildren();
  $('#case-demo').hidden = !p.demo;
  if(p.demo) {
    $('#case-demo').replaceChildren(icon('play'),'Try demo');
    $('#case-demo').onclick=()=>{$('#details').close();goDemo(p.demo)};
    const steps=make('ol','diagram');
    steps.setAttribute('aria-label','How the project works');
    flow[p.demo].forEach(title=>steps.append(make('li','',title)));
    $('#pipeline').append(steps);
  }
  countEvent('projects');
}
function goDemo(id) {
  showDemo(id);
  jump('lab');
}
function jump(id){
  if(location.hash==='#'+id)document.getElementById(id).scrollIntoView();
  else location.hash=id;
}
const resumeRows=$$('#resume article');
function switchMode(key,animate=true) {
  if(!Object.hasOwn(views,key)) key='software';
  const v=views[key];
  root.dataset.mode=key;
  root.dataset.theme=v.theme;
  try{
    localStorage.setItem('og-mode',key);
    root.dataset.theme=readChoice('og-theme-'+key,['light','dark'],v.theme);
  }catch{}
  updateTheme();
  $$('.modes button').forEach(button=>button.setAttribute('aria-pressed',String(key===button.dataset.modePick)));
  $('.intro-body').replaceChildren(make('strong','',v.role),' '+v.lead);
  $('#try span').textContent=v.button;
  $('#resume-title').after(resumeRows[Number(key==='security')]);
  resumeRows.forEach((row,i)=>row.classList.toggle('suggested',i===Number(key==='security')));
  for (const key of v.order) {
    const data=PORTFOLIO.find(p=>p.demo===key);
    $('#features').append($('[data-project="'+data.repo+'"]'));
    $('.lab-tabs').append($('[data-demo="'+key+'"]'));
  }
  const tech=key==='software'?['Python','React','TypeScript','FastAPI','PostgreSQL','Docker','Linux','Git','Redis','Flask']:['Linux','Python','Docker','FastAPI','Git','PostgreSQL','Redis','Flask','React','TypeScript'];
  $$('.scroll-track ul').forEach(ul=>[...ul.children].sort((a,b)=>tech.indexOf(a.textContent)-tech.indexOf(b.textContent)).forEach(node=>ul.append(node)));
  showDemo(v.demo);
  if(animate&&!reduceMotion.matches&&!root.classList.contains('paused')){
    $('.disk').animate([{scale:'.89',opacity:'.6'},{scale:'1',opacity:'1'}],{duration:520,easing:'cubic-bezier(.22,.7,.32,1)'});
    $('.intro-body').animate([{opacity:.1,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:300});
  }
}
$$('.modes button').forEach(b=>b.onclick=()=>switchMode(b.dataset.modePick));
switchMode(root.dataset.mode,false);
// A shared link selects the example without overwriting the visitor’s preferred career view.
const sharedDemo=new URLSearchParams(location.search).get('demo');
if(sharedDemo)showDemo(sharedDemo);
let shareTimer;
$('#share-demo').onclick=async()=>{
  const url=new URL('https://omkar2xt.github.io/Portfolio/');
  url.searchParams.set('demo',lab.active);
  url.hash='lab';
  const note=$('#share-note');
  clearTimeout(shareTimer);
  note.hidden=false;
  try{
    await navigator.clipboard.writeText(url.href);
    note.textContent='Demo link copied.';
    shareTimer=setTimeout(()=>{note.hidden=true},3000);
  }catch{
    const field=make('input');
    field.readOnly=true;field.value=url.href;field.setAttribute('aria-label','Copy the demo URL');
    note.replaceChildren(field);field.select();
  }
};

// A rolling public inventory. The locally verified copy keeps the site useful offline.
const snapshot=[["Portfolio","HTML",0,false,"2026-12-28T18:51:24Z"],["EnCode-2027","JavaScript",0,false,"2026-12-27T07:51:33Z"],["dfir-workbench","Python",0,false,"2026-12-25T06:20:14Z"],["Hackfusion2.0-APP","TypeScript",0,false,"2026-11-01T12:52:02Z"],["HackFusion2.O-CyberSecurity","Python",2,false,"2026-10-31T00:28:28Z"],["linux-privesc-toolkit","Python",0,false,"2026-10-27T14:14:02Z"],["E-CELL-IITBOMBAY","Python",0,false,"2026-10-20T02:32:08Z"],["SIH2K26--SIH26128","JavaScript",0,false,"2026-10-02T14:50:48Z"],["Leetcode","Python",0,false,"2026-08-29T16:42:10Z"],["cybershield-command-center","Python",1,false,"2026-08-22T01:32:57Z"],["FEEDBACK-SYSTEM-COMPESA","TypeScript",1,false,"2026-07-23T06:23:34Z"],["gemini-cli",null,0,true,"2026-05-15T09:15:58Z"],["Scaler-Hackthon","Python",1,false,"2026-04-12T18:49:30Z"],["Calculator","CSS",0,false,"2026-04-08T07:11:10Z"],["smart-municipal-tracker-","JavaScript",1,false,"2026-03-25T05:57:00Z"],["Web-technology-","HTML",1,false,"2026-02-28T16:59:41Z"],["student-info","HTML",0,false,"2026-02-28T14:09:52Z"],["Portfilo","CSS",1,false,"2026-02-24T18:43:31Z"],["Tech_team","JavaScript",0,false,"2025-12-19T09:35:46Z"],["Image-Description","Python",0,false,"2025-11-04T07:15:16Z"],["resume","HTML",0,false,"2025-09-12T05:26:49Z"]].map(([name,language,stargazers_count,fork,pushed_at])=>({name,language,stargazers_count,fork,pushed_at}));
let catalog=snapshot.slice();
let syncing=false,checked=false;
const shortDate = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
function animateCount(span,n) {
  span.textContent=n;
  if(reduceMotion.matches||root.classList.contains('paused'))return;
  const start=performance.now();
  const step=t=>{
    const progress=Math.min(1,Math.max(0,(t-start)/590));
    span.textContent=Math.round(n*(1-Math.pow(1-progress,3)));
    if(progress<1 && span.isConnected)requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function renderStats(data,animate=false) {
  catalog=data;
  const groups=new Map();
  for (const r of data) {
    const k=r.language||'Unclassified';
    groups.set(k,(groups.get(k)||0)+1);
  }
  const sorted=[...groups].sort((a,b)=>b[1]-a[1]);
  const metrics=[['Public repos',data.length],['Original repos',data.filter(p=>!p.fork).length],['Stars received',data.reduce((a,p)=>a+(p.stargazers_count||0),0)],['Primary languages',sorted.filter(([k])=>k!=='Unclassified').length]];
  $('#git-metrics').replaceChildren(...metrics.map(([title,n])=>{
    const box=make('div');
    const digit=make('b','',String(n));
    box.append(digit,make('span','',title));if(animate)animateCount(digit,n);return box;
  }));
  const colors=['#4088db','#ff8b4b','#eabd43','#7c70d5','#26a37c','#94999b'];
  const bar=make('div','bar'),key=make('div','key');
  sorted.forEach(([k,n],i)=>{
    const segment=make('i');
    const bg=colors[i%colors.length];
    segment.style.flex=String(n);segment.style.backgroundColor=bg;
    segment.title=k+' · '+n;bar.append(segment);
    const label=make('span');const swatch=make('i');swatch.style.background=bg;
    label.append(swatch,document.createTextNode(k),make('b','',String(n)));
    key.append(label);
  });
  $('#languages').replaceChildren(bar,key);
  const recent=[...data].filter(r=>Date.parse(r.pushed_at)).sort((a,b)=>Date.parse(b.pushed_at)-Date.parse(a.pushed_at)).slice(0,4);
  $('#pushes').replaceChildren(...recent.map(r=>{
    const link=make('a');link.href=repoURL(r.name);link.target='_blank';link.rel='noopener noreferrer';
    link.append(make('strong','',r.name),make('time','',shortDate.format(new Date(r.pushed_at))));return link;
  }));
}
// The browser is only allowed to make credential-free reads from these public endpoints.
const dataEndpoints=new Set([
  'https://api.github.com/users/omkar2xt/repos',
  'https://api.github.com/repos/omkar2xt/Leetcode/git/trees/main',
  'https://codeforces.com/api/user.info'
]);
const plainText=(value,limit)=>typeof value==='string'
  ? value.replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g,' ').trim().slice(0,limit) : '';
function publicRepo(r){
  if(!r || r.private!==false || (r.visibility && r.visibility!=='public') ||
    r.owner?.id!==215307942 || r.owner.login!=='omkar2xt' || !validRepo(r.name)) return null;
  return {
    name:r.name, fork:r.fork===true, language:plainText(r.language,48),
    description:plainText(r.description,320),
    stargazers_count:Number.isSafeInteger(r.stargazers_count)&&r.stargazers_count>0?r.stargazers_count:0,
    pushed_at:typeof r.pushed_at==='string' && Number.isFinite(Date.parse(r.pushed_at))?r.pushed_at:null,
    topics:Array.isArray(r.topics)?r.topics.slice(0,20).map(x=>plainText(x,50)).filter(Boolean):[]
  };
}
async function publicData(url){
  const dest=new URL(url);
  if(dest.username||dest.password||!dataEndpoints.has(dest.origin+dest.pathname))throw Error('Unsupported data source');
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),7500);
  try{
    const response=await fetch(dest.href,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',mode:'cors',headers:{Accept:'application/json'}});
    if(!response.ok||!/^application\/json\b/i.test(response.headers.get('content-type')||''))throw Error('Unavailable');
    return await response.json();
  }finally{clearTimeout(timer)}
}
async function refreshGitHub(force=false) {
  if(syncing||(checked&&!force))return;
  syncing=checked=true;
  $('#refresh').disabled=true;
  $('#sync-state').textContent='Checking public repositories…';
  try{
    if(!navigator.onLine) throw Error('Offline');
    const all=new Map();
    for(let page=1;page<=20;page++){
      const items=await publicData('https://api.github.com/users/omkar2xt/repos?type=owner&sort=pushed&per_page=100&page='+page);
      if(!Array.isArray(items))throw Error('Invalid response');
      for(const row of items){
        const r=publicRepo(row);
        if(r) all.set(r.name.toLowerCase(),r);
      }
      if(items.length<100)break;
    }
    if(!all.size)throw Error('Empty response');
    const saved=new Set(PORTFOLIO.filter(r=>r.repo).map(r=>r.repo.toLowerCase()));
    const extra=[];
    for(const [id,r] of all){
      if(saved.has(id))continue;
      extra.push({title:r.name,repo:r.name,category:'Open source',label:r.fork?'GitHub fork':'Public repository',summary:(r.fork?'Fork · ':'')+(r.description||'Project source and updates on GitHub.'),tools:[r.language,...(r.topics||[])].filter(Boolean)});
    }
    publicNames=new Set(all.keys());
    if(activeProject)setSource(activeProject);
    projects=PORTFOLIO.concat(extra);
    if(!$('#archive').hidden)renderResults();
    renderStats([...all.values()],true);
    $('#sync-state').textContent='Updated from GitHub · '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  }catch{
    $('#sync-state').textContent=catalog[0]===snapshot[0]?'GitHub unavailable · Saved data from 29 Dec 2026':'Refresh unavailable · Showing last successful update';
  }finally{
    $('#refresh').disabled=false;syncing=false;
  }
}
async function codingStats(){
  if(!navigator.onLine)return;
  const readSolutions=async()=>{
    const t=await publicData('https://api.github.com/repos/omkar2xt/Leetcode/git/trees/main?recursive=1');
    const total=t.tree.filter(e=>e.type==='tree'&&/^\d+-[^/]+$/.test(e.path)).length;
    if(!t.truncated&&total)$('#lc-count').textContent=total+' problem folders on GitHub';
  };
  const readRating=async()=>{
    const data=await publicData('https://codeforces.com/api/user.info?handles=og26');
    const r=data.result?.[0];if(r?.handle?.toLowerCase()!=='og26')return;
    $('#cf-stats').textContent=Number.isFinite(r.rating)?'og26 · Rating '+r.rating+' · '+plainText(r.rank,45):'og26 · Unrated';
  };
  await Promise.allSettled([readSolutions(),readRating()]);
}
renderStats(snapshot);
$('#sync-state').textContent='Saved GitHub data · 29 Dec 2026';
$('#refresh').onclick=()=>{refreshGitHub(true);codingStats()};
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(rows=>{
    if(rows.some(r=>r.isIntersecting)){io.disconnect();refreshGitHub();codingStats()}
  },{rootMargin:'260px'});
  io.observe($('#activity'));
}else{refreshGitHub();codingStats()}

// Local-only engagement counts. No form contents or identifiers are retained.
function counters(){
  const values={};
  try {
    const data=JSON.parse(localStorage.getItem('og-counts'));
    for(const key of ['visits','projects','demos','downloads']){
      if(Number.isSafeInteger(data?.[key])&&data[key]>=0)values[key]=data[key];
    }
  } catch {}
  return values;
}
function countEvent(type) {
  try{const c=counters();c[type]=(Number(c[type])||0)+1;localStorage.setItem('og-counts',JSON.stringify(c))}catch{}
}
countEvent('visits');
$$('a[download]').forEach(a=>a.addEventListener('click',()=>countEvent('downloads')));
$$('[data-demo]').forEach(a=>a.addEventListener('click',()=>countEvent('demos')));


// Command palette and portfolio-only terminal. Commands never invoke a real shell.
const palette=$('#palette');
const cmd=$('#command-query');
const terminal=$('#terminal');
let cursor=0;
const actions=[
  ['Demo lab','Section',()=>jump('lab')],['Projects','Section',()=>jump('work')],
  ['Open terminal','Tool',openTerminal],['Résumé downloads','PDF',()=>$('#resume').showModal()],
  ['Software mode','Profile',()=>{switchMode('software');jump('home')}],
  ['Cybersecurity mode','Profile',()=>{switchMode('security');jump('home')}],
  ['GitHub activity','Dashboard',()=>jump('activity')],
  ['Project archive','Section',()=>{query.value=category.value='';showArchive(true)}],
  ['Credentials','Training',()=>$('#credentials').showModal()],
  ['Experience','Section',()=>jump('experience')],['Hackathons','Section',()=>jump('events')],
  ['About me','Section',()=>jump('about')],['Contact','Email',()=>jump('contact')],
  ['Change theme','Appearance',()=>$('#theme').click()],
  ...PORTFOLIO.filter(p=>p.demo).map(p=>['Try '+p.title,'Demo',()=>goDemo(p.demo)])
];
function highlight(i,scroll=true){
  const list=$$('#matches button');
  if(!list.length){cmd.removeAttribute('aria-activedescendant');return}
  cursor=(i+list.length)%list.length;
  list.forEach((el,n)=>el.setAttribute('aria-selected',String(n===cursor)));
  cmd.setAttribute('aria-activedescendant',list[cursor].id);
  if(scroll)list[cursor].scrollIntoView({block:'nearest',behavior:'instant'});
}
function matchCommands(){
  const entries=actions.concat(projects.map(p=>[p.title,'Project',()=>openProject(p),p.tools.join(' ')+' '+(p.repo||'')]));
  const term=cmd.value.slice(0,120).trim().toLowerCase();
  const matches=entries.filter(([t,k,fn,search])=>(t+' '+k+' '+(search||'')).toLowerCase().includes(term));
  $('#matches').replaceChildren(...matches.map(([t,k,fn],i)=>{
    const row=make('button');row.id='hit-'+i;row.type='button';
    row.setAttribute('role','option');row.tabIndex=-1;
    row.append(make('strong','',t),make('span','meta',k));
    row.onclick=()=>{palette.close();fn()};return row;
  }));
  if(!matches.length)$('#matches').append(make('p','', 'No match. Try a project name or “résumé”.'));
  $('#matches').scrollTop=0;
  highlight(0,false);
}
cmd.setAttribute('role','combobox');cmd.setAttribute('aria-controls','matches');cmd.setAttribute('aria-expanded','true');
$('#matches').setAttribute('role','listbox');$('#matches').setAttribute('aria-label','Search results');
function openQuick(){
  if(palette.open){palette.close();return}
  $('dialog[open]')?.close();
  cmd.value='';matchCommands();palette.showModal();cmd.focus();
}
$('#quick').onclick=openQuick;
if(/Mac|iPhone|iPad/.test(navigator.platform))$('#quick kbd').textContent='⌘ K';
cmd.oninput=matchCommands;
cmd.onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(cursor+(e.key==='ArrowDown'?1:-1))}
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$$('#matches button')[cursor]?.click()}
};
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openQuick()}
});
const log=$('#console-log');
const promptBox=$('#prompt');
let historyIndex=0;
const inputs=[];
function line(t,style=''){log.append(make('p',style,t));while(log.childElementCount>100)log.firstElementChild.remove();log.scrollTop=log.scrollHeight}
function openTerminal(){terminal.showModal();promptBox.focus();log.scrollTop=log.scrollHeight}
$$('[data-terminal]').forEach(b=>b.onclick=openTerminal);
const answers={
  help:()=> 'Available commands\n'+Object.keys(answers).join('  ·  '),
  whoami:()=> 'Omkar Gurav • Computer Science and Engineering, 2028\nBelagavi, India • Full-stack development and cybersecurity',
  projects:()=>projects.map(p=>p.title).join(' / '),
  skills:()=> 'Python · JavaScript · TypeScript · SQL · Java · C\nReact · Flask · FastAPI · PostgreSQL · Docker · Linux',
  awards:()=> 'Hack Fusion 2K26 — first of 82 teams\nASTRANOVA — winner\nHack Fusion 2.0 — third in cybersecurity\nEverseen, E-Cell IIT Bombay — finalist',
  github:()=>catalog.length+' public repositories · github.com/omkar2xt',
  lab:()=>{terminal.close();jump('lab')},
  resume:()=>{terminal.close();$('#resume').showModal()},
  contact:()=> 'omkargurav3654@gmail.com',
  stats:()=>{const c=counters();return 'This browser only · page loads '+(c.visits||0)+' · project views '+(c.projects||0)+' · demo selections '+(c.demos||0)+' · PDF download clicks '+(c.downloads||0)},
  clear:()=>{log.replaceChildren()}
};
function command(value){
  const name=value.slice(0,60).trim().toLowerCase();promptBox.value='';
  if(!name)return;
  inputs.push(name);if(inputs.length>40)inputs.shift();historyIndex=inputs.length;line('$ '+name,'input-line');
  const answer=Object.hasOwn(answers,name)?answers[name]():'Unknown command. Type help for options.';
  if(answer)line(answer);
  if(terminal.open)promptBox.focus();
}
line('Omkar Gurav · portfolio terminal','input-line');line(answers.help());
$('#command-form').onsubmit=e=>{e.preventDefault();command(promptBox.value)};
promptBox.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();historyIndex=Math.max(0,Math.min(inputs.length,historyIndex+(e.key==='ArrowUp'?-1:1)));
  promptBox.value=inputs[historyIndex]||'';
};
for(const name of ['whoami','projects','skills','awards','resume','help']){
  const b=make('button','',name);b.onclick=()=>command(name);$('#suggestions').append(b);
}

// Credential summaries use the public résumés and the supplied activity record.
const awards=[
 ['Oracle Cloud Infrastructure','October 2025','Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.'],
 ['Unified Mentor','September – October 2026','Cybersecurity internship. Built a local Linux auditing toolkit with eight modules and a Flask demonstration API.'],
 ['My Job Grow','2025 · Two months','Web development internship. Built frontend and backend features and delivered working demos.']
];
awards.forEach(([title,when,detail],i)=>{
  const item=document.createElement('details');item.name='credentials';item.open=i===0;
  const head=make('summary','',title);head.append(icon('plus'));
  item.append(head,make('span','meta',when),make('p','',detail));$('#certificate-list').append(item);
});
$$('[data-credentials]').forEach(b=>b.onclick=()=>$('#credentials').showModal());
$('#cert-resume').onclick=()=>{$('#credentials').close();$('#resume').showModal()};

// Use the visitor's own mail app. No messages are relayed through a third party.
const contact=$('#contact-form');
function draft(){
  for(const f of contact.querySelectorAll('input,textarea')){
    f.setCustomValidity(f.value.trim()?'':'Please enter a value.');
    f.oninput=()=>f.setCustomValidity('');
  }
  if(!contact.reportValidity())return;
  const fields=new FormData(contact);
  return {subject:'Portfolio inquiry from '+plainText(fields.get('sender'),80),body:fields.get('message').trim()+'\n\n'+plainText(fields.get('sender'),80)+'\n'+fields.get('reply').trim()};
}
contact.onsubmit=e=>{
  e.preventDefault();const mail=draft();if(!mail)return;
  $('#form-state').textContent='Send the draft from your email app. If it didn’t open, copy the draft instead.';
  location.href='mailto:omkargurav3654@gmail.com'+'?subject='+encodeURIComponent(mail.subject)+'&body='+encodeURIComponent(mail.body);
};
$('#copy-draft').onclick=async()=>{
  const mail=draft();if(!mail)return;
  const content='To: '+$('#email').textContent+'\nSubject: '+mail.subject+'\n\n'+mail.body;
  try{await navigator.clipboard.writeText(content);$('#form-state').textContent='Draft copied. Paste it into your email app.'}
  catch{const field=make('textarea');field.value=content;field.readOnly=true;$('#form-state').replaceChildren(field);field.select()}
};

// A rotating globe projected from 3D latitude/longitude lines onto the portrait seal.
const globe=$('.globe');
const globeLines=document.createElementNS('http://www.w3.org/2000/svg','path');
globe.replaceChildren(globe.firstElementChild,globeLines);
globe.firstElementChild.setAttribute('r','28');
let longitude=0,tilt=.18,last=0,targetTilt=.18;
function drawGlobe(){
  const sin=Math.sin,cos=Math.cos;
  let d='';
  function arc(get){
    let pen=false;
    for(let j=0;j<=70;j++){
      const [a,b]=get(j/70);
      const x=cos(b)*sin(a),y=sin(b),z=cos(b)*cos(a);
      if(z*cos(tilt)+y*sin(tilt)<0){pen=false;continue}
      d+=(pen?'L':'M')+(32+28*x).toFixed(2)+' '+(32+28*(y*cos(tilt)-z*sin(tilt))).toFixed(2);pen=true;
    }
  }
  for(let i=0;i<10;i++)arc(t=>[i*Math.PI/5+longitude,(t-.5)*Math.PI]);
  for(let i=-2;i<=2;i++)arc(t=>[(t-.5)*2*Math.PI,i*Math.PI/6]);
  globeLines.setAttribute('d',d);
}
drawGlobe();
let raf=0,visible=true;
function spinGlobe(t){
  raf=0;
  if(document.hidden||!visible||reduceMotion.matches||root.classList.contains('paused'))return;
  if(t-last>48){longitude+=Math.min(80,t-last)*.00035;tilt+=(targetTilt-tilt)*.13;drawGlobe();last=t}
  raf=requestAnimationFrame(spinGlobe);
}
function tickGlobe(){if(!raf)raf=requestAnimationFrame(spinGlobe)}
if('IntersectionObserver' in window)new IntersectionObserver(rows=>{visible=rows[0].isIntersecting;tickGlobe()}).observe($('.artboard'));
document.addEventListener('visibilitychange',tickGlobe);
reduceMotion.addEventListener('change',tickGlobe);
$('#pause').addEventListener('click',tickGlobe);
tickGlobe();
$('.intro').addEventListener('pointermove',e=>{
  const r=e.currentTarget.getBoundingClientRect();targetTilt=(e.clientY-r.top)/r.height-.35;
});
$('.intro').addEventListener('pointerleave',()=>targetTilt=.18);
for(const target of $$('.feature .art,.hero-actions .pill')){
  const art=target.classList.contains('art');
  target.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduceMotion.matches||root.classList.contains('paused'))return;
    const box=target.getBoundingClientRect(),x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
    target.style.transform=art?'perspective(750px) rotateX('+(-y*10)+'deg) rotateY('+x*12+'deg)':'translate('+x*9+'px,'+y*8+'px)';
  });
  target.addEventListener('pointerleave',()=>target.style.transform='');
}
