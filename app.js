// iFiber Academy: plain JavaScript, no build step.
// Content: data/skills.json and data/units/<id>.json. Pictures: art.js.
// Sign-in: the iFiber login (same accounts as iFiber Workspace), see cloud.js.
// Progress: one copy per person in Firestore (academy/<uid>), cached in localStorage per account.
{
const T = {
 si: {tabToday:'අද', tabSkills:'Skills', tabSettings:'Settings', today:'අද පාඩම', start:'පාඩම පටන් ගන්න · විනාඩි 15', lesson:'පාඩම', practical:'Practical', quiz:'Quiz', notes:'සටහන්', min:'min', optional:'අනිවාර්ය නෑ', todaySkill:'අද skill එක', another:'වෙන පාඩමක් දෙන්න', area:'Area (m²)', layers:'Layers', withWaste:'Wastage 10% එක්ක', thick:'ඝනකම', proTip:'Pro tip', why:'ඇයි මට මේක ඕනේ?', benefit:'මට ලැබෙන වාසි', story:'කතාවක්', tipsH:'Tips සහ tricks', terms:'Pro කෙනෙක් වගේ කතා කරන්න', optNote:'Practical එක අනිවාර්ය නෑ. Quiz එක කළාම unit එක ඉවරයි. Practical එක workshop එකේ ඉන්න දවසක කරන්න.', skipQ:'දැන් skip කරලා quiz එකට →', skip:'Skip', undo:'ආපහු ගන්න', skipped:'අදට skip කළා, හෙට ආයෙ පේනවා', back2:'ආයෙත් ආවා', doneToday:'අද ඉවර කළා', each:'බැගින්', todayPlan:'අද plan එක: හැම skill එකකින්ම එක පාඩම ගානේ', planNote:'පුළුවන් තරමක් කරන්න. Skip කරපු ඒවා ඔයා ඉවර කරනකම් වෙන දවස් වල ආයෙ ආයෙ එනවා.', planDone:'අද plan එක ඉවරයි. නියමයි! හෙට ආයෙ හම්බවෙමු.',
  thisWeek:'අනිත් skills වල ඊළඟ පාඩම්', mySkills:'මගේ skills', whole:'මුළු course එක', units:'units', done:'ඉවරයි', next:'ඊළඟට', soon:'ළඟදීම', back:'← ආපහු', prev:'← කලින්', nxt:'ඊළඟ →',
  swipe:'පැත්තට swipe කරන්න', toPrac:'Practical එකට →', toQuiz:'Quiz එකට →', pass:'4න් 3ක් හරි නම් unit එක ඉවරයි.', right:'හරි! ', wrong:'පොඩ්ඩක් වැරදියි. ',
  passed:'Unit එක ඉවරයි. නියමයි!', failed:'තව පොඩ්ඩයි. ආයෙ උත්සාහ කරන්න.', again:'ආයෙ කරන්න', toSkills:'Skills බලන්න', sources:'මූලාශ්‍ර',
  temp:'උෂ්ණත්වය °C', gel:'Gel time (min)', mekp:'MEKP', resinKg:'Resin (kg)', inRange:'TDS එකේ range එක ඇතුළේ', over:'2% ට වැඩියි: cracks එන්නයි, රත් වෙන්නයි අවදානමක් තියෙනවා', under:'1% ට අඩුයි: හරියට cure නොවෙන්න පුළුවන්',
  allDone:'දැනට තියෙන පාඩම් ඔක්කොම ඉවරයි. අලුත් units ළඟදීම එනවා.', days:'දවස්', streak:'දවසක් දිගටම',
  lang:'භාෂාව', sync:'Progress sync (GitHub gist)', syncHelp:'Progress එක phone එකෙන් එළියෙත් save කරගන්න ඕන නම්, gists වලට විතරක් permission තියෙන GitHub token එකක් එක පාරක් paste කරන්න. Token එක save වෙන්නේ මේ phone එකේ විතරයි.',
  tokHow:'Token හදන හැටි: GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Account permissions → Gists → Read and write. වෙන කිසිම permission එකක් දෙන්න එපා.',
  token:'GitHub token', saveSync:'Save කරලා sync කරන්න', syncNow:'දැන් sync කරන්න', forget:'Token එක අයින් කරන්න', synced:'Sync වුණා', syncFail:'Sync වුණේ නෑ', noTok:'Token එකක් නෑ',
  signIn:'Sign in', signInH:'iFiber login', signInSub:'Workspace එකේ username, password එකමයි', user:'Username', pass:'Password', signing:'Sign in වෙනවා…', badLogin:'Username හරි password හරි වැරදියි. ආයෙ බලන්න.', netErr:'Internet නෑ වගේ. Connection එක බලලා ආයෙ try කරන්න.', noCloud:'Login එක load වුණේ නෑ. Internet එක බලලා page එක refresh කරන්න.',
  account:'Account', signOut:'Sign out', saved:'Cloud එකේ save වුණා', saveFail:'Cloud එකට save වුණේ නෑ, phone එකේ තියෙනවා. ආයෙ try කරනවා.', syncNow:'දැන් save කරන්න', noAccess:'මේ account එකට Academy progress save කරන්න අවසර නෑ. Sithum ට කියන්න.',
  tabTeam:'Team', team:'Team progress', teamSub:'හැමෝගෙම progress, skill එකෙන් skill එක', quizAvg:'Quiz average', lastDay:'අන්තිමට ඉගෙන ගත්තේ', never:'තාම පටන් අරන් නෑ', hideH:'අනිත් අයට හංගන skills', hideSub:'Tick කරපු skills පේන්නේ owner ට විතරයි.', saveHide:'Save කරන්න', hidden:'හංගලා',
  backup:'Backup', copy:'Copy', download:'Download', copied:'Copy වුණා', imp:'Backup එකක් paste කරලා Import ඔබන්න', import:'Import', imported:'Import වුණා', badJson:'මේක backup එකක් නෙවෙයි',
  notCert:'මේක iFiber එක ඇතුළේ ඉගෙන ගන්න හදපු app එකක්. පිළිගත් (accredited) certificate එකක් නෙවෙයි.'},
 en: {tabToday:'Today', tabSkills:'Skills', tabSettings:'Settings', today:"Today's lesson", start:'Start lesson · 15 min', lesson:'Lesson', practical:'Practical', quiz:'Quiz', notes:'Notes', min:'min', optional:'optional', todaySkill:"today's skill", another:'Give me another lesson', area:'Area (m²)', layers:'Layers', withWaste:'Including 10% wastage', thick:'thickness', proTip:'Pro tip', why:'Why do I need this?', benefit:'What I gain', story:'A story', tipsH:'Tips and tricks', terms:'Talk like a pro', optNote:'The practical is optional. The quiz finishes the unit. Do it on a day you are at the workshop.', skipQ:'Skip for now, to the quiz →', skip:'Skip', undo:'Undo', skipped:'skipped today, comes back tomorrow', back2:'back again', doneToday:'done today', each:'each', todayPlan:"Today's plan: one from every skill", planNote:'Do what you can. Anything you skip comes back on another day until you finish it.', planDone:'Today\'s plan is done. Great work. See you tomorrow.',
  thisWeek:'Next in other skills', mySkills:'My skills', whole:'Whole course', units:'units', done:'Done', next:'Next', soon:'Soon', back:'← Back', prev:'← Back', nxt:'Next →',
  swipe:'Swipe sideways', toPrac:'To the practical →', toQuiz:'To the quiz →', pass:'3 of 4 right finishes the unit.', right:'Right! ', wrong:'Not quite. ',
  passed:'Unit done. Well done!', failed:'Nearly. Try again.', again:'Try again', toSkills:'See skills', sources:'Sources',
  temp:'Temperature °C', gel:'Gel time (min)', mekp:'MEKP', resinKg:'Resin (kg)', inRange:'Inside the TDS range', over:'Over 2%: risk of cracks and heat', under:'Under 1%: may not cure properly',
  allDone:'All lessons so far are done. New units are coming.', days:'days', streak:'day streak',
  lang:'Language', sync:'Progress sync (GitHub gist)', syncHelp:'To keep progress off the phone too, paste a GitHub token that can only use gists, once. The token is saved on this phone only.',
  tokHow:'How: GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Account permissions → Gists → Read and write. Give it nothing else.',
  token:'GitHub token', saveSync:'Save and sync', syncNow:'Sync now', forget:'Remove token', synced:'Synced', syncFail:'Sync failed', noTok:'No token',
  signIn:'Sign in', signInH:'iFiber login', signInSub:'Same username and password as Workspace', user:'Username', pass:'Password', signing:'Signing in…', badLogin:'Wrong username or password. Please check and try again.', netErr:'No internet, it seems. Check the connection and try again.', noCloud:'The login did not load. Check the internet and refresh the page.',
  account:'Account', signOut:'Sign out', saved:'Saved to the cloud', saveFail:'Not saved to the cloud yet; it is safe on this phone. Trying again.', syncNow:'Save now', noAccess:'This account may not save Academy progress. Ask Sithum.',
  tabTeam:'Team', team:'Team progress', teamSub:'Everyone\'s progress, skill by skill', quizAvg:'Quiz average', lastDay:'Last studied', never:'Not started yet', hideH:'Skills hidden from others', hideSub:'Ticked skills show only to the owner.', saveHide:'Save', hidden:'Hidden',
  backup:'Backup', copy:'Copy', download:'Download', copied:'Copied', imp:'Paste a backup and press Import', import:'Import', imported:'Imported', badJson:'That is not a backup',
  notCert:'This is an in-house iFiber learning app, not an accredited certificate.'}
};
const $ = s => document.querySelector(s);
const main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const ls = {get(k, d){try{const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)}catch(e){return d}}, set(k, v){try{localStorage.setItem(k, JSON.stringify(v))}catch(e){}}, del(k){try{localStorage.removeItem(k)}catch(e){}}};
const pad = n => String(n).padStart(2, '0');
const today = () => {const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())};

