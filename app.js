'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 980px)');
const svgNS='http://www.w3.org/2000/svg';
function icon(name) {
  const svg=document.createElementNS(svgNS,'svg');
  const use=document.createElementNS(svgNS,'use');
  svg.setAttribute('class','ico');
  svg.setAttribute('aria-hidden','true');
  use.setAttribute('href','#i-'+name);
  svg.append(use);
  return svg;
}
const make = (tag, style, text) => {
  const item = document.createElement(tag);
  if (style) item.className = style;
  if (text) item.textContent = text;
  return item;
};

// Ignore unrecognized values if storage is unavailable or shared with another Pages project.
function readChoice(key, choices, fallback) {
  try {
    const value = localStorage.getItem(key);
    if (choices.includes(value)) return value;
  } catch {}
  return fallback;
}
root.dataset.mode = readChoice('og-mode',['software','security'],'software');
root.dataset.theme = readChoice('og-theme-'+root.dataset.mode,['light','dark'],root.dataset.mode==='security'?'dark':'light');

// Navigation and color preferences
function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  $('#theme').replaceChildren(icon(dark ? 'sun' : 'moon'));
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  $('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--paper').trim();
}
updateTheme();
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('og-theme-'+root.dataset.mode, root.dataset.theme); } catch {}
  updateTheme();
};
function menu(open) {
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#menu').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  $('#nav').classList.toggle('open', open);
  if(open) $('#nav').scrollTop=0;
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('#menu')) menu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.nav-shell')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    $('#menu').focus();
  }
});
narrow.addEventListener('change', () => menu(false));
const links = $$('#nav a');
let current;
function updateNav() {
  const bottom = window.scrollY + innerHeight >= root.scrollHeight - 3;
  const position = bottom ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= Math.max(120,innerHeight * .34)).at(-1) || links[0];
  if (current === position) return;
  current?.removeAttribute('aria-current');
  current = position;
  current.setAttribute('aria-current', 'location');
}
links[0].removeAttribute('aria-current');
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('resize', updateNav);
window.addEventListener('load', updateNav);
updateNav();

// Motion. The duplicated technology list is purely decorative.
const second = $('.scroll-track ul').cloneNode(true);
second.setAttribute('aria-hidden', 'true');
$('.scroll-track').append(second);
function pauseMotion(paused) {
  root.classList.toggle('paused', paused);
  $('#pause').replaceChildren(icon(paused ? 'play' : 'pause'));
  $('#pause').setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
}
$('#pause').onclick = () => pauseMotion(!root.classList.contains('paused'));
pauseMotion(reduceMotion.matches);
reduceMotion.addEventListener('change', () => pauseMotion(reduceMotion.matches));
const orbit = $('.orbit');
$('.intro').addEventListener('pointermove', e => {
  if (reduceMotion.matches || e.pointerType !== 'mouse' || root.classList.contains('paused')) return;
  const box = e.currentTarget.getBoundingClientRect();
  orbit.style.setProperty('--px', ((e.clientX-box.left)/box.width-.5)*16 + 'px');
  orbit.style.setProperty('--py', ((e.clientY-box.top)/box.height-.5)*16 + 'px');
});
$('.intro').addEventListener('pointerleave', () => orbit.removeAttribute('style'));

// Native dialogs trap focus, support Escape and restore the invoking control.
for (const modal of $$('dialog')) {
  modal.querySelector('.close').onclick = () => modal.close();
  modal.addEventListener('click', e => { if(e.target === modal) modal.close(); });
}
$$('[data-resume]').forEach(b => b.onclick = () => $('#resume').showModal());

