'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 850px)');
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const make = (tag, style, text) => {
  const item = document.createElement(tag);
  if (style) item.className = style;
  if (text) item.textContent = text;
  return item;
};

// Navigation and color preferences
function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  $('meta[name=theme-color]').content = dark ? '#181817' : '#f8f8f4';
}
updateTheme();
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('og-theme', root.dataset.theme); } catch {}
  updateTheme();
};
function menu(open) {
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#menu').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  $('#nav').classList.toggle('open', open);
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
  $('#pause').innerHTML = icon(paused ? 'play' : 'pause');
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

const repoURL = name => 'https://github.com/omkar2xt/' + encodeURIComponent(name);
function openProject(p) {
  const cover = $('#cover');
  if(p.art) cover.src = p.art;
  else cover.removeAttribute('src');
  cover.hidden = !p.art;
  $('#field').textContent = p.label || p.category;
  $('#project-title').textContent = p.title;
  $('#description').textContent = p.story || p.summary;
  $('#impact').textContent = p.impact || '';
  $('#impact').hidden = !p.impact;
  $('#tools').textContent = p.tools.join('  ·  ');
  $('#source').hidden = !(p.repo || p.url);
  if(p.repo || p.url) $('#source').href = p.url || repoURL(p.repo);
  else $('#source').removeAttribute('href');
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
for (const p of PORTFOLIO.filter(item => item.art)) {
  const card = openButton(p, 'feature');
  const art = make('span','art');
  const img = make('img');
  img.src = p.art;
  img.alt = '';
  img.width = 720;
  img.height = 480;
  art.append(img);
  const heading = make('span','project-name',p.title);
  heading.insertAdjacentHTML('beforeend', icon('plus'));
  card.append(art,heading, make('span','summary', p.summary));
  $('#features').append(card);
}

// Search runs on the local collection even when GitHub is unavailable.
let projects = PORTFOLIO.slice();
let checked = false;
const query = $('#query');
const category = $('#category');
function renderResults() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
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
    row.insertAdjacentHTML('beforeend',icon('plus'));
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

// Only public data from the owner is accepted. Titles and descriptions from
// GitHub go into text nodes. Local write-ups, artwork and collaborations stay intact.
async function discoverProjects() {
  if (checked || !navigator.onLine) return;
  checked = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  const existing = new Set(PORTFOLIO.map(p => p.repo?.toLowerCase()));
  const extra = [];
  try {
    for(let page=1; ; page++) {
      const url = 'https://api.github.com/users/omkar2xt/repos?type=owner&sort=created&per_page=100&page=' + page;
      const response = await fetch(url, {signal:controller.signal, credentials:'omit', referrerPolicy:'no-referrer'});
      if (!response.ok) return;
      const repos = await response.json();
      if (!Array.isArray(repos)) return;
      for (const r of repos) {
        if (r.private !== false || r.owner?.login?.toLowerCase() !== 'omkar2xt' ||
          !/^[a-zA-Z0-9_.-]+$/.test(r.name) || existing.has(r.name.toLowerCase())) continue;
        existing.add(r.name.toLowerCase());
        extra.push({
          repo:r.name, title:r.name, category:'Open source',
          label:r.fork ? 'Fork · GitHub' : 'Public repository',
          summary:(r.fork ? 'Fork · ' : '') + (r.description || 'View project files and recent changes on GitHub.'),
          tools:[r.language, ...(r.topics || [])].filter(Boolean)
        });
      }
      if (repos.length < 100) break;
    }
    if(extra.length) {
      projects = projects.concat(extra);
      if (!$('#archive').hidden) renderResults();
    }
  } catch {
    // Offline, public API rate limits and restrictive hosting policies are expected.
  } finally {
    clearTimeout(timeout);
  }
}
function showArchive(open) {
  $('#features').hidden = open;
  $('#archive').hidden = !open;
  $('#show-archive').setAttribute('aria-expanded',String(open));
  $('#show-archive').innerHTML = icon(open?'grid':'list') + (open ? 'Featured' : 'All projects');
  $('#work-title').innerHTML = (open ? 'All projects' : 'Selected projects') + '<span>.</span>';
  if(open) {
    renderResults();
    discoverProjects();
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
    $('#copy').innerHTML = icon('check');
    status.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use Copy to save it.';
  }
  resetCopy = setTimeout(() => {status.textContent=''; $('#copy').innerHTML=icon('copy');},3000);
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