let lang = ls.get('ifa-lang', 'si');
const fresh = () => ({v:1, updatedAt:'', units:{}, prac:{}, log:{}, days:[]});
let P = fresh(), ME = null, PK = '', ALL = null, HIDE = [];
const CL = () => window.IFA_CLOUD;
const uk = k => k + ':' + (ME ? ME.uid : '');
const tx = k => T[lang][k] || k;
const L = o => o ? (o[lang] ?? o.si ?? o.en ?? '') : '';
let SK = null; const UC = {};

function save(){P.updatedAt = new Date().toISOString(); if(PK) ls.set(PK, P); clearTimeout(save.t); save.t = setTimeout(() => sync(true), 1500)}
function touchDay(){const d = today(); if(!P.days.includes(d)){P.days.push(d); P.days.sort()}}
function streak(){
 const set = new Set(P.days); let n = 0; const d = new Date();
 if(!set.has(today())) d.setDate(d.getDate() - 1);
 for(;;){const k = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); if(!set.has(k)) break; n++; d.setDate(d.getDate() - 1)}
 return n;
}
const isDone = id => !!(P.units[id] && P.units[id].done);

async function getJSON(u){const r = await fetch(u, {cache:'no-cache'}); if(!r.ok) throw new Error(u + ' ' + r.status); return r.json()}
async function unit(id){return UC[id] || (UC[id] = await getJSON('data/units/' + id + '.json'))}