const validRepo = name => typeof name==='string' && /^(?!\.{1,2}$)[a-zA-Z0-9_.-]{1,100}$/.test(name);
const repoURL = name => validRepo(name) ? 'https://github.com/omkar2xt/'+encodeURIComponent(name) : null;
const artPath = value => /^art\/[a-z0-9-]+\.svg$/.test(value) ? value : null;
let publicNames = null, activeProject=null;
function sourceURL(p){
  if(p.repo) return !publicNames || publicNames.has(p.repo.toLowerCase()) ? repoURL(p.repo) : null;
  if(!p.url) return null;
  try {
    const u=new URL(p.url);
    if(u.origin!=='https://github.com'||u.username||u.password||u.search)return null;
    const [,account,repo]=u.pathname.split('/');
    if(!validRepo(repo))return null;
    if(account==='omkar2xt')return !publicNames||publicNames.has(repo.toLowerCase()) ? u.href : null;
    return u.pathname==='/Rushikesh1408/Kurushektra' ? u.href : null;
  } catch {return null}
}
function setSource(p){
  const link=$('#source'), url=sourceURL(p);
  link.hidden=!url;
  if(url) link.href=url;
  else link.removeAttribute('href');
}
function openProject(p) {
  const cover = $('#cover');
  const art=artPath(p.art);
  if(art) cover.src = art;
  else cover.removeAttribute('src');
  cover.hidden = !art;
  $('#field').textContent = p.label || p.category;
  $('#project-title').textContent = p.title;
  $('#description').textContent = p.story || p.summary;
  $('#impact').textContent = p.impact || '';
  $('#impact').hidden = !p.impact;
  $('#tools').textContent = p.tools.join('  ·  ');
  activeProject=p;
  setSource(p);
  prepareCase(p);
  $('#details').showModal();
  $('#details').scrollTop = 0;
}
function openButton(p, style) {
  const button = make('button', style);
  button.type = 'button';
  button.setAttribute('aria-label', 'Explore ' + p.title);
  button.setAttribute('aria-haspopup', 'dialog');
  button.onclick = () => openProject(p);
  return button;
}
for (const p of PORTFOLIO.filter(item => artPath(item.art))) {
  const card = openButton(p, 'feature');
  const art = make('span','art');
  const img = make('img');
  img.src = p.art;
  img.alt = '';
  img.width = 720;
  img.height = 480;
  art.append(img);
  const heading = make('span','project-name',p.title);
  card.dataset.project = p.repo;
  heading.append(icon('plus'));
  card.append(art,heading, make('span','summary', p.summary));
  $('#features').append(card);
}

// Search runs on the local collection even when GitHub is unavailable.
let projects = PORTFOLIO.slice();

const query = $('#query');
const category = $('#category');
function renderResults() {
  const terms = query.value.slice(0,120).trim().toLowerCase().split(/\s+/);
  const matches = projects.filter(p => {
    const all = [p.title,p.repo,p.category,p.label,p.summary,p.story,p.impact,...p.tools].join(' ').toLowerCase();
    return (!category.value || category.value === p.category) && terms.every(word=>all.includes(word));
  });
  $('#count').textContent = matches.length + ' of ' + projects.length + ' projects';
  $('#empty').hidden = matches.length !== 0;
  const fragment = document.createDocumentFragment();
  for (const p of matches) {
    const row = openButton(p, 'project-row');
    const text = make('span','row-title');
    text.append(make('strong','',p.title), make('span','row-meta',p.repo || p.label));
    row.append(text,make('span','summary',p.summary), make('span','row-category',p.category));
    row.append(icon('plus'));
    fragment.append(row);
  }
  $('#results').replaceChildren(fragment);
}
query.oninput = category.onchange = renderResults;
$('#clear').onclick = () => {
  query.value = category.value = '';
  renderResults();
  query.focus();
};

function showArchive(open) {
  $('#features').hidden = open;
  $('#archive').hidden = !open;
  $('#show-archive').setAttribute('aria-expanded',String(open));
  $('#show-archive').replaceChildren(icon(open?'grid':'list'), open ? 'Featured' : 'All projects');
  $('#work-title').replaceChildren(open ? 'All projects' : 'Selected projects', make('span','','.'));
  if(open) {
    renderResults();
    refreshGitHub();
  }
  $('#work').scrollIntoView({block:'start'});
}
$('#show-archive').onclick = () => showArchive($('#archive').hidden);
$('#close-archive').onclick = () => {
  showArchive(false);
  $('#show-archive').focus({preventScroll:true});
};

// Local time, contact and scroll entrances.
const time = new Intl.DateTimeFormat('en-IN', {timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true});
function clock(){ $('#clock').textContent = ' · ' + time.format(new Date()).toUpperCase() + ' IST'; }
clock();
setInterval(clock, 15000);
$('#year').textContent = new Date().getFullYear();
let resetCopy;
$('#copy').onclick = async () => {
  const email = $('#email');
  const status = $('#copy-status');
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(email.textContent);
    $('#copy').replaceChildren(icon('check'));
    status.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use Copy to save it.';
  }
  resetCopy = setTimeout(() => {status.textContent=''; $('#copy').replaceChildren(icon('copy'));},3000);
};
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry=>entry.isIntersecting).forEach(entry=>{
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  },{threshold:.06});
  $$('.section-head,.roles article,.event-list article,.bio,.feature').forEach(el=>observer.observe(el));
}
