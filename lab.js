'use strict';

// The lab is a local, illustrative model. No sensor, link, file or device access.
const board = $('#screen');
const controls = $('#instructions');
const lab = {active:'store', shoppers:18, express:false, heat:true, step:0, sample:0, answer:null};
const samples = [
  {name:'Fee notice',from:'Campus Billing',body:'Your payment failed. Confirm your details in ten minutes to keep your seat.',domain:'billing.campus-pay.example',danger:true,score:91,reason:'The domain ends in campus-pay.example. The university uses campus.example. The short deadline adds pressure.',action:'Open your student portal independently and check the balance there.'},
  {name:'Library reminder',from:'University Library',body:'Two books are due on Friday. You can renew them in the library portal.',domain:'library.campus.example',danger:false,score:12,reason:'The address is a subdomain of campus.example. This reminder asks for neither payment nor a password.',action:'A low score is not a guarantee. Use your saved library bookmark if you need to renew.'},
  {name:'Event poster',from:'QR code on a poster',body:'Scan for your free event pass. Enter the one-time code sent to your phone to claim it.',domain:'events.carnpus.example',danger:true,score:96,reason:'The letters r and n imitate the m in campus. The address is different, and the request for a one-time code is a red flag.',action:'Do not enter the code. Check with the organizers and report the poster.'}
];
const incidents = [
  ['Monitoring','Simulate an alert','A sample workstation has a clean backup. Start the exercise to see how an operator responds to a burst of file changes.','Protected','Backup ready'],
  ['Alert detected','Isolate device','A burst of changes affected three sample files. Separate this device from the simulated network before recovery.','Changed','Activity flagged'],
  ['Device isolated','Restore backup','The simulated device is isolated. Restore the three affected files from their last clean versions.','Isolated','Network isolated'],
  ['Recovery verified','Run again','Three files match their saved versions. In this exercise the device stays isolated for review.','Restored','3 of 3 restored']
];
function showDemo(name, restart=false) {
  if (!['cyber','store','yodhra'].includes(name)) return;
  lab.active = name;
  $('#share-note').hidden=true;
  if(restart) Object.assign(lab,{shoppers:18,express:false,heat:true,step:0,sample:0,answer:null});
  $$('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demo===name)));
  $('.demo-shell').dataset.active = name;
  $('#board-title').textContent = {store:'StorePulse AI / Floor plan',cyber:'CyberShield / Workstation 07',yodhra:'YODHRA / Campus inbox'}[name];
  ({store:storeDemo,cyber:incidentDemo,yodhra:messageDemo})[name]();
}
$$('[data-demo]').forEach(b=>b.onclick=()=>showDemo(b.dataset.demo));
$('#reset-lab').onclick=()=>showDemo(lab.active,true);
$('#case-link').onclick=()=>openProject(PORTFOLIO.find(p=>p.demo===lab.active));

function mountDemo(name){
  controls.replaceChildren($('#'+name+'-controls').content.cloneNode(true));
  board.replaceChildren($('#'+name+'-board').content.cloneNode(true));
}
function shape(type,attrs){
  const el=document.createElementNS(svgNS,type);
  for(const key of Object.keys(attrs))el.setAttribute(key,String(attrs[key]));
  return el;
}
function storeDemo() {
  mountDemo('store');
  $('#volume').value=lab.shoppers;
  $('#volume').oninput=e=>{lab.shoppers=Number(e.target.value);updateStore()};
  $('#lane').onclick=()=>{lab.express=!lab.express;updateStore()};
  $('#heat').onclick=()=>{lab.heat=!lab.heat;updateStore()};
  updateStore();
}
function updateStore(){
  const {shoppers:n,express,heat}=lab;
  const count=express?2:1;
  const delta=Math.max(0,n-count*12);
  $('#volume-n').textContent=n;
  $('#lane').textContent=express?'Close second checkout':'Open second checkout';
  $('#queue-status').textContent=delta ? 'Queue grows by '+delta+' per minute' : 'No queue growth at this rate';
  $('#heat').setAttribute('aria-pressed',String(heat));
  $('#heat').textContent=heat?'Hide heatmap':'Show heatmap';
  const lanes=[85,193];
  $('#lanes').replaceChildren(...lanes.map((y,i)=>{
    const g=shape('g',{opacity:i<count?1:.35});
    const rect=shape('rect',{x:475,y:y-24,width:66,height:49,rx:6,fill:'#132621',stroke:'#a6ffdb','stroke-width':2,'stroke-dasharray':i<count?'none':'5 4'});
    const label=shape('text',{x:508,y:y+5,'text-anchor':'middle',fill:'#acffdc','font-size':16,'font-family':'monospace'});
    label.textContent=i<count?'0'+(i+1):'OFF';
    g.append(rect,label);return g;
  }));
  const traffic=$('#traffic');
  traffic.replaceChildren();
  if(heat){
    for(const y of lanes.slice(0,count)){
      traffic.append(shape('ellipse',{cx:450,cy:y,rx:40+n/count*2.6,ry:28+n/count*1.85,fill:delta?'url(#warm)':'url(#cool)'}));
    }
    traffic.append(shape('ellipse',{cx:226,cy:105,rx:98,ry:58,fill:'url(#cool)',opacity:.45}));
  }
  $('#people').replaceChildren(...Array.from({length:n},(_,i)=>{
    const y=[29,105,178,258][i%4],lane=lanes[(i+Math.floor(i/4))%count];
    const route='M8 256H51V'+y+'H409V'+lane+'H510 565V219H589';
    const duration=10+i%5;
    const t=((i*.61803398875)+.06)%1;
    const peopleWaiting = i < Math.min(delta,9);
    const pos = peopleWaiting ? [463-14*(i%4),lane-15+14*Math.floor(i/4)] : [60+t*335,y];
    const dot=shape('circle',{r:5.6,fill:peopleWaiting?'#fff2a2':'#b9ffda',stroke:'#11382b','stroke-width':1.8});
    if(peopleWaiting||reduceMotion.matches||root.classList.contains('paused')){
      dot.setAttribute('cx',pos[0]);dot.setAttribute('cy',pos[1]);
    }else{
      dot.append(shape('animateMotion',{path:route,dur:duration+'s',begin:'-'+(t*duration).toFixed(2)+'s',repeatCount:'indefinite'}));
    }
    return dot;
  }));
}
function incidentDemo(){
  mountDemo('incident');
  $('#advance').onclick=()=>{lab.step=(lab.step+1)%4;updateIncident()};
  updateIncident();
}
function updateIncident(){
  const s=lab.step,[title,action,explain,condition,result]=incidents[s];
  $('#case-instruction').textContent=explain;
  $('#incident-status').textContent=title;
  $('#advance').textContent=action;
  $$('.steps i').forEach((i,n)=>i.classList.toggle('done',n<=s));
  const values=[16,12,18,14,15,12,19,13,17,14,19,12,16,17,16,15,16,14,18,13,18,11,14,16,15,18,22,15,10,12,19,9,12,14,17,13];
  if(s>0)values.splice(17,10,30,50,25,90,60,105,76,96,41,33);
  if(s===1)values.fill(88,27);
  if(s===2)values.fill(4,27);
  $('.incident').dataset.state=s;
  $('#incident-result').textContent=result;
  $('.incident svg').setAttribute('aria-label','Illustrative activity over time, '+title);
  $('#changes').replaceChildren(...values.map((v,i)=>shape('rect',{x:i*14.6,y:110-v,width:9,height:v,fill:v>23?'#ff7654':'#89afed',rx:2})));
  $('#sample-files').replaceChildren(...['project-plan.pdf','coursework.zip','report.xlsx'].map(f=>{
    const row=make('div','file-row');
    row.append(icon('file'),make('span','',f),make('b','condition',condition));
    return row;
  }));
}
function messageDemo() {
  const item=samples[lab.sample];
  const done=lab.answer!==null;
  mountDemo('inbox');
  $('.sample-choice').replaceChildren(...samples.map((x,i)=>{
    const button=make('button','',x.name);
    button.dataset.sample=i;
    button.setAttribute('aria-pressed',String(i===lab.sample));
    return button;
  }));
  $('.sender').append(icon('mail'),item.from);
  $('.message strong').textContent=item.name;
  $('.message p').textContent=item.body;
  $('.message code').textContent=item.domain;
  $$('[data-sample]').forEach(b=>b.onclick=()=>{lab.sample=+b.dataset.sample;lab.answer=null;messageDemo();$('[data-sample="'+lab.sample+'"]').focus({preventScroll:true})});
  function reveal(answer,focus=true){
    lab.answer=answer;
    $('#score').textContent=item.score+' / 100';
    const bar=$('.risk-bar div');
    bar.style.width=item.score+'%';bar.style.backgroundColor=item.danger?'#ff704b':'#80edbb';
    $('#verdict').textContent=(answer===item.danger?'Correct. ':'Take another look. ')+item.reason+' '+item.action;
    $('.decide').hidden=true;
    $('#next-sample').hidden=false;
    if(focus) $('#next-sample').focus({preventScroll:true});
  }
  $('#flag').onclick=()=>reveal(true);
  $('#ok').onclick=()=>reveal(false);
  $('#next-sample').onclick=()=>{lab.sample=(lab.sample+1)%samples.length;lab.answer=null;messageDemo();$('#flag').focus({preventScroll:true})};
  if(done)reveal(lab.answer,false);
}
function syncDemoMotion(){
  if(lab.active==='store' && $('#people'))updateStore();
}
$('#pause').addEventListener('click',syncDemoMotion);
reduceMotion.addEventListener('change',syncDemoMotion);