function chrome(tab){
 document.documentElement.lang = lang;
 $('#lang').textContent = lang === 'si' ? 'EN' : 'සිං';
 document.querySelectorAll('[data-t]').forEach(e => e.textContent = tx(e.dataset.t));
 document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
 const s = streak(); $('#streak').textContent = s ? s + ' ' + tx('streak') : '';
}
const nextIn = s => s.units.find(u => u.ready && !isDone(u.id));
function picks(){return SK.skills.map(s => ({s, u: nextIn(s)})).filter(x => x.u)}
function todayPick(){
 const c = picks(); if(!c.length) return null;
 const day = Math.floor(new Date(today() + 'T00:00:00').getTime() / 864e5), sh = ls.get(uk('ifa-shuffle'), {d:'', n:0});
 return c[(day + (sh.d === today() ? sh.n : 0)) % c.length];
}
function uState(u, s){if(isDone(u.id)) return 'done'; if(!u.ready) return 'lock'; const nx = nextIn(s); return nx && nx.id === u.id ? 'next' : ''}
const unitNo = id => {for(const s of SK.skills){const i = s.units.findIndex(u => u.id === id); if(i >= 0) return i + 1} return ''};
function uRow(u, s, i){
 const st = uState(u, s), lab = st === 'done' ? tx('done') : st === 'next' ? tx('next') : st === 'lock' ? tx('soon') : '';
 return '<button type="button" class="u ' + st + '"' + (u.ready ? ' data-go="unit-' + u.id + '"' : '') + '><span class="n">' + (i + 1) + '</span><span><b>' + esc(L(u.title)) + '</b><small>' + esc(L(s.title)) + (lab ? ' · ' + esc(lab) : '') + '</small></span></button>';
}

function dayPlan(){
 const d = today(); let pl = ls.get(uk('ifa-plan'), null);
 const ok = pl && pl.d === d && pl.ids.every(id => SK.skills.some(s => s.units.some(u => u.id === id)));
 if(!ok){
  const sk = P.skipped || {};
  const c = picks().sort((x, y) => (sk[y.u.id] ? 1 : 0) - (sk[x.u.id] ? 1 : 0));
  pl = {d, ids: c.map(x => x.u.id)}; ls.set(uk('ifa-plan'), pl);
 }
 return pl.ids.map(id => {for(const s of SK.skills){const u = s.units.find(u => u.id === id); if(u) return {s, u}}}).filter(Boolean);
}
function vToday(){
 const d = today(), sk = P.skipped || {}, items = dayPlan();
 const st = x => isDone(x.u.id) ? 'done' : sk[x.u.id] === d ? 'skip' : 'todo';
 const todo = items.filter(x => st(x) === 'todo'), done = items.filter(x => st(x) === 'done').length, nx = todo[0];
 let h = '';
 if(nx){
  h += '<div class="hero"><div class="tx"><p class="kick">' + esc(tx('today')) + ' · ' + esc(L(nx.s.title)) + ' · Unit ' + unitNo(nx.u.id) + (sk[nx.u.id] ? ' · ' + esc(tx('back2')) : '') + '</p><h2>' + esc(L(nx.u.title)) + '</h2></div><div class="pic bob">' + ART.drop + '</div></div>';
  h += '<div class="plan"><div><b>' + done + ' / ' + items.length + '</b>' + esc(tx('doneToday')) + '</div><div><b>~15</b>' + esc(tx('min') + ' ' + tx('each')) + '</div><div><b>+</b>' + esc(tx('practical') + ' (' + tx('optional') + ')') + '</div></div>';
  h += '<button class="btn" type="button" data-go="unit-' + nx.u.id + '">' + esc(tx('start')) + '</button>';
 } else h += '<div class="hero"><div class="tx"><h2>' + esc(tx('today')) + '</h2><p>' + esc(items.length ? tx('planDone') : tx('allDone')) + '</p></div><div class="pic">' + ART.drop + '</div></div>';
 if(items.length){
  h += '<h3 style="margin-top:20px">' + esc(tx('todayPlan')) + '</h3><p class="note">' + esc(tx('planNote')) + '</p><div class="list">' + items.map(x => {
   const t = st(x), n = unitNo(x.u.id);
   return '<div class="prow st-' + t + '"><button type="button" class="u ' + (t === 'done' ? 'done' : t === 'skip' ? 'lock' : 'next') + '" data-go="unit-' + x.u.id + '"><span class="n">' + (t === 'done' ? '✓' : n) + '</span><span><b>' + esc(L(x.u.title)) + '</b><small>' + esc(L(x.s.title)) + (t === 'skip' ? ' · ' + esc(tx('skipped')) : sk[x.u.id] && t === 'todo' ? ' · ' + esc(tx('back2')) : '') + '</small></span></button>' +
    (t === 'todo' ? '<button type="button" class="skip" data-skip="' + x.u.id + '">' + esc(tx('skip')) + '</button>' : t === 'skip' ? '<button type="button" class="skip" data-unskip="' + x.u.id + '">' + esc(tx('undo')) + '</button>' : '') + '</div>';
  }).join('') + '</div>';
 }
 main.innerHTML = h;
 main.querySelectorAll('[data-skip]').forEach(b => b.onclick = () => {P.skipped = P.skipped || {}; P.skipped[b.dataset.skip] = d; save(); vToday()});
 main.querySelectorAll('[data-unskip]').forEach(b => b.onclick = () => {delete P.skipped[b.dataset.unskip]; save(); vToday()});
}
function vSkills(){
 const tot = SK.skills.reduce((a, s) => a + s.units.length, 0), dn = SK.skills.reduce((a, s) => a + s.units.filter(u => isDone(u.id)).length, 0), p = Math.round(dn / tot * 100);
 let h = '<h1>' + esc(tx('mySkills')) + '</h1><div class="ring"><svg viewBox="0 0 140 140" width="140"><circle cx="70" cy="70" r="58" fill="none" stroke="var(--soft)" stroke-width="16"/><circle cx="70" cy="70" r="58" fill="none" stroke="#e2702a" stroke-width="16" stroke-linecap="round" stroke-dasharray="364.4" stroke-dashoffset="' + (364.4 - 364.4 * dn / tot) + '" transform="rotate(-90 70 70)"/><text x="70" y="72" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="currentColor">' + p + '%</text><text x="70" y="96" text-anchor="middle" font-size="12" fill="currentColor">' + esc(tx('whole')) + '</text></svg></div><div class="list two">';
 h += SK.skills.map(s => {const d = s.units.filter(u => isDone(u.id)).length, q = Math.round(d / s.units.length * 100);
  return '<button type="button" class="sk" data-go="skill-' + s.id + '"><span class="ic">' + esc(L(s.title)[0]) + '</span><span class="mid"><b>' + esc(L(s.title)) + '</b><small>' + d + ' / ' + s.units.length + ' ' + esc(tx('units')) + '</small><span class="tr"><i style="width:' + q + '%"></i></span></span><span class="pct">' + q + '%</span></button>'}).join('');
 main.innerHTML = h + '</div><p class="note" style="margin-top:14px">' + esc(tx('notCert')) + '</p>';
}
function vSkill(id){
 const s = SK.skills.find(x => x.id === id); if(!s) return go('skills');
 main.innerHTML = '<button class="btn ghost small" type="button" data-go="skills">' + esc(tx('back')) + '</button><h1 style="margin-top:12px">' + esc(L(s.title)) + '</h1><p style="color:var(--mut)">' + esc(L(s.about)) + '</p><div class="list two">' + s.units.map((u, i) => uRow(u, s, i)).join('') + '</div>';
}

