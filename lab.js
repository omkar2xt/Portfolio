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

function storeDemo() {
  controls.innerHTML = `<h3>Can you shorten the queue?</h3>
    <p>Change the number of arrivals per minute, then open a second checkout. Each lane serves 12 people per minute.</p>
    <label class="lab-label" for="volume">Arrivals per minute <output for="volume" id="volume-n"></output></label>
    <input type="range" id="volume" min="6" max="30" step="1" value="${lab.shoppers}">
    <div class="model-result" id="queue-status" aria-live="polite"></div>
    <button class="pill solid" id="lane"></button>`;
  board.innerHTML = `<div class="store-floor">
    <svg viewBox="0 0 600 300" aria-label="Simulated store with three aisles, moving shoppers and a checkout heatmap" role="img">
      <defs>
        <pattern id="tile" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0H18" stroke="#38554f" fill="none" stroke-width=".6"/></pattern>
        <pattern id="rack" width="12" height="24" patternUnits="userSpaceOnUse"><path d="M0 0V24" stroke="#719a8f" stroke-width="1.5"/></pattern>
        <radialGradient id="warm"><stop stop-color="#ff5836" stop-opacity=".94"/><stop offset=".5" stop-color="#ffbc46" stop-opacity=".52"/><stop offset="1" stop-color="#ff893d" stop-opacity="0"/></radialGradient>
        <radialGradient id="cool"><stop stop-color="#86f8bc" stop-opacity=".68"/><stop offset="1" stop-color="#37e79a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="598" height="298" x="1" y="1" fill="url(#tile)" rx="11" stroke="#729389" stroke-width="2"/>
      <path stroke="#18302c" stroke-width="6" d="M1 235v44M599 192v56"/>
      <g font-family="monospace" font-size="14" fill="#d8f5eb">
        <text x="12" y="221">IN</text><text x="554" y="273">OUT</text><text x="445" y="30">CHECKOUT</text>
      </g>
      ${[55,128,201].map(y=>[88,245].map(x=>`<g><rect x="${x}" y="${y}" width="122" height="28" rx="4" fill="#45675d"/><rect x="${x+4}" y="${y+4}" width="114" height="20" fill="url(#rack)"/></g>`).join('')).join('')}
      <g id="traffic"></g><g id="lanes"></g><g id="people"></g>
    </svg></div>
    <div class="visual-caption"><span><i></i> Shopper</span><button id="heat"></button></div>`;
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
  $('#lanes').innerHTML=lanes.map((y,i)=>`<g opacity="${i<count?1:.35}"><rect x="475" y="${y-24}" width="66" height="49" rx="6" fill="#132621" stroke="#a6ffdb" stroke-width="2" stroke-dasharray="${i<count?'none':'5 4'}"/><text x="508" y="${y+5}" text-anchor="middle" fill="#acffdc" font-size="16" font-family="monospace">${i<count?'0'+(i+1):'OFF'}</text></g>`).join('');
  $('#traffic').innerHTML=heat?lanes.slice(0,count).map(y=>`<ellipse cx="450" cy="${y}" rx="${40+n/count*2.6}" ry="${28+n/count*1.85}" fill="url(#${delta?'warm':'cool'})"/>`).join('')+'<ellipse cx="226" cy="105" rx="98" ry="58" fill="url(#cool)" opacity=".45"/>':'';
  // Each dot follows its own aisle, then queues at an available counter.
  $('#people').innerHTML=Array.from({length:n},(_,i)=>{
    const y=[29,105,178,258][i%4],lane=lanes[(i+Math.floor(i/4))%count];
    const route='M8 256H51V'+y+'H409V'+lane+'H510 565V219H589';
    const duration=10+i%5;
    const t=((i*.61803398875)+.06)%1;
    const peopleWaiting = i < Math.min(delta,9);
    const pos = peopleWaiting ? [463-14*(i%4),lane-15+14*Math.floor(i/4)] : [60+t*335,y];
    return `<circle cx="${pos[0]}" cy="${pos[1]}" r="5.6" fill="${peopleWaiting?'#fff2a2':'#b9ffda'}" stroke="#11382b" stroke-width="1.8">${peopleWaiting?'':`<animateMotion path="${route}" dur="${duration}s" begin="-${(t*duration).toFixed(2)}s" repeatCount="indefinite" additive="replace"/>`}</circle>`;
  }).join('');
  // SMIL translates the circle's origin. The static coordinates remain for reduced motion.
  $$('#people circle').forEach(c=>{
    if(c.children.length && !reduceMotion.matches && !root.classList.contains('paused')) {
      c.removeAttribute('cx');c.removeAttribute('cy');
    } else if(c.children.length)c.replaceChildren();
  });
}
function incidentDemo(){
  controls.innerHTML = `<h3>Recover three files</h3><p id="case-instruction"></p>
    <div class="steps" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <p class="model-result" role="status" id="incident-status"></p>
    <button class="pill solid" id="advance"></button>`;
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
  board.innerHTML=`<div class="incident panel-inner" data-state="${s}">
    <div class="visual-caption"><strong>File changes</strong><span class="condition">${result}</span></div>
    <svg viewBox="0 0 524 120" role="img" aria-label="Illustrative activity over time, ${title}"><path d="M0 10H524M0 60H524M0 110H524" stroke="#fff3" stroke-dasharray="3 4"/>
    ${values.map((v,i)=>`<rect x="${i*14.6}" y="${110-v}" width="9" height="${v}" fill="${v>23?'#ff7654':'#89afed'}" rx="2"/>`).join('')}</svg>
    ${['project-plan.pdf','coursework.zip','report.xlsx'].map(f=>`<div class="file-row">${icon('file')}<span>${f}</span><b class="condition">${condition}</b></div>`).join('')}
    <p class="simulation-note">Simulation only. No access to your files or network.</p>
    </div>`;
}
function messageDemo() {
  const item=samples[lab.sample];
  const done=lab.answer!==null;
  controls.innerHTML=`<h3>Would you trust it?</h3><p>The official campus address in this exercise ends in <strong>campus.example</strong>. Compare it with the message.</p>
    <div class="sample-choice">${samples.map((x,i)=>`<button aria-pressed="${i===lab.sample}" data-sample="${i}">${x.name}</button>`).join('')}</div>
    <div id="verdict" role="status"></div>
    <div class="decide"><button class="pill solid" id="flag">Suspicious</button><button class="pill" id="ok">Looks normal</button></div>
    <button id="next-sample" class="pill solid" hidden>Next example</button>`;
  board.innerHTML=`<div class="panel-inner inbox"><p class="sender">${icon('mail')}${item.from}</p>
    <div class="message"><strong>${item.name}</strong><p>${item.body}</p><code>${item.domain}</code></div>
    <div class="visual-caption"><span>Example risk score</span><strong id="score">Choose an answer</strong></div>
    <div class="risk-bar"><div></div></div><p class="simulation-note">Fictional messages. No external links are opened.</p></div>`;
  $$('[data-sample]').forEach(b=>b.onclick=()=>{lab.sample=+b.dataset.sample;lab.answer=null;messageDemo();$('[data-sample="'+lab.sample+'"]').focus({preventScroll:true})});
  function reveal(answer,focus=true){
    lab.answer=answer;
    $('#score').textContent=item.score+' / 100';
    $('.risk-bar div').style.cssText='width:'+item.score+'%;background:'+(item.danger?'#ff704b':'#80edbb');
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