// ---- unit: lesson → practical → quiz
let U = null, stage = 0;
async function vUnit(id){
 try{U = await unit(id)}catch(e){main.innerHTML = '<p>' + esc(e.message) + '</p>'; return}
 stage = 0; drawUnit();
}
function head(){
 return '<button class="btn ghost small" type="button" data-go="skill-' + esc(U.skill) + '">' + esc(tx('back')) + '</button><h2 style="margin-top:12px">Unit ' + unitNo(U.id) + ': ' + esc(L(U.title)) + '</h2><div class="steps">' + [0, 1, 2].map(i => '<span class="' + (i <= stage ? 'on' : '') + '"></span>').join('') + '</div>';
}
function drawUnit(){
 window.scrollTo(0, 0);
 if(stage === 0) lessonView(); else if(stage === 1) pracView(); else quizView();
}
function lessonView(){
 const H = k => ({si:T.si[k], en:T.en[k]});
 const all = [].concat(U.why ? [{art:'why', h:H('why'), t:U.why}] : [], U.benefit ? [{art:'gain', h:H('benefit'), t:U.benefit}] : [], U.story ? [{h:H('story'), story:U.story}] : [], U.slides,
  U.tips ? [{art:'tip', h:H('tipsH'), pts:U.tips, tipS:true}] : [], U.terms ? [{h:H('terms'), terms:U.terms}] : []);
 const sl = all.map(s => '<div class="slide' + (s.tipS ? ' tip' : '') + '"><h2>' + esc(L(s.h)) + '</h2><div class="art">' + (ART[s.art] || '') + '</div>' + (s.t ? '<p>' + fmt(L(s.t)) + '</p>' : '') + (s.pts ? '<ul>' + s.pts.map(p => '<li>' + fmt(L(p)) + '</li>').join('') + '</ul>' : '') + (s.story ? s.story.map((b, i) => '<div class="frame"><span class="fn">' + (i + 1) + '</span><p>' + fmt(L(b)) + '</p></div>').join('') : '') + (s.terms ? '<dl class="terms">' + s.terms.map(t => '<dt>' + esc(t.term) + '</dt><dd>' + esc(L(t)) + '</dd>').join('') + '</dl>' : '') + (s.widget === 'mekp' ? mekpHTML() : '') + (s.widget === 'lam' ? lamHTML() : '') + '</div>').join('');
 main.innerHTML = head() + '<p style="color:var(--mut);margin:0 0 8px">' + fmt(L(U.intro)) + '<br><small>' + esc(tx('swipe')) + '</small></p><div class="deck" id="deck">' + sl + '</div><div class="dots" id="dots">' + all.map(() => '<i></i>').join('') + '</div><div class="row2"><button class="btn ghost" type="button" id="pv">' + esc(tx('prev')) + '</button><button class="btn" type="button" id="nx">' + esc(tx('nxt')) + '</button></div>';
 const deck = $('#deck'), sls = [...deck.children], dots = [...$('#dots').children]; let cur = 0;
 const mark = () => dots.forEach((d, i) => d.classList.toggle('on', i === cur));
 const io = new IntersectionObserver(es => es.forEach(en => {if(en.isIntersecting){cur = sls.indexOf(en.target); mark(); $('#nx').textContent = cur === sls.length - 1 ? tx('toPrac') : tx('nxt')}}), {root:deck, threshold:.6});
 sls.forEach(s => io.observe(s)); mark();
 const mv = d => {const n = cur + d; if(n >= sls.length){io.disconnect(); stage = 1; drawUnit(); return} if(n < 0) return; sls[n].scrollIntoView({behavior:'smooth', block:'nearest', inline:'center'})};
 $('#pv').onclick = () => mv(-1); $('#nx').onclick = () => mv(1);
 document.onkeydown = e => {if(stage !== 0 || !$('#deck')) return; if(e.key === 'ArrowRight') mv(1); if(e.key === 'ArrowLeft') mv(-1)};
 if($('#mk-kg')) mekpWire(); if($('#lm-a')) lamWire();
}
function mekpHTML(){return '<div><label for="mk-kg">' + esc(tx('resinKg')) + '</label><input id="mk-kg" type="number" min="0" step="0.1" value="2" inputmode="decimal"><label for="mk-p">' + esc(tx('mekp')) + ': <b id="mk-pv">1.5</b>%</label><input id="mk-p" type="range" min="0.5" max="3" step="0.25" value="1.5"><div class="out"><b id="mk-g"></b><div id="mk-w" style="font-size:14px"></div></div></div>'}
function lamHTML(){return '<div><div class="row2"><div><label for="lm-a">' + esc(tx('area')) + '</label><input id="lm-a" type="number" min="0" step="0.5" value="21" inputmode="decimal"></div><div><label for="lm-l">' + esc(tx('layers')) + '</label><input id="lm-l" type="number" min="1" step="1" value="2" inputmode="numeric"></div></div><label for="lm-g">Mat g/m²</label><input id="lm-g" type="number" min="100" step="150" value="450" inputmode="numeric"><div class="out" id="lm-o"></div></div>'}
function lamWire(){
 const f = () => {const a = parseFloat($('#lm-a').value) || 0, l = parseFloat($('#lm-l').value) || 0, g = parseFloat($('#lm-g').value) || 0, mat = a * l * g / 1000, res = mat * 2.5, r1 = v => Math.round(v * 10) / 10;
  $('#lm-o').innerHTML = '<b>' + r1(mat * 1.1) + ' kg</b> mat<br><b>' + r1(res * 1.1) + ' kg</b> resin<br>' + esc(tx('withWaste')) + ' · MEKP 1.5% ≈ ' + r1(res * 1.1 * 15) + ' g · ' + esc(tx('thick')) + ' ≈ ' + r1(l * g / 450) + ' mm'};
 ['#lm-a', '#lm-l', '#lm-g'].forEach(i => $(i).oninput = f); f();
}
function mekpWire(){
 const f = () => {const kg = parseFloat($('#mk-kg').value) || 0, p = parseFloat($('#mk-p').value) || 0, g = kg * 1000 * p / 100;
  $('#mk-pv').textContent = p; $('#mk-g').textContent = (Math.round(g * 10) / 10) + ' g MEKP'; $('#mk-w').textContent = p > 2 ? tx('over') : p < 1 ? tx('under') : tx('inRange')};
 $('#mk-kg').oninput = f; $('#mk-p').oninput = f; f();
}
function pracView(){
 const pr = U.practical, st = P.prac[U.id] || [], lg = P.log[U.id] || [];
 let h = head() + '<div class="card"><h2>' + esc(tx('practical')) + ': ' + esc(L(pr.title)) + '</h2><p class="note">' + pr.min + ' ' + esc(tx('min')) + ' · ' + esc(tx('optional')) + '</p><p class="note">' + esc(tx('optNote')) + '</p>' + (pr.warn ? '<div class="warn">' + fmt(L(pr.warn)) + '</div>' : '') + (pr.art ? '<div class="art">' + ART[pr.art] + '</div>' : '');
 h += pr.steps.map((s, i) => '<label class="chk"><input type="checkbox" id="pc-' + i + '"' + (st[i] ? ' checked' : '') + '><span>' + fmt(L(s)) + '</span></label>').join('');
 if(pr.log) h += '<div class="tbl"><table><thead><tr><th>' + esc(tx('mekp')) + '</th><th>' + esc(tx('temp')) + '</th><th>' + esc(tx('gel')) + '</th></tr></thead><tbody>' + pr.log.map((r, i) => '<tr><td>' + esc(r) + '</td><td><input id="lg-' + i + '-0" type="number" inputmode="decimal" value="' + esc((lg[i] || [])[0] || '') + '"></td><td><input id="lg-' + i + '-1" type="number" inputmode="decimal" value="' + esc((lg[i] || [])[1] || '') + '"></td></tr>').join('') + '</tbody></table></div>';
 h += '</div><div class="row2"><button class="btn ghost" type="button" id="pv">' + esc(tx('prev')) + '</button><button class="btn" type="button" id="nx">' + esc(tx('toQuiz')) + '</button></div><button class="btn ghost" type="button" id="sk2" style="margin-top:8px">' + esc(tx('skipQ')) + '</button>';
 main.innerHTML = h;
 pr.steps.forEach((s, i) => $('#pc-' + i).onchange = e => {const a = P.prac[U.id] || (P.prac[U.id] = []); a[i] = e.target.checked; touchDay(); save()});
 if(pr.log) pr.log.forEach((r, i) => [0, 1].forEach(j => $('#lg-' + i + '-' + j).oninput = e => {const a = P.log[U.id] || (P.log[U.id] = []); a[i] = a[i] || ['', '']; a[i][j] = e.target.value; save()}));
 $('#pv').onclick = () => {stage = 0; drawUnit()}; $('#nx').onclick = $('#sk2').onclick = () => {stage = 2; drawUnit()};
}
function quizView(){
 const Q = U.quiz, got = {};
 main.innerHTML = head() + '<h2>' + esc(tx('quiz')) + '</h2><p class="note">' + esc(tx('pass')) + '</p><div id="qz">' + Q.map((q, i) => '<div class="q" data-i="' + i + '"><b>' + (i + 1) + '. ' + esc(L(q.q)) + '</b><div class="opts">' + q.o.map((o, j) => '<button type="button" data-j="' + j + '">' + esc(L(o)) + '</button>').join('') + '</div><div class="ex"></div></div>').join('') + '</div><div class="res" id="res" hidden></div>' +
  (U.sources && U.sources.length ? '<h3 style="margin-top:20px">' + esc(tx('sources')) + '</h3>' : '') + '<ul class="src">' + (U.sources || []).map(s => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>').join('') + '</ul>';
 $('#qz').onclick = e => {
  const b = e.target.closest('button[data-j]'); if(!b) return;
  const qd = b.closest('.q'), i = +qd.dataset.i; if(i in got) return;
  const r = +b.dataset.j === Q[i].a; got[i] = r; b.classList.add(r ? 'r' : 'w'); if(!r) qd.querySelectorAll('button')[Q[i].a].classList.add('r');
  qd.querySelector('.ex').textContent = (r ? tx('right') : tx('wrong')) + L(Q[i].x);
  if(Object.keys(got).length === Q.length){
   const s = Object.values(got).filter(Boolean).length, ok = s >= Math.ceil(Q.length * .75);
   const rec = P.units[U.id] || (P.units[U.id] = {best:0, done:''});
   rec.best = Math.max(rec.best || 0, s); rec.pct = Math.max(rec.pct || 0, Math.round(s / Q.length * 100)); if(ok && !rec.done) rec.done = today();
   touchDay(); save(); chrome('');
   const res = $('#res'); res.hidden = false;
   res.innerHTML = '<div class="big">' + s + ' / ' + Q.length + '</div><p>' + esc(ok ? tx('passed') : tx('failed')) + '</p><button class="btn" type="button" data-go="' + (ok ? 'today' : 'skills') + '">' + esc(ok ? tx('tabToday') + ' →' : tx('toSkills')) + '</button><button class="btn ghost" type="button" id="ag" style="margin-top:8px">' + esc(tx('again')) + '</button>';
   $('#ag').onclick = quizView; res.scrollIntoView({behavior:'smooth', block:'center'});
  }
 };
}

// ---- settings: language, account, backup
function vSettings(){
 main.innerHTML = '<h1>' + esc(tx('tabSettings')) + '</h1>' +
  '<div class="card"><h3>' + esc(tx('account')) + '</h3><p><b>' + esc(ME ? ME.name : '') + '</b> · ' + esc(ME ? ME.username : '') + '</p>' +
  '<div class="row2"><button class="btn ghost" type="button" id="tsync">' + esc(tx('syncNow')) + '</button><button class="btn ghost" type="button" id="tout">' + esc(tx('signOut')) + '</button></div>' +
  '<p class="msg" id="smsg">' + esc(ls.get(uk('ifa-lastsync'), '') ? tx('saved') + ': ' + new Date(ls.get(uk('ifa-lastsync'), '')).toLocaleString() : '') + '</p></div>' +
  '<div class="card"><h3>' + esc(tx('lang')) + '</h3><div class="row2"><button type="button" class="btn ' + (lang === 'si' ? '' : 'ghost') + '" data-lang="si">සිංහල</button><button type="button" class="btn ' + (lang === 'en' ? '' : 'ghost') + '" data-lang="en">English</button></div></div>' +
  '<div class="card"><h3>' + esc(tx('backup')) + '</h3><textarea id="bk" readonly></textarea><div class="row2" style="margin-top:8px"><button class="btn ghost" type="button" id="bcopy">' + esc(tx('copy')) + '</button><button class="btn ghost" type="button" id="bdl">' + esc(tx('download')) + '</button></div>' +
  '<label for="bin">' + esc(tx('imp')) + '</label><textarea id="bin"></textarea><button class="btn ghost" type="button" id="bimp" style="margin-top:8px">' + esc(tx('import')) + '</button><p class="msg" id="bmsg"></p></div>' +
  '<p class="note">' + esc(tx('notCert')) + '</p>';
 $('#bk').value = JSON.stringify(P);
 const sm = t => $('#smsg').textContent = t;
 $('#tsync').onclick = async () => sm(await sync(false));
 $('#tout').onclick = async () => {clearTimeout(save.t); await sync(true); try{await CL().signOut()}catch(e){}};
 $('#bcopy').onclick = async () => {try{await navigator.clipboard.writeText($('#bk').value); $('#bmsg').textContent = tx('copied')}catch(e){$('#bk').select()}};
 $('#bdl').onclick = () => {const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('#bk').value], {type:'application/json'})); a.download = 'ifiber-academy-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove()};
 $('#bimp').onclick = () => {try{const o = JSON.parse($('#bin').value); if(!o || typeof o.units !== 'object') throw 0; merge(o); save(); $('#bmsg').textContent = tx('imported'); $('#bk').value = JSON.stringify(P)}catch(e){$('#bmsg').textContent = tx('badJson')}};
}

// ---- sign in
const loginErr = e => {const c = String(e && e.code || ''); return /network/.test(c) ? tx('netErr') : /invalid|wrong-password|user-not-found|too-many/.test(c) ? tx('badLogin') : tx('badLogin') + ' (' + c + ')'};
function vLogin(msg){
 document.documentElement.lang = lang; document.body.classList.add('out');
 $('#lang').textContent = lang === 'si' ? 'EN' : 'සිං'; $('#streak').textContent = '';
 main.innerHTML = '<form class="login" id="lf" novalidate><svg viewBox="0 0 120 120" width="96" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="var(--acs)"/><rect x="32" y="44" width="56" height="46" rx="10" fill="#e2702a"/><rect x="44" y="24" width="32" height="30" rx="16" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="60" cy="64" r="7" fill="#fff"/><rect x="57" y="66" width="6" height="13" rx="3" fill="#fff"/></svg>' +
  '<h1>' + esc(tx('signInH')) + '</h1><p class="note">' + esc(tx('signInSub')) + '</p>' +
  '<label for="lu">' + esc(tx('user')) + '</label><input id="lu" autocomplete="username" autocapitalize="none" spellcheck="false" required>' +
  '<label for="lp">' + esc(tx('pass')) + '</label><input id="lp" type="password" autocomplete="current-password" required>' +
  '<button class="btn" type="submit" id="lb" style="margin-top:14px">' + esc(tx('signIn')) + '</button><p class="msg" id="lm" role="alert">' + esc(msg || '') + '</p></form>';
 $('#lf').onsubmit = async e => {
  e.preventDefault(); const u = $('#lu').value.trim(), pw = $('#lp').value; if(!u || !pw) return;
  if(!CL()) {$('#lm').textContent = tx('noCloud'); return}
  $('#lb').disabled = true; $('#lm').textContent = tx('signing');
  try{await CL().signIn(u, pw)}catch(err){$('#lm').textContent = loginErr(err); $('#lb').disabled = false}
 };
}
async function onUser(u){
 clearTimeout(save.t); ME = u;
 if(!u){P = fresh(); PK = ''; vLogin(); return}
 document.body.classList.remove('out');
 PK = 'ifa-progress:' + u.uid;
 P = Object.assign(fresh(), ls.get(PK, null) || {});
 // progress saved on this phone before logins existed goes to the first account that signs in here
 const old = ls.get('ifa-progress', null);
 if(old && old.units){merge(old); ls.set('ifa-progress-premigrate', old); ls.del('ifa-progress'); ls.set(PK, P)}
 ls.del('ifa-token'); ls.del('ifa-gist');
 const isOwner = u.role === 'superuser';
 document.body.classList.toggle('owner', isOwner);
 HIDE = ((await CL().config()).hiddenSkills || []);
 SK = isOwner ? ALL : Object.assign({}, ALL, {skills: ALL.skills.filter(s => !HIDE.includes(s.id))});
 route(); sync(true);
}
function merge(o){
 for(const [id, r] of Object.entries(o.units || {})){const m = P.units[id] || (P.units[id] = {best:0, done:''}); m.best = Math.max(m.best || 0, r.best || 0); if(r.pct) m.pct = Math.max(m.pct || 0, r.pct); if(r.done && (!m.done || r.done < m.done)) m.done = r.done}
 for(const [id, a] of Object.entries(o.prac || {})){const m = P.prac[id] || (P.prac[id] = []); a.forEach((v, i) => m[i] = !!(m[i] || v))}
 for(const [id, a] of Object.entries(o.log || {})) if(!P.log[id] || !P.log[id].some(r => r && (r[0] || r[1]))) P.log[id] = a;
 P.days = [...new Set([...(P.days || []), ...(o.days || [])])].sort();
 for(const [id, dt] of Object.entries(o.skipped || {})){P.skipped = P.skipped || {}; if(!P.skipped[id] || dt > P.skipped[id]) P.skipped[id] = dt}
}
let syncing = false;
async function sync(quiet){
 if(!ME || !CL()) return '';
 if(syncing){clearTimeout(save.t); save.t = setTimeout(() => sync(true), 3000); return ''}
 syncing = true;
 try{
  const c = await CL().load(); if(c && c.units) merge(c);
  P.updatedAt = new Date().toISOString(); ls.set(PK, P);
  await CL().save(P); ls.set(uk('ifa-lastsync'), new Date().toISOString());
  if(!quiet) route();
  return tx('saved');
 }catch(e){
  if(String(e && e.code).includes('permission')) return tx('noAccess');
  clearTimeout(save.t); save.t = setTimeout(() => sync(true), 60000);
  return tx('saveFail');
 }
 finally{syncing = false}
}

// ---- team (owner only)
async function vTeam(){
 if(!ME || ME.role !== 'superuser') return go('today');
 main.innerHTML = '<h1>' + esc(tx('team')) + '</h1><p class="note">' + esc(tx('teamSub')) + '</p><p class="load">Loading…</p>';
 let rows = [];
 try{rows = await CL().team()}catch(e){main.innerHTML = '<h1>' + esc(tx('team')) + '</h1><p class="msg">' + esc(tx('saveFail')) + '</p>'; return}
 if(location.hash !== '#team') return;
 const mine = rows.find(r => r.uid === ME.uid); if(mine) mine.p = P; else rows.unshift({uid: ME.uid, name: ME.name, username: ME.username, p: P});
 const cols = ['#e2702a', '#2457c5', '#1d7a4c', '#8a3ffc', '#b3343a'];
 const done = (p, s) => s.units.filter(u => p && p.units && p.units[u.id] && p.units[u.id].done).length;
 const stat = p => {const all = ALL.skills.flatMap(s => s.units), d = all.filter(u => p && p.units && p.units[u.id] && p.units[u.id].done);
  const sc = d.map(u => p.units[u.id].pct || Math.round((p.units[u.id].best || 0) / 4 * 100));
  return {pct: Math.round(d.length / all.length * 100), quiz: sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : null, last: p && p.days && p.days.length ? p.days[p.days.length - 1] : ''}};
 let h = '<h1>' + esc(tx('team')) + '</h1><p class="note">' + esc(tx('teamSub')) + '</p><div class="tm">';
 h += rows.map((r, i) => {const t = stat(r.p); return '<div class="card tmc"><span class="av" style="background:' + cols[i % cols.length] + '">' + esc((r.name || '?')[0]) + '</span><div><b>' + esc(r.name) + '</b><div class="big2">' + t.pct + '%</div><small>' + esc(tx('quizAvg')) + ': ' + (t.quiz == null ? '–' : t.quiz + '%') + '<br>' + esc(tx('lastDay')) + ': ' + esc(t.last || tx('never')) + '</small></div></div>'}).join('') + '</div>';
 h += '<div class="card"><div class="leg">' + rows.map((r, i) => '<span style="--c:' + cols[i % cols.length] + '">' + esc(r.name) + '</span>').join('') + '</div>' +
  ALL.skills.map(s => '<div class="cmp"><span>' + esc(L(s.title)) + (HIDE.includes(s.id) ? ' · <small>' + esc(tx('hidden')) + '</small>' : '') + '</span><span>' + rows.map((r, i) => {const q = Math.round(done(r.p, s) / s.units.length * 100); return '<span class="tr"><i style="width:' + q + '%;background:' + cols[i % cols.length] + '"></i></span>'}).join('') + '</span><span class="n2">' + rows.map(r => done(r.p, s) + '/' + s.units.length).join('<br>') + '</span></div>').join('') + '</div>';
 h += '<div class="card"><h3>' + esc(tx('hideH')) + '</h3><p class="note">' + esc(tx('hideSub')) + '</p>' + ALL.skills.map(s => '<label class="chk"><input type="checkbox" value="' + esc(s.id) + '"' + (HIDE.includes(s.id) ? ' checked' : '') + '> ' + esc(L(s.title)) + '</label>').join('') +
  '<button class="btn" type="button" id="hs" style="margin-top:10px">' + esc(tx('saveHide')) + '</button><p class="msg" id="hm"></p></div>';
 main.innerHTML = h;
 $('#hs').onclick = async () => {const v = [...main.querySelectorAll('.chk input:checked')].map(x => x.value);
  try{await CL().setConfig({hiddenSkills: v}); HIDE = v; $('#hm').textContent = tx('saved'); setTimeout(vTeam, 600)}catch(e){$('#hm').textContent = tx('saveFail')}};
}

// ---- routing
function go(h){if(location.hash === '#' + h) route(); else location.hash = h}
function route(){
 if(!SK || !ME) return;
 const h = (location.hash || '#today').slice(1);
 document.onkeydown = null;
 if(h.startsWith('unit-')){chrome(''); vUnit(h.slice(5))}
 else if(h.startsWith('skill-')){chrome('skills'); vSkill(h.slice(6))}
 else if(h === 'skills'){chrome('skills'); vSkills()}
 else if(h === 'settings'){chrome('settings'); vSettings()}
 else if(h === 'team'){chrome('team'); vTeam()}
 else {chrome('today'); vToday()}
 window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
 const g = e.target.closest('[data-go]'); if(g){go(g.dataset.go); return}
 const t = e.target.closest('[data-tab]'); if(t){go(t.dataset.tab); return}
 const l = e.target.closest('[data-lang]'); if(l){lang = l.dataset.lang; ls.set('ifa-lang', lang); route()}
});
$('#lang').addEventListener('click', () => {lang = lang === 'si' ? 'en' : 'si'; ls.set('ifa-lang', lang); if(!ME){const u = $('#lu') && $('#lu').value; vLogin(); if(u) $('#lu').value = u} else if(U && location.hash.startsWith('#unit-')){chrome(''); drawUnit()} else route()});
addEventListener('hashchange', route);
function boot(){if(boot.on) return; boot.on = true; CL().onUser(u => onUser(u).catch(e => {main.innerHTML = '<p class="msg">' + esc(tx('noCloud')) + '</p>'}))}
getJSON('data/skills.json').then(d => {ALL = d;
 if(CL()) boot(); else {addEventListener('ifa-cloud', boot); setTimeout(() => {if(!CL()) vLogin(tx('noCloud'))}, 15000)}
}).catch(e => {main.innerHTML = '<p>' + esc(e.message) + '</p>'});
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
