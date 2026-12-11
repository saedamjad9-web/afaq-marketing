if(window.top!==window.self){document.documentElement.innerHTML='';throw new Error('framed')}
const OK_EXT={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm','video/x-m4v':'m4v'};
const LINK_HOSTS=/(^|\.)(facebook\.com|fb\.com|instagram\.com|linkedin\.com|google\.com|aspfedu\.com|anwarshaqar\.com|supabase\.co|github\.io)$/i;
const safeHref=u=>{u=String(u??'').trim();if(/^#[\w-]*$/.test(u))return u;try{const x=new URL(u);if(x.protocol==='https:'&&LINK_HOSTS.test(x.hostname))return x.href}catch(e){}return '#'};
/* مركز تسويق آفاق — standalone build (Supabase). Generated from the artifact source;
   data access goes through js/sbdb.js, login through Supabase Auth (magic link). */
(function(){
const PL={fb:['فيسبوك','var(--fb)'],ig:['إنستغرام','var(--ig)'],li:['لينكد إن','var(--li)'],fbig:['فيسبوك + إنستغرام','var(--gold)'],gbp:['جوجل','#1a73e8'],anwar:['فيسبوك د. أنور','#6b5ba8']};
const STL={idea:'فكرة',ready:'جاهز للنشر',pub:'منشور'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=Number(v);return Number.isFinite(n)?n:0};
const fmt=v=>(v===''||v==null)?'—':num(v).toLocaleString('ar-EG');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const $=id=>document.getElementById(id);
const S={posts:[],comments:[],tasks:[],followers:[],agents:[],activity:[],reports:[],approvals:[],kpis:[],leads:[]};
const PROG={nabd:'نبض الأداء المدرسي',itp:'جواز المعلم الدولي ITP',tas:'تهيئة المدارس للتصنيف',speakup:'Speak Up',book:'كتاب «هندسة النتائج»',other:'عام / غيره'};
const PROGK={nabd:/نبض|nabd/i,itp:/ITP|جواز/i,tas:/تصنيف|tas/i,speakup:/speak ?up/i,book:/كتاب|book/i};
const progOf=p=>p.program&&PROG[p.program]?p.program:(Object.keys(PROGK).find(k=>PROGK[k].test((p._id||'')+' '+(p.title||'')))||'other');
const SRC={whatsapp:'واتساب',fb:'فيسبوك',ig:'إنستغرام',li:'لينكد إن',gbp:'جوجل',web:'موقع التسجيل',call:'اتصال',referral:'توصية',other:'غيره'};
const LST={new:'جديد',contacted:'تم التواصل',meeting:'اجتماع / عرض',won:'تعاقد',lost:'ما زبط'};
const dAdd=(d,n)=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const pct=(a,b)=>b?(a?((a/b*100).toFixed(a/b<.1?1:0)+'%'):'0%'):'—';
const dAr=d=>d?new Date(d+'T00:00:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long'}):'';
function win(){const v=($('fWin')||{}).value||'7';const to=today();const from=v==='all'?'0000-00-00':dAdd(to,-(num(v)-1));return {v,from,to}}
function stats(from,to){
  const pub=S.posts.filter(p=>p.status==='pub'&&p.date>=from&&p.date<=to);
  const views=pub.reduce((a,p)=>a+num(p.views),0),clicks=pub.reduce((a,p)=>a+num(p.clicks),0);
  const L=S.leads.filter(l=>l.date>=from&&l.date<=to);
  const reached=L.filter(l=>['contacted','meeting','won'].includes(l.status)).length,won=L.filter(l=>l.status==='won').length;
  return {pub,views,clicks,leads:L.length,reached,won}}
let rpSel='manager';
const AST={idle:'جاهز',working:'شغّال',review:'بانتظار موافقتك',blocked:'واقف',done:'خلّص'};
const AORD=['manager','fb','ig','li','seo','content','video','community','analyst','ads','conversion','audit'];
const ago=iso=>{const t=Date.parse(iso);if(!t)return '';const m=Math.round((Date.now()-t)/60000);return m<1?'هلأ':m<60?('قبل '+m+' د'):m<1440?('قبل '+Math.round(m/60)+' س'):new Date(t).toLocaleDateString('ar-EG')};
let db=null, sb=null, ME={role:null,name:'',email:''};
const ROLE_AR={owner:'مالك — صلاحية الموافقة',publisher:'موظفة النشر',viewer:'مشاهدة فقط'};
const PUBCOL=['posts','comments','kpis','followers','leads','tasks'];
const canEdit=col=>ME.role==='owner'||(ME.role==='publisher'&&PUBCOL.includes(col));
const deny=()=>toast('ما عندك صلاحية لهالخطوة');
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const pf=p=>{const x=PL[p]||[p||'—','var(--mute)'];return `<span class="pf" style="background:${x[1]}">${esc(x[0])}</span>`};

function renderTop(){
  const t=today(),w=stats(dAdd(t,-6),t),pw=stats(dAdd(t,-13),dAdd(t,-7));
  const open=S.comments.filter(c=>c.status!=='posted'),tasks=S.tasks.filter(x=>!x.done);
  $('tcC').textContent=open.length;$('tcT').textContent=tasks.length;
  const openLeads=S.leads.filter(l=>!['won','lost'].includes(l.status));$('tcL').textContent=openLeads.length;
  const range=`${dAr(dAdd(t,-6))} – ${dAr(t)}`;
  if(!S.leads.length){$('finding').innerHTML='طلبات التسجيل هالأسبوع: <span style="color:#ff8a8a">مش مسجّلة</span>';
    $('findingSub').textContent=`${fmt(w.views)} مشاهدة ← ${fmt(w.clicks)} ${w.clicks>2&&w.clicks<11?'نقرات':'نقرة'} ← ؟ طلب`}
  else{$('finding').textContent=`هالأسبوع: ${fmt(w.leads)} ${w.leads===1?'طلب تسجيل':'طلبات تسجيل'}`+` (الأسبوع الماضي ${fmt(pw.leads)})`;
    $('findingSub').textContent=`${fmt(w.views)} مشاهدة ← ${fmt(w.clicks)} ${w.clicks>2&&w.clicks<11?'نقرات':'نقرة'} ← ${fmt(w.leads)} طلب ← ${fmt(w.won)} تعاقد.`}
}
function renderPosts(){
  const fp=$('fPlat').value, fs=$('fStat').value;
  const rows=S.posts.filter(p=>(!fp||p.platform===fp)&&(!fs||p.status===fs)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('tPosts').innerHTML=rows.length?rows.map(p=>`<tr><td class="n">${esc(p.date)}</td><td>${pf(p.platform)}</td><td><b>${esc(p.title)}</b>${p.type?` <span style="color:var(--mute)">· ${esc(p.type)}</span>`:''}${p.notes?`<div style="color:var(--mute);font-size:13px">${esc(p.notes)}</div>`:''}</td><td><span class="st ${esc(p.status)}">${esc(STL[p.status]||p.status)}</span></td><td class="n">${fmt(p.views)}</td><td class="n">${fmt(p.interactions)}</td><td class="n">${fmt(p.comments)}</td><td class="n">${fmt(p.clicks)}</td><td class="n">${p.clicks===''||p.clicks==null?'—':pct(num(p.clicks),num(p.views))}</td><td><button class="ghost" data-edit="post" data-id="${esc(p._id)}">تعديل</button></td></tr>`).join(''):`<tr><td colspan="10"><div class="empty">ما في منشورات بهالفلتر.</div></td></tr>`;
}
function renderComments(){
  const f=$('fCm').value;
  const list=S.comments.filter(c=>f==='open'?c.status!=='posted':(!f||c.status===f)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('cComments').innerHTML=list.length?list.map(c=>`<article class="cm ${c.status==='posted'?'posted':''}"><div class="row" style="justify-content:space-between"><span class="who">${esc(c.author)}</span>${pf(c.platform)}</div><div class="meta">${esc(c.date)}${c.post?' · على: '+esc(c.post):''}</div><blockquote>${esc(c.text)}</blockquote><label for="r-${esc(c._id)}">الرد المقترح</label><textarea id="r-${esc(c._id)}" data-reply="${esc(c._id)}" ${canEdit('comments')?'':'readonly'}>${esc(c.reply)}</textarea><div class="acts">${c.status==='posted'?'<span class="st pub">تم الرد</span>':c.status==='approved'?'<span class="st ready">موافق عليه</span><button data-cs="posted" data-id="'+esc(c._id)+'">تم النشر</button>':'<button class="pri" data-cs="approved" data-id="'+esc(c._id)+'">موافقة</button>'}<button data-copy="${esc(c._id)}">نسخ الرد</button><button class="ghost" data-edit="comment" data-id="${esc(c._id)}">تعديل</button></div></article>`).join(''):'<div class="empty">ما في تعليقات بانتظار الرد. 👌</div>'.replace(' 👌','');
}
function kpiAuto(k){const t=today(),w=stats(dAdd(t,-6),t),l=String(k.label||'');if(/نقرات/.test(l))return w.clicks;if(/طلبات التسجيل/.test(l))return S.leads.length?w.leads:null;return null}
function renderKpis(){const el=$('tKpi');if(!el)return;const l=[...S.kpis].sort((a,b)=>num(a.order)-num(b.order));
  el.innerHTML=l.length?l.map(k=>{const has=k.actual!==''&&k.actual!=null;const ok=has&&k.target!==''&&(k.lower?num(k.actual)<=num(k.target):num(k.actual)>=num(k.target));
  const au=kpiAuto(k);
  return `<tr><td data-l="المؤشر"><b>${esc(k.label)}</b>${k.note?`<div style="color:var(--mute);font-size:12px">${esc(k.note)}</div>`:''}</td><td data-l="الأساس">${esc(k.baseline||'—')}</td><td data-l="الهدف"><b>${esc(k.targetText||k.target)}</b></td><td data-l="آخر قراءة"><input data-kpi="${esc(k._id)}" value="${esc(has?k.actual:'')}" placeholder="الأحد" inputmode="decimal" ${canEdit('kpis')?'':'readonly disabled'} style="max-width:110px" aria-label="القراءة الفعلية"> ${esc(k.unit||'')}${au!=null?`<div style="color:var(--goldd);font-size:12px;font-weight:800">محسوب آخر 7 أيام: ${fmt(au)}</div>`:''}${k.readAt?`<div style="color:var(--mute);font-size:11px">آخر قراءة ${esc(ago(k.readAt))}</div>`:''}</td><td data-l="الحالة">${has?(ok?'<span class="pill done">محقق</span>':'<span class="pill review">تحت الهدف</span>'):'<span class="pill idle">بانتظار القراءة</span>'}</td></tr>`}).join(''):'<tr><td colspan="5"><div class="empty">ما في أهداف.</div></td></tr>'}
document.addEventListener('change',async e=>{const el=e.target;if(el.dataset&&el.dataset.kpi&&db){if(!canEdit('kpis')){deny();return}try{await db.collection('kpis').doc(el.dataset.kpi).update({actual:el.value.trim()===''?'':num(el.value),readAt:new Date().toISOString()});toast('انحفظت القراءة')}catch(err){toast('ما انحفظ')}}});
function renderFollowers(){
  const rows=[...S.followers].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('tFollow').innerHTML=rows.length?rows.map(r=>`<tr><td class="n">${esc(r.date)}</td><td class="n">${fmt(r.fb)}</td><td class="n">${fmt(r.ig)}</td><td class="n">${fmt(r.li)}</td><td>${esc(r.note)}</td><td><button class="ghost" data-edit="follower" data-id="${esc(r._id)}">تعديل</button></td></tr>`).join(''):`<tr><td colspan="6"><div class="empty">سجّل أول قراءة للمتابعين.</div></td></tr>`;
}
function renderTasks(){
  const f=$('fTk').value, po={high:0,mid:1,low:2};
  const list=S.tasks.filter(t=>f==='open'?!t.done:f==='done'?t.done:true).sort((a,b)=>(a.done-b.done)||((po[a.prio]??1)-(po[b.prio]??1)));
  $('lTasks').innerHTML=list.length?list.map(t=>`<div class="tk ${t.done?'done':''}"><input type="checkbox" aria-label="منجزة" data-tk="${esc(t._id)}" ${t.done?'checked':''} ${canEdit('tasks')?'':'disabled'}><div><div class="tt">${t.prio==='high'?'<span class="st ready" style="margin-inline-end:6px">عاجل</span>':''}${t.kind==='request'?'<span class="st idea" style="margin-inline-end:6px">📝 طلب سائد</span>':''}${t.due&&!t.done&&t.due<today()?'<span class="st" style="color:#c23;margin-inline-end:6px">متأخر</span>':''}${esc(t.title)}</div><div class="tm">${[t.agent&&('الوكيل: '+esc((S.agents.find(x=>x._id===t.agent)||{}).name||t.agent)),t.owner&&('المسؤول: '+esc(t.owner)),t.due&&('الموعد: '+esc(t.due)),t.notes&&esc(t.notes)].filter(Boolean).join(' · ')}</div></div><button class="ghost" data-edit="task" data-id="${esc(t._id)}">تعديل</button></div>`).join(''):'<div class="empty">ما في مهام هون.</div>';
}
function renderAgents(){
  const nm={owner:'سائد',publisher:'موظفة النشر'};S.agents.forEach(a=>nm[a._id]=(a.person?a.person+' ('+(a.title||a.name)+')':a.name));
  const list=[...S.agents].sort((a,b)=>(AORD.indexOf(a._id)+99*(AORD.indexOf(a._id)<0))-(AORD.indexOf(b._id)+99*(AORD.indexOf(b._id)<0)));
  const open=S.tasks.filter(t=>!t.done);
  $('tcA').textContent=S.agents.filter(a=>a.status==='working').length;
  $('lAgents').innerHTML=list.length?list.map(a=>{const pa0=S.approvals.filter(x=>x.agent===a._id&&x.status==='pending').length;let st=AST[a.status]?a.status:'idle';if(st==='review'&&!pa0)st='idle';const n=open.filter(t=>t.agent===a._id).length;const pr=Math.max(0,Math.min(100,num(a.progress)));
    const du=Array.isArray(a.duties)?a.duties:[];const pa=S.approvals.filter(x=>x.agent===a._id&&x.status==='pending').length;
    return `<article class="ag ${a._id==='manager'?'mgr':''}" id="card-${esc(a._id)}"><div class="ah"><span class="an">${esc(a.person||a.name)}</span><span class="pill ${st}">${AST[st]}</span></div><div class="ar"><b>${esc(a.title||a.name)}</b></div>${du.length?'<ul>'+du.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul>':`<div class="ar">${esc(a.role)}</div>`}${pa?`<div class="ap-p">طلبات موافقة منه: ${pa}</div>`:''}<div class="at">${a.task?('<b>الآن:</b> '+esc(a.task)):'<span style="color:var(--mute)">ما في مهمة حالياً</span>'}</div>${st==='working'||st==='review'?`<div class="bar" role="progressbar" aria-valuenow="${pr}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pr}%"></i></div>`:''}<div class="au">${n?('مهام مفتوحة: '+n+' · '):''}${esc(ago(a.updatedAt))}</div></article>`}).join(''):'<div class="empty">الفريق لسا ما انضاف.</div>';
  const fe=[...S.activity].sort((a,b)=>String(b.at).localeCompare(String(a.at))).slice(0,80);
  $('lFeed').innerHTML=fe.length?fe.map(x=>`<div class="fe ${esc(x.kind)}"><span class="dot"></span><div><div><span class="fw">${esc(nm[x.agent]||x.agent)}</span> — ${esc(x.text)}</div><div class="ft">${esc(ago(x.at))}</div></div></div>`).join(''):'<div class="empty">ما في نشاط لسا.</div>';
}
setInterval(()=>{if(S.agents.length)renderAgents()},60000);
function mdInline(t){return t.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>')}
function md(src){
  const L=esc(src).split('\n');let h='',i=0;
  while(i<L.length){let l=L[i];
    if(/^```/.test(l)){let b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;h+='<pre><code>'+b.join('\n')+'</code></pre>';continue}
    let m;
    if(m=l.match(/^(#{1,4})\s+(.*)/)){const n=Math.min(m[1].length,3);h+=`<h${n}>${mdInline(m[2])}</h${n}>`;i++;continue}
    if(/^\s*(---|\*\*\*)\s*$/.test(l)){h+='<hr>';i++;continue}
    if(/^\|/.test(l)){const rows=[];while(i<L.length&&/^\|/.test(L[i]))rows.push(L[i++]);
      const cells=r=>r.replace(/^\||\|\s*$/g,'').split('|').map(c=>mdInline(c.trim()));
      const body=rows.filter((r,k)=>!(k===1&&/^\|[\s:|-]+$/.test(r)));
      h+='<table><thead><tr>'+cells(body[0]).map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+body.slice(1).map(r=>'<tr>'+cells(r).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';continue}
    if(/^&gt;\s?/.test(l)){let b=[];while(i<L.length&&/^&gt;\s?/.test(L[i]))b.push(L[i++].replace(/^&gt;\s?/,''));h+='<blockquote>'+mdInline(b.join('<br>'))+'</blockquote>';continue}
    if(/^\s*([-*]|\d+[.)])\s+/.test(l)){const ol=/^\s*\d/.test(l);let b=[];while(i<L.length&&/^\s*([-*]|\d+[.)])\s+/.test(L[i]))b.push(L[i++].replace(/^\s*([-*]|\d+[.)])\s+/,''));h+=(ol?'<ol>':'<ul>')+b.map(x=>'<li>'+mdInline(x)+'</li>').join('')+(ol?'</ol>':'</ul>');continue}
    if(!l.trim()){i++;continue}
    let b=[];while(i<L.length&&L[i].trim()&&!/^(#|\||```|&gt;|\s*([-*]|\d+[.)])\s)/.test(L[i]))b.push(L[i++]);
    if(!b.length){b.push(L[i++])}
    h+='<p>'+mdInline(b.join('<br>'))+'</p>'}
  return h}
async function loadReportText(f){
  if(typeof sb!=='undefined'&&sb&&sb.storage){try{const {data,error}=await sb.storage.from('reports').download(f+'.md');if(!error&&data)return await data.text()}catch(e){}}
  throw 0}
const RPF=['manager','dev','privacy','fb','ig','li','seo2','content','video','community','analyst','seo','ads','adsroi','conversion','audit'];const RPA={seo2:'seo'};const RPN={dev:'📨 رسالة المطوّر (هالة)',privacy:'🔒 سياسة الخصوصية — مسودة (دانا)',adsroi:'📊 دراسة جدوى الإعلانات (يزن)'};const rpCache={};
function renderReports(){
  const nm={};S.agents.forEach(a=>nm[a._id]=(a.person?a.person+' · ':'')+(a.title||a.name));
  const ids=new Set(S.reports.map(r=>r._id));const files=RPF.filter(id=>!ids.has(id)&&(id!=='audit'||S.agents.some(a=>a._id==='audit'&&a.status==='review'))).map(id=>({_id:id,file:'reports/'+id+'.md'}));
  const list=[...S.reports,...files];list.forEach(r=>{if(RPA[r._id])nm[r._id]=(nm[RPA[r._id]]||r._id)+' (2)';if(RPN[r._id])nm[r._id]=RPN[r._id]});const _l=list.sort((a,b)=>(AORD.indexOf(a._id)+99*(AORD.indexOf(a._id)<0))-(AORD.indexOf(b._id)+99*(AORD.indexOf(b._id)<0)));
  $('tcR').textContent=list.length;
  if(list.length&&!list.find(r=>r._id===rpSel))rpSel=list[0]._id;
  $('lRp').innerHTML=list.map(r=>`<button data-rp="${esc(r._id)}" aria-pressed="${r._id===rpSel}">${esc(nm[r._id]||r.title||r._id)}</button>`).join('');
  const r=list.find(x=>x._id===rpSel);
  if(!r){$('rpBody').innerHTML='<div class="empty">لسا ما في تسليمات.</div>';return}
  if(r.md!=null){$('rpBody').innerHTML=md(r.md);return}
  if(rpCache[r._id]!=null){$('rpBody').innerHTML=md(rpCache[r._id]);return}
  $('rpBody').innerHTML='<div class="empty">عم يحمّل…</div>';
  loadReportText(r._id).then(t=>{rpCache[r._id]=t;if(rpSel===r._id)$('rpBody').innerHTML=md(t)}).catch(()=>{if(rpSel===r._id)$('rpBody').innerHTML='<div class="empty">ما قدرت أحمّل هالتسليم.</div>'});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rp]');if(b){rpSel=b.dataset.rp;renderReports();$('rpBody').scrollIntoView({block:'start',behavior:'smooth'})}});
const renderAll=()=>{renderLeads();renderPerf();renderHome();renderPreview();renderAgents();renderReports();renderApprovals();renderTop();renderPosts();renderComments();renderFollowers();renderTasks()};

/* forms */
const F={
 post:{col:'posts',title:'منشور',fields:[['title','العنوان','text',1],['date','التاريخ','date'],['platform','المنصة','sel',0,PL],['status','الحالة','sel',0,STL],['type','النوع (ريلز/صورة/ستوري)','text'],['views','مشاهدات','number'],['interactions','تفاعلات','number'],['comments','تعليقات','number'],['clicks','نقرات على الرابط','number'],['notes','ملاحظات','text',1]],def:()=>({date:today(),platform:'fbig',status:'idea'})},
 comment:{col:'comments',title:'تعليق',fields:[['author','صاحب التعليق','text'],['platform','المنصة','sel',0,PL],['post','على أي منشور','text',1],['text','نص التعليق','area',1],['reply','الرد المقترح','area',1],['date','التاريخ','date'],['status','الحالة','sel',0,{new:'جديد',approved:'موافق عليه',posted:'تم الرد'}]],def:()=>({date:today(),platform:'fbig',status:'new'})},
 follower:{col:'followers',title:'قراءة متابعين',fields:[['date','التاريخ','date'],['fb','فيسبوك','number'],['ig','إنستغرام','number'],['li','لينكد إن','number'],['note','ملاحظة','text',1]],def:()=>({date:today()})},
 lead:{col:'leads',title:'طلب تسجيل',fields:[['date','التاريخ','date'],['status','الحالة','sel',0,LST],['name','الاسم','text'],['school','المدرسة','text'],['role','الصفة (مالك / مدير / معلم)','text'],['phone','رقم التواصل','text'],['program','البرنامج','sel',0,PROG],['source','من وين إجا','sel',0,SRC],['next','موعد المتابعة الجاية','date'],['owner','مين بيتابع','text'],['notes','ملاحظات (شو صار بآخر تواصل)','area',1]],def:()=>({date:today(),status:'new',source:'whatsapp',program:'nabd'})},
 task:{col:'tasks',title:'مهمة',fields:[['title','المهمة','text',1],['owner','المسؤول','text'],['agent','الوكيل','sel',0,{'':'—',claude:'Claude (نشر وتنفيذ)',dev:'المطوّر',hr:'متابعة التأخير (HR)',manager:'مدير التسويق',content:'كاتب المحتوى',video:'منتج الفيديو',community:'مدير المجتمع',analyst:'محلل الأداء',seo:'جوجل والبحث',ads:'الإعلانات',conversion:'التسجيل والتحويل',fb:'أخصائي فيسبوك',ig:'أخصائية إنستغرام',li:'أخصائي لينكد إن',audit:'المدقق'}],['due','الموعد','date'],['prio','الأولوية','sel',0,{high:'عاجل',mid:'عادي',low:'لاحقاً'}],['notes','ملاحظات','area',1]],def:()=>({prio:'mid',done:false})}
};
function openForm(kind,id){
  const cfg=F[kind], cur=id?S[cfg.col].find(x=>x._id===id):cfg.def();
  if(!canEdit(cfg.col)){deny();return}
  if(!cur)return;
  const fld=([k,l,t,wide,opts])=>{const v=cur[k]??'';let h;
    if(t==='sel')h=`<select name="${k}">${Object.entries(opts).map(([o,lab])=>`<option value="${esc(o)}" ${o===v?'selected':''}>${esc(Array.isArray(lab)?lab[0]:lab)}</option>`).join('')}</select>`;
    else if(t==='area')h=`<textarea name="${k}">${esc(v)}</textarea>`;
    else h=`<input name="${k}" type="${t}" ${t==='number'?'inputmode="numeric" min="0"':''} value="${esc(v)}">`;
    return `<label style="${wide?'grid-column:1/-1':''}">${esc(l)}${h}</label>`};
  $('frm').innerHTML=`<h3>${id?'تعديل':'إضافة'} ${esc(cfg.title)}</h3><div class="fg">${cfg.fields.map(fld).join('')}</div><div class="dacts"><div class="row"><button class="pri" value="save">حفظ</button><button value="cancel" formnovalidate>إلغاء</button></div>${id?'<button value="del" class="ghost" style="color:var(--warn)">حذف</button>':''}</div>`;
  const dlg=$('dlg');dlg.returnValue='';dlg.showModal();
  dlg.onclose=async()=>{const act=dlg.returnValue;if(act!=='save'&&act!=='del')return;
    if(!db){toast('الحفظ غير متاح هلأ');return}
    try{const ref=id?db.collection(cfg.col).doc(id):db.collection(cfg.col).doc();
      if(act==='del'){await ref.delete();toast('انحذف');return}
      const data={};new FormData($('frm')).forEach((v,k)=>{const f=cfg.fields.find(x=>x[0]===k);data[k]=f&&f[2]==='number'?(v===''?'':num(v)):String(v).trim()});
      if(kind==='task')data.done=!!cur.done;
      await ref.set(data);toast('انحفظ')}catch(e){toast('ما انحفظ: '+(e&&e.code||'خطأ'))}};
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.new){openForm(b.dataset.new)}
  else if(b.dataset.edit){openForm(b.dataset.edit,b.dataset.id)}
  else if(b.dataset.cs){const id=b.dataset.id,c=S.comments.find(x=>x._id===id);if(!c||!db)return;if(!canEdit('comments')){deny();return}
    const ta=document.querySelector(`[data-reply="${CSS.escape(id)}"]`);
    try{await db.collection('comments').doc(id).update({status:b.dataset.cs,reply:ta?ta.value:c.reply});toast(b.dataset.cs==='approved'?'وافقت على الرد':'تعلّم «تم الرد»')}catch(err){toast('ما انحفظ')}}
  else if(b.dataset.copy){const ta=document.querySelector(`[data-reply="${CSS.escape(b.dataset.copy)}"]`);try{await navigator.clipboard.writeText(ta?ta.value:'');toast('انسخ الرد')}catch(err){toast('النسخ مش مسموح هون')}}
});
document.addEventListener('change',async e=>{
  const el=e.target;
  if(el.dataset.tk&&db){if(!canEdit('tasks')){deny();el.checked=!el.checked;return}try{await db.collection('tasks').doc(el.dataset.tk).update({done:el.checked,doneAt:el.checked?new Date().toISOString():''})}catch(err){toast('ما انحفظ');el.checked=!el.checked}}
  else if(el.dataset.reply&&db&&canEdit('comments')){const c=S.comments.find(x=>x._id===el.dataset.reply);if(c&&c.reply!==el.value){try{await db.collection('comments').doc(c._id).update({reply:el.value});toast('انحفظ الرد')}catch(err){toast('ما انحفظ')}}}
  else if(['fPlat','fStat'].includes(el.id))renderPosts();
  else if(el.id==='fCm')renderComments();
  else if(el.id==='fTk')renderTasks();
  else if(el.id==='fLd')renderLeads();
  else if(el.id==='fWin'){renderHome()}
});

/* ===== office scene (top-down open-plan) ===== */
const VW=1600,VH=900;
const P=(x,y)=>[x/VW*100,y/VH*100];
/* seats: [x,y,facing deg] facing: 90=down,270=up,0=right,180=left */
const SEAT={
 manager:[800,105,90],
 fb:[245,388,90], ig:[405,388,90], li:[245,632,270], seo:[405,632,270],
 content:[785,388,90], video:[945,388,90], community:[785,632,270], analyst:[945,632,270],
 ads:[1255,388,90], conversion:[1415,388,90], audit:[1255,632,270]
};
const DESKS=[['fb',170,420],['ig',330,420],['li',170,510],['seo',330,510],['content',710,420],['video',870,420],['community',710,510],['analyst',870,510],['ads',1180,420],['conversion',1340,420],['audit',1180,510],['',1340,510]];
const SHIRT={manager:'#0b1f45',fb:'#1877f2',ig:'#d62976',li:'#0a66c2',seo:'#2f8f46',content:'#c0567a',video:'#e07b39',community:'#2f9e8f',analyst:'#5a5fc8',ads:'#b8456b',conversion:'#7b4fb0',audit:'#555c6b'};
const HAIR={manager:'#2b2b2b',fb:'#3a2416',ig:'#111',li:'#6b4a2b',seo:'#2a1c14',content:'#5b3420',video:'#1f1a17',community:'#7a3f1d',analyst:'#3b2f26',ads:'#1b1b1b',conversion:'#6a3b22',audit:'#9a9a9a'};
const SPOTS={
 coffee:[[1330,770],[1385,790],[1440,770]], printer:[[640,760]], water:[[545,760]],
 sofa:[[150,800],[230,800],[310,800]], meeting:[[1190,150],[1260,110],[1360,110],[1430,150],[1360,230],[1260,230]],
 board:[[1500,170]], mgrVisit:[[760,215],[845,215]], saedDoor:[[190,325]], outbox:[[470,325]]
};
const TOPC=335, BOTC=670, AISLES=[95,595,1100,1535];
const W={};let officeBuilt=false;
function floorSVG(){
 let d='';
 const desk=(id,x,y)=>{const top=y<480;const mx=x+75,my=top?y+58:y+22;
  return `<g><rect x="${x}" y="${y}" width="150" height="80" rx="6" fill="#c9a26e" stroke="#a7804f" stroke-width="2"/>
  <rect x="${mx-34}" y="${my-6}" width="68" height="12" rx="3" fill="#20283a"/><rect id="mon-${id}" x="${mx-30}" y="${top?my-4:my-4}" width="60" height="8" rx="2" fill="#2d3c5c"/>
  <rect x="${x+12}" y="${top?y+10:y+52}" width="30" height="18" rx="2" fill="#f4f4f4" transform="rotate(-6 ${x+27} ${y+20})"/>
  <circle cx="${x+128}" cy="${top?y+20:y+60}" r="7" fill="#fff" stroke="#7a4f2a" stroke-width="2"/></g>`};
 const chair=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="24" fill="#2e3442"/><circle cx="${x}" cy="${y}" r="17" fill="#3d4557"/></g>`;
 const plant=(x,y,r=22)=>`<g><circle cx="${x}" cy="${y}" r="${r+6}" fill="#b0703a"/><circle cx="${x-6}" cy="${y-5}" r="${r}" fill="#3f8f4a"/><circle cx="${x+8}" cy="${y+4}" r="${r*.8}" fill="#58a862"/></g>`;
 d+=`<defs><pattern id="wood" width="120" height="30" patternUnits="userSpaceOnUse"><rect width="120" height="30" fill="#e3cfa9"/><rect width="120" height="1.5" y="28.5" fill="#cdb488"/><rect x="60" width="1.5" height="30" fill="#d2ba90"/></pattern>
 <pattern id="carpet" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#c8ced8"/><circle cx="6" cy="6" r="1" fill="#b8bfcb"/></pattern>
 <pattern id="tile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#eef0f2"/><path d="M40 0H0V40" fill="none" stroke="#d7dbe0" stroke-width="1.5"/></pattern>
 <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bfe3f7" stop-opacity=".55"/><stop offset="1" stop-color="#e9f6fd" stop-opacity=".35"/></linearGradient></defs>
 <rect width="${VW}" height="${VH}" fill="url(#wood)"/>`;
 // outer walls + windows
 d+=`<rect x="6" y="6" width="${VW-12}" height="${VH-12}" fill="none" stroke="#5b6475" stroke-width="12" rx="6"/>`;
 [[420,560],[1000,1050]].forEach(([a,b])=>d+=`<rect x="${a}" y="2" width="${b-a}" height="10" fill="#9fd3ef"/>`);
 for(let y=380;y<=640;y+=130)d+=`<rect x="2" y="${y}" width="10" height="90" fill="#9fd3ef"/><rect x="${VW-12}" y="${y}" width="10" height="90" fill="#9fd3ef"/>`;
 // pods carpet
 d+=`<rect x="130" y="350" width="420" height="300" rx="16" fill="url(#carpet)"/><rect x="670" y="350" width="420" height="300" rx="16" fill="url(#carpet)"/><rect x="1140" y="350" width="420" height="300" rx="16" fill="url(#carpet)"/>`;
 d+=`<text x="340" y="372" text-anchor="middle" font-size="17" font-weight="800" fill="#4a5568">فريق المنصّات</text><text x="880" y="372" text-anchor="middle" font-size="17" font-weight="800" fill="#4a5568">فريق المحتوى والبيانات</text><text x="1350" y="372" text-anchor="middle" font-size="17" font-weight="800" fill="#4a5568">الإعلانات والتحويل والجودة</text>`;
 // Saed office
 d+=`<rect x="12" y="12" width="330" height="278" fill="#efe3cf"/><rect x="40" y="70" width="200" height="90" rx="8" fill="#6d4a2b"/><rect x="250" y="40" width="70" height="150" rx="10" fill="#8e6a48"/>${chair(140,200)}${plant(300,240)}
 <path d="M12 290H140M240 290H342V12" stroke="#5b6475" stroke-width="10" fill="none"/><rect x="140" y="283" width="100" height="14" fill="#7a4f2a"/>
 <circle id="saedLamp" cx="255" cy="270" r="9" fill="#555"/><text x="177" y="120" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">مكتب سائد</text><text x="177" y="146" text-anchor="middle" font-size="14" fill="#f3e6cf">الموافقات</text>`;
 // publishing desk (human employee)
 d+=`<rect x="380" y="200" width="190" height="70" rx="6" fill="#c9a26e" stroke="#a7804f" stroke-width="2"/><rect x="400" y="212" width="58" height="40" rx="3" fill="#fff" stroke="#bbb"/><rect id="outTray" x="470" y="212" width="80" height="40" rx="4" fill="#0b1f45"/><text x="510" y="238" text-anchor="middle" font-size="13" font-weight="800" fill="#d6ae5a">طابور النشر</text>${chair(475,170)}<text x="475" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="#7a5a2e">مكتب موظفة النشر</text>`;
 // manager glass office
 d+=`<rect x="600" y="12" width="400" height="258" fill="url(#tile)"/><rect x="600" y="12" width="400" height="258" fill="url(#glass)"/><path d="M600 12V270H760M840 270H1000V12" stroke="#8fc4e3" stroke-width="7" fill="none"/>
 <rect x="700" y="125" width="200" height="70" rx="8" fill="#0b1f45"/><rect x="765" y="128" width="70" height="12" rx="3" fill="#20283a"/><rect id="mon-manager" x="769" y="130" width="62" height="8" rx="2" fill="#2d3c5c"/>${chair(800,100)}${chair(760,222)}${chair(845,222)}${plant(965,50,18)}<text x="800" y="258" text-anchor="middle" font-size="15" font-weight="800" fill="#0b1f45">مكتب المدير</text>`;
 // meeting room
 d+=`<rect x="1060" y="12" width="528" height="288" fill="url(#tile)"/><path d="M1060 12V300H1160M1260 300H1588" stroke="#8fc4e3" stroke-width="7" fill="none"/><rect x="1060" y="12" width="528" height="288" fill="url(#glass)" opacity=".6"/>
 <ellipse cx="1310" cy="170" rx="150" ry="62" fill="#6d4a2b"/>${[[1190,150],[1260,110],[1360,110],[1430,150],[1360,230],[1260,230]].map(([x,y])=>chair(x,y)).join('')}
 <rect x="1540" y="70" width="16" height="200" rx="4" fill="#fff" stroke="#c7ccd4" stroke-width="3"/><path d="M1546 100l4 30M1546 150l5 40" stroke="#2f6fd0" stroke-width="3"/><text x="1310" y="176" text-anchor="middle" font-size="18" font-weight="900" fill="#f3e6cf">غرفة الاجتماعات</text>`;
 // desks + chairs
 DESKS.forEach(([id,x,y])=>{d+=desk(id||'spare',x,y);const top=y<480;d+=chair(x+75,top?y-32:y+112)});
 // lounge
 d+=`<rect x="40" y="700" width="420" height="180" rx="14" fill="#cbb79a" opacity=".55"/><rect x="70" y="830" width="300" height="40" rx="12" fill="#45556f"/><rect x="70" y="790" width="40" height="80" rx="12" fill="#45556f"/><rect x="330" y="790" width="40" height="80" rx="12" fill="#45556f"/><ellipse cx="220" cy="745" rx="70" ry="28" fill="#8e6a48"/>${plant(420,730)}<text x="220" y="752" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">ركن الاستراحة</text>`;
 // printer + water
 d+=`<rect x="610" y="700" width="62" height="44" rx="6" fill="#e7e9ee" stroke="#9aa3b2" stroke-width="2"/><rect x="618" y="690" width="46" height="12" fill="#fff" stroke="#bbb"/><text x="641" y="728" text-anchor="middle" font-size="12" font-weight="800" fill="#4a5568">طابعة</text><circle cx="545" cy="722" r="20" fill="#bfe3f7" stroke="#7fb3d1" stroke-width="3"/>`;
 // kitchen
 d+=`<rect x="1250" y="840" width="330" height="48" fill="#ececec" stroke="#b5b5b5" stroke-width="2"/><rect x="1270" y="846" width="44" height="34" rx="4" fill="#2b2b2b"/><circle cx="1292" cy="863" r="7" fill="#d6ae5a"/><rect x="1520" y="720" width="58" height="160" rx="6" fill="#dfe4ea" stroke="#aab3bf" stroke-width="2"/><rect x="1360" y="730" width="120" height="50" rx="10" fill="#8e6a48"/><text x="1400" y="830" text-anchor="middle" font-size="15" font-weight="800" fill="#4a5568">المطبخ والقهوة</text>`;
 d+=plant(1110,640)+plant(620,650)+plant(30,330,18)+plant(1570,330,18)+plant(980,870,18);
 return `<svg class="floor" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`;
}
function buildOffice(){const o=$('office');if(!o)return;o.innerHTML=floorSVG()+`<div class="hud"><span>🏢 مكتب آفاق — تسويق</span><b id="oClock"></b><span id="oHud"></span></div>`;officeBuilt=true}
function seatXY(id){const s=SEAT[id];return s?[s[0],s[1]]:[800,680]}
function setPos(id,x,y,dur){const w=W[id];w.el.style.transitionDuration=(dur||0)+'s';const p=P(x,y);w.el.style.left=p[0]+'%';w.el.style.top=p[1]+'%';w.x=x;w.y=y}
function face(id,deg){W[id].rot.style.transform=`rotate(${deg-90}deg)`}
function routeTo(from,to){
 const pts=[];const cy=y=>y<500?TOPC:BOTC;
 const fc=cy(from[1]),tc=cy(to[1]);
 const near=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<60;
 if(near(from,to))return [to];
 pts.push([from[0],fc]);
 if(fc!==tc){const ax=AISLES.reduce((b,a)=>Math.abs(a-from[0])+Math.abs(a-to[0])<Math.abs(b-from[0])+Math.abs(b-to[0])?a:b);pts.push([ax,fc]);pts.push([ax,tc])}
 pts.push([to[0],tc]);pts.push(to);return pts;
}
function walkPath(id,pts,done){
 const w=W[id];w.el.classList.add('walk');w.el.classList.remove('typing','alert','say');
 const step=i=>{if(i>=pts.length){w.el.classList.remove('walk');done&&done();return}
  const [x,y]=pts[i];const dx=x-w.x,dy=y-w.y,dist=Math.hypot(dx,dy);
  if(dist<2){step(i+1);return}
  face(id,Math.atan2(dy,dx)*180/Math.PI);const dur=dist/190;setPos(id,x,y,dur);
  w.tm=setTimeout(()=>step(i+1),dur*1000+40)};
 step(0);
}
function say(id,t,ms){const w=W[id];if(!w)return;w.bb.textContent=t;w.el.classList.add('say');clearTimeout(w.st);if(ms)w.st=setTimeout(()=>w.el.classList.remove('say'),ms)}
function syncWk(id){const w=W[id],a=S.agents.find(x=>x._id===id);if(!w||!a||w.trip)return;
  const st=a.status;w.el.classList.toggle('typing',st==='working');w.el.classList.toggle('alert',st==='review');w.el.classList.toggle('blocked',st==='blocked');
  const mon=document.getElementById('mon-'+id);if(mon){mon.classList.toggle('mon-on',st==='working');mon.setAttribute('fill',st==='working'?'#3d6fc2':st==='review'?'#d6ae5a':'#2d3c5c')}
  if(st==='review')w.bb.textContent='✋ بانتظار موافقتك';else if(st==='working'){w.bb.textContent=a.task||'شغّال';w.el.classList.add('say')}else if(st==='blocked')w.bb.textContent=a.task||'واقف';else w.el.classList.remove('say');
  const s=SEAT[id];if(s)face(id,s[2]);
}
function renderOffice(){
  if(!$('office'))return;if(!officeBuilt)buildOffice();
  const o=$('office');
  S.agents.forEach(a=>{const id=a._id;if(!SEAT[id])return;
    if(!W[id]){const el=document.createElement('div');el.className='wk'+(id==='manager'?' mgr':'');el.tabIndex=0;
      el.style.setProperty('--shirt',SHIRT[id]||'#4b6cb7');el.style.setProperty('--hair',HAIR[id]||'#333');
      el.innerHTML='<div class="rot"><span class="ar l"></span><span class="ar r"></span><span class="sh"></span><span class="hd"></span><span class="pp"></span><span class="cup"></span></div><div class="bb"></div><span class="nm"></span>';
      el.addEventListener('click',()=>{const c=document.getElementById('card-'+id);if(c)c.scrollIntoView({behavior:'smooth',block:'center'})});
      o.appendChild(el);W[id]={el,rot:el.querySelector('.rot'),bb:el.querySelector('.bb'),x:0,y:0,trip:null};const [x,y]=seatXY(id);setPos(id,x,y,0)}
    const w=W[id];w.el.querySelector('.nm').textContent=(a.person||a.name||'');
    w.el.setAttribute('aria-label',(a.person||'')+' — '+(a.title||a.name)+' — '+(AST[a.status]||''));w.el.title=(a.person||'')+' — '+(a.title||a.name);
    syncWk(id)});
  const pend=S.approvals.filter(x=>x.status==='pending').length,toPub=S.approvals.filter(x=>x.status==='approved'&&x.publish!=='done').length;
  const l=document.getElementById('saedLamp');if(l){l.setAttribute('fill',pend?'#ff4d4d':'#555');l.classList.toggle('lamp-on',pend>0)}
  const t=document.getElementById('outTray');if(t)t.setAttribute('fill',toPub?'#d6ae5a':'#0b1f45');
  const h=$('oHud');if(h){const wk=S.agents.filter(a=>a.status==='working').length;h.textContent=`شغّالين: ${wk} · موافقات: ${pend}${toPub?' · للنشر: '+toPub:''}`}
}
function trip(id,dest,stay,text,opts={}){const w=W[id];if(!w||w.trip)return;
  w.trip=true;w.el.classList.toggle('carry',!!opts.carry);w.el.classList.remove('coffee');
  const home=seatXY(id);
  walkPath(id,routeTo([w.x,w.y],dest),()=>{
    if(opts.faceDeg!=null)face(id,opts.faceDeg);
    if(opts.coffee)w.el.classList.add('coffee');
    if(text)say(id,text,stay-300);
    w.tm=setTimeout(()=>{if(opts.drop)w.el.classList.remove('carry');
      walkPath(id,routeTo([w.x,w.y],home),()=>{w.trip=null;w.el.classList.remove('carry');setTimeout(()=>w.el.classList.remove('coffee'),4000);syncWk(id)})},stay)});
}
const rnd=a=>a[Math.floor(Math.random()*a.length)];
let meetingAt=0;
function officeTick(){
  if(!officeBuilt||document.hidden)return;const h=location.hash.slice(1);if(h&&h!=='team')return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const pend=S.approvals.filter(x=>x.status==='pending'),toPub=S.approvals.filter(x=>x.status==='approved'&&x.publish!=='done');
  const free=Object.keys(W).filter(id=>!W[id].trip);if(!free.length)return;
  const working=free.filter(id=>(S.agents.find(a=>a._id===id)||{}).status==='working');
  // stand-up meeting now and then when 3+ are working
  if(working.length>=3&&Date.now()-meetingAt>70000&&Math.random()<.25){meetingAt=Date.now();
    const crew=working.sort(()=>Math.random()-.5).slice(0,Math.min(4,working.length));if(W.manager&&!W.manager.trip)crew.push('manager');
    crew.forEach((id,i)=>{const s=SPOTS.meeting[i%SPOTS.meeting.length];setTimeout(()=>trip(id,s,9000,i===0?'اجتماع سريع على الأولويات':(id==='manager'?'شو الوضع يا فريق؟':rnd(['خلّصت المسودة','عندي سؤال','بدي رأيكم'])),{faceDeg:Math.atan2(170-s[1],1310-s[0])*180/Math.PI}),i*500)});return}
  const id=rnd(free),a=S.agents.find(x=>x._id===id);if(!a)return;
  if(id==='manager'){if(pend.length&&Math.random()<.5){trip(id,SPOTS.saedDoor[0],3500,'سائد، عندك '+pend.length+' طلبات موافقة',{carry:true,faceDeg:270});return}
    if(toPub.length&&Math.random()<.5){trip(id,SPOTS.outbox[0],3000,'حطّيت '+toPub.length+' بطابور النشر',{carry:true,drop:true,faceDeg:270});return}}
  const r=Math.random();
  if(a.status==='working'){
    if(r<.22){const others=Object.keys(SEAT).filter(x=>x!==id&&W[x]&&!W[x].trip);if(others.length){const t=rnd(others),s=SEAT[t];trip(id,[s[0]+(s[0]<800?60:-60),s[1]],3200,rnd(['شوف هالمسودة','بدي رأيك هون','الرقم هاد مأكّد؟','بنوحّد الرابط؟']),{carry:true,faceDeg:s[0]<800?180:0})}}
    else if(r<.32)trip(id,SPOTS.printer[0],2600,'عم بطبع المسودة',{faceDeg:270});
    else if(r<.42){const m=rnd(SPOTS.mgrVisit);trip(id,m,3200,'سلّمت جزء للمدير',{carry:true,drop:true,faceDeg:270})}
    else if(r<.5)trip(id,rnd(SPOTS.coffee),2600,'قهوة وبرجع ☕',{coffee:true,faceDeg:90});
    else{const last=S.activity.filter(x=>x.agent===id).sort((p,q)=>String(q.at).localeCompare(String(p.at)))[0];say(id,(last&&last.text)||a.task||'شغّال',5000)}
  }else if(a.status==='review'){if(r<.3)trip(id,rnd(SPOTS.mgrVisit),3000,'جاهز، بانتظار موافقة سائد',{carry:true,drop:true,faceDeg:270});else if(r<.45)trip(id,rnd(SPOTS.water),2500,'',{faceDeg:270})}
  else if(id!=='audit'||r<.2){if(r<.35)trip(id,rnd(SPOTS.sofa),5000,rnd(['استراحة قصيرة','بستنّى المهمة الجاية']),{faceDeg:270});else if(r<.55)trip(id,rnd(SPOTS.coffee),3000,'☕',{coffee:true,faceDeg:90})}
}
setInterval(officeTick,1500);
setInterval(()=>{const c=$('oClock');if(c)c.textContent=new Date().toLocaleTimeString('ar-JO',{hour:'2-digit',minute:'2-digit'})},1000);

/* ===== approvals ===== */
let seenAp=new Set(), apReady=false, audioCtx=null;
addEventListener('pointerdown',()=>{try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume()}catch(e){}},{passive:true});
try{seenAp=new Set(JSON.parse(localStorage.getItem('afaqSeenAp')||'[]'))}catch(e){}
function beep(){try{if(!audioCtx||audioCtx.state!=='running')return;const t=audioCtx.currentTime;[0,.22,.44].forEach((d,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=i===2?1046:880;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.25,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.18);o.connect(g).connect(audioCtx.destination);o.start(t+d);o.stop(t+d+.2)})}catch(e){}}
function apCard(x,nm){const p=x.status==='pending';
  return `<article class="ap ${p?'pending':''}" id="ap-${esc(x._id)}"><div class="ah"><span class="ti">${esc(x.title)}</span><span class="pill ${p?'review':x.status==='approved'?'done':'blocked'}">${p?'بانتظارك':x.status==='approved'?'موافق':'مرفوض'}</span></div>
  <div class="who">من: ${esc(nm[x.agent]||x.agent)}${x.createdAt?' · '+esc(ago(x.createdAt)):''}${x.ref?` · <a href="#reports" data-rpgo="${esc(x.ref)}">التفاصيل بالتسليمات</a>`:''}</div>
  <div class="sm${x.kind==='owner-post'?' pre':''}">${esc(x.summary)}</div>${x.kind==='owner-post'?upBlock(x):''}${x.audit?`<div class="who" style="background:${x.audit==='ok'||x.audit==='fixed'?'#e7f6ee':x.audit==='fix'?'#fff6e0':'#fde8e8'};border-radius:8px;padding:6px 10px;color:#1b2438"><b>🔎 نزار (المدقق): ${x.audit==='ok'?'جاهز للموافقة':x.audit==='fixed'?'انعدّل حسب ملاحظاته — جاهز لقرارك':x.audit==='fix'?'بحاجة تعديل قبل الموافقة':'لا يُوافق عليه الآن'}</b>${x.auditNote?' — '+esc(x.auditNote):''}</div>`:''}${x.onApprove?`<div class="who"><b>إذا وافقت:</b> ${esc(x.onApprove)}</div>`:''}
  ${p?`<textarea data-apnote="${esc(x._id)}" placeholder="ملاحظة أو تعديل (اختياري)" aria-label="ملاحظة"></textarea><div class="acts"><button class="ok" data-apd="approved" data-id="${esc(x._id)}">✓ موافق</button><button class="no" data-apd="rejected" data-id="${esc(x._id)}">✗ مش موافق</button></div>`
  :`<div class="who">${x.note?'ملاحظتك: '+esc(x.note)+' · ':''}${x.decidedAt?esc(ago(x.decidedAt)):''}</div>${x.status==='approved'?tl(x):(x.status==='rejected'&&x.stageNote?`<div class="who"><b>شو صار بعد الرفض:</b> ${esc(x.stageNote)}</div>${x.where?`<div class="who"><a href="${esc(safeHref(x.where))}" ${x.whereRp?`data-rpgo="${esc(x.whereRp)}"`:''}>👈 شوف النتيجة</a></div>`:''}`:'')}${x.status==='approved'?(x.publish==='done'?`<div class="who" style="color:#11643a;font-weight:800">✓ انتشر ${x.publishedAt?esc(ago(x.publishedAt)):''}${x.link&&/^https:\/\//.test(x.link)?` · <a href="${esc(x.link)}" target="_blank" rel="noopener">الرابط</a>`:''}</div>`:`<div class="pubq" style="display:block"><b>📤 جاهز — احكي لـ Claude «انشر» أو «نفّذ»</b>${x.stage==='publishing'?(Date.now()-Date.parse(x.instantStarted||x.createdAt)>5*6e4?'<div style="color:#a61b1b;font-weight:800">⚠️ النشر الفوري ما خلص. تأكد من فيسبوك وإنستغرام قبل ما تعيد.</div>':'<div style="color:#8a5a00;font-weight:800">⏳ عم ينشر تلقائياً هلأ — استنى.</div>'):''}${x.publishSteps?`<div class="sm" style="margin:6px 0;font-size:14px">${esc(x.publishSteps)}</div>`:''}<div style="display:flex;gap:8px;flex-wrap:wrap"><input data-plink="${esc(x._id)}" placeholder="رابط المنشور بعد النشر (اختياري)" aria-label="رابط المنشور"><button class="ok" data-pub="${esc(x._id)}">تم النشر / التعديل</button></div></div>`):''}`}</article>`}
function tl(x){const st=x.publish==='done'?3:x.stage==='ready'?2:1;const L=['وافقت','الفريق شغّال','جاهز للنشر','انتشر'];
  return `<div class="tl" role="list">${L.map((l,i)=>`<span role="listitem" class="${i<=st?'on':''}${i===st&&st<3?' cur':''}">${l}</span>`).join('')}</div>${x.stageNote?`<div class="who"><b>شو صار:</b> ${esc(x.stageNote)}</div>`:''}${x.where?`<div class="who"><a href="${esc(safeHref(x.where))}" ${x.whereRp?`data-rpgo="${esc(x.whereRp)}"`:''}>👈 شوف النتيجة</a></div>`:''}`}
function agentNames(){const nm={};S.agents.forEach(a=>nm[a._id]=(a.person?a.person+' — ':'')+(a.title||a.name));return nm}
function renderApprovals(){
  const nm=agentNames();
  const pend=S.approvals.filter(x=>x.status==='pending').sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
  const done=S.approvals.filter(x=>x.status!=='pending').sort((a,b)=>String(b.decidedAt).localeCompare(String(a.decidedAt)));
  $('bellN').textContent=pend.length;$('bell').classList.toggle('hot',pend.length>0);
  $('bell').setAttribute('aria-label','طلبات الموافقة: '+pend.length);
  const flow=done.filter(x=>x.status==='approved'&&x.publish!=='done'),rest=done.filter(x=>!(x.status==='approved'&&x.publish!=='done'));
  $('lAp').innerHTML=`<div class="rp-list" style="margin-bottom:12px"><a class="pill review" href="#ap-sec-p">بانتظار قرارك: ${pend.length}</a><a class="pill working" href="#ap-sec-f">بعد موافقتك (قيد التنفيذ): ${flow.length}</a><a class="pill done" href="#ap-sec-d">منتهية: ${rest.length}</a></div>`
   +'<h3 id="ap-sec-p" style="margin:8px 0">بانتظار قرارك</h3>'+(pend.length?pend.map(x=>apCard(x,nm)).join(''):'<div class="empty">ما في طلبات بانتظارك. 👌</div>')
   +'<h3 id="ap-sec-f" style="margin:22px 0 8px">بعد موافقتك: شو عم يصير</h3>'+(flow.length?flow.map(x=>apCard(x,nm)).join(''):'<div class="empty">ما في إشي قيد التنفيذ.</div>')
   +(rest.length?'<h3 id="ap-sec-d" style="margin:22px 0 8px">منتهية أو مرفوضة</h3>'+rest.map(x=>apCard(x,nm)).join(''):'');
  hydrateUploads();renderOffice();
  if(!S._apLoaded)return;
  const fresh=pend.filter(x=>!seenAp.has(x._id));
  if(apReady&&fresh.length)showAlarm(fresh);
  if(!apReady){apReady=true;if(pend.length)showAlarm(pend,true)}
}
function showAlarm(list,initial){
  if(ME.role!=='owner')return;
  const nm=agentNames(),x=list[0];
  $('alarm').innerHTML=`<h3>🔔 ${initial?'عندك '+list.length+' طلبات موافقة':'طلب موافقة جديد'}</h3><p><b>${esc(x.title)}</b><br><span style="opacity:.8">من ${esc(nm[x.agent]||x.agent)}</span></p>${list.length>1?`<p style="opacity:.8">و${list.length-1} طلبات ثانية</p>`:''}
  <div class="acts">${list.length===1&&!initial?`<button class="ok" data-apd="approved" data-id="${esc(x._id)}">✓ موافق</button><button class="no" data-apd="rejected" data-id="${esc(x._id)}">✗ مش موافق</button>`:''}<button data-alarm="open">افتح الموافقات</button><button class="ghost" style="color:#fff" data-alarm="later">بعدين</button></div>`;
  $('alarm').classList.add('on');beep();
  list.forEach(y=>seenAp.add(y._id));try{localStorage.setItem('afaqSeenAp',JSON.stringify([...seenAp]))}catch(e){}
}
async function decide(id,dec,btn){
  if(!db){toast('الحفظ غير متاح هلأ');return}
  if(ME.role!=='owner'){deny();return}
  const x=S.approvals.find(a=>a._id===id);if(!x)return;
  const ta=document.querySelector(`[data-apnote="${CSS.escape(id)}"]`);const note=ta?ta.value.trim():'';
  btn&&(btn.disabled=true);
  try{await db.rpc('decide_approval',{p_id:id,p_status:dec,p_note:note});
    db.refresh(['approvals','activity']);
    toast('القرار انحفظ، والفريق بيشتغل عليه بالدورة الجاية');$('alarm').classList.remove('on');
  }catch(e){toast('ما انحفظ: '+(e&&e.code||'خطأ'));btn&&(btn.disabled=false)}
}
document.addEventListener('click',async e=>{const pb=e.target.closest('[data-pub]');if(pb&&db){if(!(ME.role==='owner'||ME.role==='publisher')){deny();return}const id=pb.dataset.pub,inp=document.querySelector(`[data-plink="${CSS.escape(id)}"]`),lk=inp?inp.value.trim():'';pb.disabled=true;
  try{await db.rpc('mark_published',{p_id:id,p_link:/^https:\/\//.test(lk)?lk:''});db.refresh(['approvals','activity']);toast('تعلّم «انتشر»')}catch(err){toast('ما انحفظ');pb.disabled=false}return}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-apd],[data-alarm],[data-rpgo]');if(!b)return;
  if(b.dataset.apd)decide(b.dataset.id,b.dataset.apd,b);
  else if(b.dataset.alarm){$('alarm').classList.remove('on');if(b.dataset.alarm==='open')location.hash='#work'}
  else if(b.dataset.rpgo){rpSel=b.dataset.rpgo;setTimeout(renderReports,0)}});


/* ===== previews ===== */
let PV=null;
const PLN={fb:'فيسبوك',ig:'إنستغرام',li:'لينكد إن',story:'ستوري',reel:'ريل'};
function capHtml(t){return esc(t||'')}
function mockFB(p){return `<div class="mk fb"><span class="tag" style="background:#1877f2">فيسبوك</span><div class="mh"><span class="av" style="background-image:url(logo.png)"></span><div><div class="mn">آفاق الإنجاز للحلول التعليمية - Aspf</div><div class="ms">${esc(p.date||'')} · 🌐</div></div></div><div class="cap">${capHtml(p.captions.fb)}</div><button class="more" data-more>عرض المزيد</button>${imgs(p)}<div class="bar"><span>👍 أعجبني</span><span>💬 تعليق</span><span>↪ مشاركة</span></div>${cpy(p,'fb')}</div>`}
function mockIG(p){return `<div class="mk ig"><span class="tag" style="background:#d62976">إنستغرام</span><div class="mh"><span class="av" style="background-image:url(logo.png)"></span><div class="mn" style="direction:ltr">educationservices.aspf</div></div>${imgs(p)}<div class="bar" style="justify-content:flex-start;gap:16px;padding-inline:12px;border:0"><span>♡</span><span>💬</span><span>➤</span></div><div class="cap"><b style="direction:ltr">educationservices.aspf</b>${capHtml(p.captions.ig)}</div><button class="more" data-more>المزيد</button>${cpy(p,'ig')}</div>`}
function mockLI(p){return `<div class="mk li"><span class="tag" style="background:#0a66c2">لينكد إن</span><div class="mh"><span class="av" style="background-image:url(logo.png)"></span><div><div class="mn">آفاق الإنجاز للحلول التعليمية - Aspf</div><div class="ms">صفحة شركة · ${esc(p.date||'')}</div></div></div><div class="cap">${capHtml(p.captions.li)}</div><button class="more" data-more>…المزيد</button>${imgs(p)}<div class="bar"><span>👍 تفاعل</span><span>💬 تعليق</span><span>🔁 إعادة نشر</span></div>${p.firstComment?`<div class="cap" style="background:#f3f2ef;margin:0 10px 10px;border-radius:8px;padding:8px"><b>أول تعليق:</b>\n${capHtml(p.firstComment)}</div>`:''}${cpy(p,'li')}</div>`}
function phone(p){return `<div><div class="phone"><div class="scr">${(p.images||[]).map(i=>`<img src="${esc(pvSrc(i))}" alt="" loading="lazy">`).join('')}</div></div>${p.captions&&(p.captions.ig||p.captions.fb)?cpy(p,p.captions.ig?'ig':'fb'):''}</div>`}
function imgs(p){const im=(p.images||[]).filter(i=>!/strip/i.test(i));return im.length?`<div class="imgs">${im.map(i=>`<img src="${esc(pvSrc(i))}" alt="" loading="lazy">`).join('')}</div>`:''}
function cpy(p,k){return p.captions&&p.captions[k]?`<div class="cpy" style="padding:0 10px 10px"><button class="ghost" data-cpy="${esc(p.id)}|${k}">نسخ نص ${PLN[k]||k}</button>${k==='li'&&p.firstComment?`<button class="ghost" data-cpy="${esc(p.id)}|first">نسخ أول تعليق</button>`:''}</div>`:''}
let PVURL={},PVBUSY=false,PVTRY=0;
const pvKey=i=>'pv__'+String(i).replace(/\//g,'__');
function pvSrc(i){return PVURL[i]||('previews/'+i)}
async function loadPreviews(){
  if(typeof sb!=='undefined'&&sb&&sb.storage){try{const st=sb.storage.from('reports');const {data,error}=await st.download('pv__manifest.json');
    if(!error&&data){const j=JSON.parse(await data.text());const all=[...new Set(j.flatMap(p=>p.images||[]))];
      if(all.length){const r=await st.createSignedUrls(all.map(pvKey),3600);(r.data||[]).forEach((x,k)=>{if(x&&x.signedUrl)PVURL[all[k]]=x.signedUrl})}
      return j}
    if(error)throw error}catch(e){throw e}}
  return []}
function renderPreview(){
  if(!$('lPv'))return;
  if(!PV){if(PVBUSY)return;PVBUSY=true;loadPreviews().then(j=>{PVBUSY=false;PV=Array.isArray(j)?j:[];renderPreview()}).catch(()=>{PVBUSY=false;if(++PVTRY<8){setTimeout(renderPreview,2500);return}PV=[];$('lPv').innerHTML='<div class="empty">عمر عم يجهّز التصاميم، بترجع تشوفها هون أول ما تخلص.</div>'});return}
  $('tcP').textContent=PV.length;
  $('lPv').innerHTML=PV.length?PV.map(p=>{p.captions=p.captions||{};const pl=p.platforms||[];let m='';
    if(p.format==='story'||p.format==='reel'){m+=phone(p);const strip=(p.images||[]).find(i=>/strip/i.test(i));if(strip)m+=`<img class="strip" src="${esc(pvSrc(strip))}" alt="ستوري بورد">`}
    if(p.format!=='story'){if(pl.includes('fb')&&p.format!=='reel')m+=mockFB(p);if(pl.includes('ig')&&p.format!=='reel')m+=mockIG(p);if(pl.includes('li'))m+=mockLI(p);if(p.format==='reel'){if(p.captions.fb)m+=`<div class="mk fb"><span class="tag" style="background:#1877f2">نص الريل — فيسبوك</span><div class="cap open">${capHtml(p.captions.fb)}</div>${cpy(p,'fb')}</div>`;if(p.captions.ig)m+=`<div class="mk ig"><span class="tag" style="background:#d62976">نص الريل — إنستغرام</span><div class="cap open">${capHtml(p.captions.ig)}</div>${cpy(p,'ig')}</div>`}}
    return `<article class="pv"><div class="ph"><span class="pt">${esc(p.title||p.id)}</span><span class="pd">${esc(p.date||'')} · ${pl.map(x=>esc(PLN[x]||x)).join(' + ')}</span></div>${(p.pending&&p.pending.length)?`<div class="pend"><b>ناقص قبل النشر:</b> ${p.pending.map(esc).join(' · ')}</div>`:''}${p.notes?`<div class="notes"><b>ملاحظة النشر:</b> ${esc(p.notes)}</div>`:''}<div class="mocks">${m}</div></article>`}).join(''):'<div class="empty">لسا ما في معاينات.</div>';
}
document.addEventListener('click',async e=>{const m=e.target.closest('[data-more]');if(m){const c=m.previousElementSibling;c.classList.toggle('open');m.textContent=c.classList.contains('open')?'أقل':'المزيد';return}
  const c=e.target.closest('[data-cpy]');if(c&&PV){const [id,k]=c.dataset.cpy.split('|');const p=PV.find(x=>x.id===id);const t=k==='first'?p.firstComment:(p.captions||{})[k];try{await navigator.clipboard.writeText(t||'');toast('انسخ النص')}catch(err){toast('النسخ مش مسموح هون')}}});


/* ===== home / inbox ===== */
const RPFILE={manager:'manager',content:'content',video:'video',community:'community',analyst:'analyst',seo:'seo',seo2:'seo2',ads:'ads',adsroi:'adsroi',conversion:'conversion',fb:'fb',ig:'ig',li:'li',dev:'dev',privacy:'privacy',audit:'audit'};
const VERD={ok:['ok','المدقق: جاهز'],fixed:['ok','المدقق: انعدّل وجاهز'],fix:['fix','المدقق: بدّه تعديل'],no:['no','المدقق: مش هلأ']};
function initials(a){return (a&&a.person?a.person[0]:'؟')}
function homeRow(x){const a=S.agents.find(g=>g._id===x.agent)||{};const p=x.status==='pending';const v=VERD[x.audit];
  const st=x.publish==='done'?3:x.stage==='ready'?2:1;
  return `<div class="hr ${p?'pend':''}"><span class="dot" style="background:${SHIRT[x.agent]||'#556'}" aria-hidden="true">${esc(initials(a))}</span>
   <div><div class="t">${esc(x.title)}</div><div class="m"><span>${esc(x.kind==='owner-post'?'سائد (منشور كتبته)':(a.person||'')+(a.title?' — '+a.title:''))}</span>${v&&p?`<span class="vchip ${v[0]}">${v[1]}</span>`:''}${!p?`<span>${x.status==='rejected'?'❌ رفضته':x.publish==='done'?'✅ انتشر':x.stage==='ready'?'📤 جاهز، بانتظار «انشر» منك':'⚙️ الفريق شغّال'}</span>`:''}</div>
   ${!p&&x.status==='approved'?`<div class="mini">${[0,1,2,3].map(i=>`<i class="${i<st?'on':i===st&&st<3?'cur':i===3&&st===3?'on':''}"></i>`).join('')}</div>`:''}</div>
   <div class="a"><button class="ghost" data-det="${esc(x._id)}">التفاصيل</button>${p?`<button class="ok" data-apd="approved" data-id="${esc(x._id)}">✓ موافق</button><button class="no" data-det="${esc(x._id)}" data-rej="1">✗ مش موافق</button>`:''}</div></div>`}

function cnt(n,one,two,many,sg){return n===1?one:n===2?two:(n>=3&&n<=10?n+' '+many:n+' '+sg)}
function storyHtml(){
  const A=S.agents,AP=S.approvals;
  const mgr=A.find(a=>a._id==='manager')||{},aud=A.find(a=>a._id==='audit')||{};
  const team=A.filter(a=>a._id!=='manager'&&a._id!=='audit');
  const pend=AP.filter(x=>x.status==='pending'),ok=AP.filter(x=>x.status==='approved'),no=AP.filter(x=>x.status==='rejected');
  const live=ok.filter(x=>x.publish==='done'),ready=ok.filter(x=>x.publish!=='done'&&x.stage==='ready'),busy=ok.filter(x=>x.publish!=='done'&&x.stage!=='ready');
  const wk=A.filter(a=>a.status==='working');
  const nm=a=>a.person?`<span class="who">${esc(a.person)}</span>`:'';
  const short=t=>{t=String(t||'').split(/[(—–]/)[0].trim();return t.length>38?t.slice(0,36).replace(/\s+\S*$/,'')+'…':t};
  const list=(arr,n)=>arr.slice(0,n).map(x=>'«'+esc(short(x.title))+'»').join('، ')+(arr.length>n?(arr.length-n===1?' وشغلة ثانية':` و${arr.length-n} غيرهم`):'');
  let o='';
  o+=`<h3>١. الفريق</h3><p>عندك فريق تسويق من ${cnt(A.length||12,'موظف واحد','موظفين اثنين','موظفين','موظف')}. ${nm(mgr)||'المدير'} هو مدير التسويق، بيوزّع الشغل وبيتابعه. ${team.length?`معه ${cnt(team.length,'متخصص واحد','متخصصين اثنين','متخصصين','متخصص')}: ${team.slice(0,6).map(a=>nm(a)+(a.title?' ('+esc(a.title)+')':'')).join('، ')}${team.length>6?' وغيرهم':''}.`:''} وآخر واحد بيمرّ عليه الشغل هو ${nm(aud)||'المدقق'}، بيدقق كل إشي قبل ما يوصلك.</p>`;
  o+=`<h3>٢. الهدف</h3><p>إنو صفحات آفاق يزيد متابعينها وتوصل لأكبر عدد من المدارس والمعلمين بالأردن أولاً، وبعدين الخليج.${S.kpis.length?` وحطينا أهداف بالأرقام نقيس عليها التقدّم، مثل: ${[...S.kpis].sort((a,b)=>num(a.order)-num(b.order)).slice(0,2).map(k=>esc(k.label||'')).join(' و')}.`:''}</p>`;
  o+=`<h3>٣. شو صار لحد هلأ</h3><p>`;
  if(!ok.length&&!no.length)o+='لسا ما أخذت ولا قرار. الفريق جهّز الشغل وهو مستني رأيك.';
  else{
    if(ok.length)o+=`وافقت على ${cnt(ok.length,'شغلة وحدة','شغلتين','شغلات','شغلة')}: ${list(ok,3)}. `;
    if(live.length)o+=`${live.length===1?'وحدة منهم انتشرت فعلاً':'منهم '+live.length+' انتشروا فعلاً'}. `;
    if(ready.length)o+=`${ready.length===1?'ووحدة جاهزة ومستنية موظفة النشر تنزّلها':'و'+ready.length+' جاهزين ومستنيين موظفة النشر تنزّلهم'}. `;
    if(busy.length)o+=`${busy.length===1?'ووحدة الفريق لسا شغّال عليها':'و'+busy.length+' الفريق لسا شغّال عليهم'}. `;
    if(no.length)o+=`ورفضت ${cnt(no.length,'شغلة وحدة','شغلتين','شغلات','شغلة')}: ${list(no,2)}${no.length===1?'، والفريق رجع يشتغل عليها من جديد':'، والفريق رجع يشتغل عليهم من جديد'}.`;
  }
  o+=`</p>${wk.length?`<p>هلأ في ${cnt(wk.length,'موظف واحد شغّال','موظفين اثنين شغّالين','موظفين شغّالين','موظف شغّال')}، منهم ${wk.slice(0,3).map(nm).join(' و')}.</p>`:''}`;
  o+=`<h3>٤. شو مستنيك إنت</h3>`;
  o+=pend.length?`<p class="ask">في <b>${cnt(pend.length,'شغلة وحدة','شغلتين','شغلات','شغلة')}</b> بدها موافقتك: ${list(pend,4)}. تحت بتلاقيهم، كل واحد بزر موافق ومش موافق.</p>`:`<p class="ask">ما في إشي مستني قرارك هلأ. 👌</p>`;
  o+=`<h3>٥. بعد ما توافق</h3><p>الفريق بيكمّل الشغل، والمدقق بيراجعه، وبعدين بيروح لموظفة النشر. هي الوحيدة اللي بتنزّل على الصفحات. وما في إشي بينزل على أي صفحة أو موقع — صفحات آفاق، وموقع د. أنور وصفحاته، وأي صفحة ثانية — إلا بموافقتك على نفس المنشور.</p>`;
  return o}
function leadRow(l){const late=l.next&&l.next<today()&&!['won','lost'].includes(l.status);
  return `<tr class="${late?'late':''}"><td class="n" data-l="التاريخ">${esc(l.date)}</td><td data-l="الاسم"><b>${esc(l.name||'—')}</b>${l.school?`<div>${esc(l.school)}${l.role?' · '+esc(l.role):''}</div>`:''}${l.notes?`<div style="color:var(--mute);font-size:13px">${esc(l.notes)}</div>`:''}</td><td data-l="البرنامج">${esc(PROG[l.program]||l.program||'—')}</td><td data-l="المصدر">${esc(SRC[l.source]||l.source||'—')}</td><td data-l="الحالة"><span class="ldst ${esc(l.status)}">${esc(LST[l.status]||l.status)}</span></td><td data-l="المتابعة" class="n">${esc(l.next||'—')}${late?' ⚠️':''}${l.owner?`<div style="direction:rtl;color:var(--mute);font-size:12px">${esc(l.owner)}</div>`:''}</td><td><button class="ghost" data-edit="lead" data-id="${esc(l._id)}">تعديل</button></td></tr>`}
function renderLeads(){if(!$('tLeads'))return;const f=$('fLd').value;
  const list=S.leads.filter(l=>f==='open'?!['won','lost'].includes(l.status):(!f||l.status===f)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('tLeads').innerHTML=list.length?list.map(leadRow).join(''):`<tr><td colspan="7"><div class="empty">${S.leads.length?'ما في طلبات بهالفلتر.':'لسا ما انسجّل ولا طلب. أول ما مدرسة أو معلم يتواصل (واتساب، تعليق، تلفون) اكبس «+ طلب تسجيل».'}</div></td></tr>`}
function renderPerf(){if(!$('tProg'))return;renderCharts();const pub=S.posts.filter(p=>p.status==='pub');const R={};
  pub.forEach(p=>{const k=progOf(p);const r=R[k]=R[k]||{n:0,v:0,c:0,l:0,w:0};r.n++;r.v+=num(p.views);r.c+=num(p.clicks)});
  S.leads.forEach(l=>{const k=PROG[l.program]?l.program:'other';const r=R[k]=R[k]||{n:0,v:0,c:0,l:0,w:0};r.l++;if(l.status==='won')r.w++});
  const ks=Object.keys(R).sort((a,b)=>(R[b].l-R[a].l)||(R[b].c-R[a].c)||(R[b].v-R[a].v));
  $('tProg').innerHTML=ks.length?ks.map(k=>{const r=R[k];return `<tr><td data-l="البرنامج"><b>${esc(PROG[k])}</b></td><td class="n" data-l="منشورات">${fmt(r.n)}</td><td class="n" data-l="مشاهدات">${fmt(r.v)}</td><td class="n" data-l="نقرات">${fmt(r.c)}</td><td class="n" data-l="نسبة النقر">${pct(r.c,r.v)}</td><td class="n" data-l="طلبات">${S.leads.length?fmt(r.l):'<span style="color:#c23">مش مسجّل</span>'}</td><td class="n" data-l="تعاقد">${S.leads.length?fmt(r.w):'—'}</td></tr>`}).join(''):'<tr><td colspan="7"><div class="empty">لسا ما في منشورات منشورة.</div></td></tr>'}

const HRID='hr';
function people(){const L=[['claude','Claude (نشر وتنفيذ)'],['dev','المطوّر']];[...S.agents].filter(a=>a._id!==HRID).forEach(a=>L.push([a._id,(a.person||a.name)+(a.title?' — '+a.title:'')]));return L}
function fillWho(){const el=$('rqWho');if(!el||(el.dataset.n==String(S.agents.length)&&el.options.length))return;el.innerHTML=people().map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('');el.dataset.n=String(S.agents.length);if(!$('rqDue').value)$('rqDue').value=dAdd(today(),2)}
const daysSince=iso=>Math.max(0,Math.floor((Date.now()-Date.parse(iso))/864e5));
const dTxt=d=>d<=1?'يوم':d===2?'يومين':d+' أيام';
function personOf(t){if(t.agent==='claude'||t.agent==='publisher'||/موظفة النشر|^Claude/.test(t.owner||''))return 'Claude';if(t.agent==='dev'||/^المطوّر/.test(t.owner||''))return 'المطوّر';const a=S.agents.find(x=>x._id===t.agent);if(a)return a.person||a.name;return (t.owner||'—').split(/[ (]/)[0]}
function hrPanel(stuck){const t0=today(),G={};
  const add=(who,item)=>{(G[who]=G[who]||[]).push(item)};
  S.tasks.filter(t=>!t.done&&t.due&&t.due<t0&&!/^\s*سائد/.test(t.owner||'')).forEach(t=>add(personOf(t),{txt:t.title,late:daysSince(t.due+'T00:00:00'),k:'مهمة'}));
  stuck.forEach(x=>add(x.stage==='ready'||x.kind==='owner-post'?'بانتظار «انشر» منك':(S.agents.find(a=>a._id===x.agent)||{}).person||x.agent,{txt:x.title,late:daysSince(x.decidedAt),k:'موافقة'}));
  const open=S.tasks.filter(t=>!t.done&&t.kind==='request');
  const ks=Object.keys(G).sort((a,b)=>G[b].length-G[a].length);
  const hr=S.agents.find(a=>a._id===HRID);if($('hrName'))$('hrName').textContent=hr?(hr.person||hr.name):'منى';
  if(!ks.length)return `<p class="hint">ما حدا متأخر.${open.length?' في '+open.length+' طلبات مفتوحة بمواعيدها.':''}</p>`;
  return ks.map(w=>{const L=G[w].sort((a,b)=>b.late-a.late);
    const msg=`مرحبا ${w}، تذكير من متابعة آفاق:\n`+L.map(i=>`• ${i.txt} (متأخر ${dTxt(i.late)})`).join('\n')+`\nشو الموعد الجديد؟ وإذا في إشي معطّلك احكيلنا.`;
    return `<div class="hrp late"><div class="hh"><b>${esc(w)}</b>${/^بانتظار|^Claude/.test(w)?'<span class="hint">احكيلي «انشر» أو «نفّذ»</span>':`<button class="ghost" data-hrmsg="${esc(encodeURIComponent(msg))}">📋 نسخ رسالة تذكير</button>`}</div><ul>${L.slice(0,5).map(i=>`<li>${esc(i.txt)} <span>· متأخر ${dTxt(i.late)}</span></li>`).join('')}${L.length>5?`<li class="hint">و${L.length-5} غيرهم</li>`:''}</ul></div>`}).join('')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-hrmsg]');if(!b)return;try{await navigator.clipboard.writeText(decodeURIComponent(b.dataset.hrmsg));toast('انسخت الرسالة — الصقها بالواتساب')}catch(_){toast('النسخ مش مسموح هون')}});
document.addEventListener('click',e=>{if(e.target.closest('[data-rqopen]')){if(ME.role!=='owner'){deny();return}fillWho();$('rqMsg').textContent='';if(!$('rqDue').value)$('rqDue').value=dAdd(today(),2);$('rqDlg').showModal();setTimeout(()=>$('rqText').focus(),50)}else if(e.target.closest('#rqCancel'))$('rqDlg').close()});
document.addEventListener('submit',async e=>{if(e.target.id!=='rqForm')return;e.preventDefault();
  if(ME.role!=='owner'){deny();return}
  const txt=$('rqText').value.trim(),who=$('rqWho').value,due=$('rqDue').value||dAdd(today(),2),msg=$('rqMsg');if(!txt)return;
  const lab=(people().find(p=>p[0]===who)||[who,who])[1];
  try{await db.collection('tasks').doc('rq-'+Date.now().toString(36)).set({title:txt,owner:lab,agent:who,due,prio:$('rqUrg').checked?'high':'mid',done:false,kind:'request',from:'سائد',createdAt:new Date().toISOString()});
    $('rqText').value='';$('rqUrg').checked=false;$('rqDue').value=dAdd(today(),2);msg.textContent='✅ انبعت لـ '+lab+' — موعده '+due;toast('انبعت الطلب لـ '+lab+' ✓');setTimeout(()=>$('rqDlg').close(),900)}
  catch(err){msg.textContent='ما انبعت: '+((err&&(err.message||err.code))||'خطأ')}});

function renderHR(stuck){if(!$('tHR'))return;const t0=today();
  const P={};const g=w=>P[w]=P[w]||{open:0,late:0,done:0,ontime:0,meas:0,oldest:0};
  S.tasks.filter(t=>!/^\s*سائد/.test(t.owner||'')&&(t.owner||t.agent)).forEach(t=>{const r=g(personOf(t));
    if(t.done){r.done++;if(t.due&&t.doneAt){r.meas++;if(t.doneAt.slice(0,10)<=t.due)r.ontime++}}
    else{r.open++;if(t.due&&t.due<t0){r.late++;r.oldest=Math.max(r.oldest,daysSince(t.due+'T00:00:00'))}}});
  stuck.forEach(x=>{const w=x.stage==='ready'||x.kind==='owner-post'?'بانتظار «انشر» منك':(S.agents.find(a=>a._id===x.agent)||{}).person||x.agent;const r=g(w);r.open++;r.late++;r.oldest=Math.max(r.oldest,daysSince(x.decidedAt))});
  const ks=Object.keys(P).sort((a,b)=>P[b].late-P[a].late||P[b].open-P[a].open);
  const tot=ks.reduce((a,k)=>(a.open+=P[k].open,a.late+=P[k].late,a.done+=P[k].done,a.ontime+=P[k].ontime,a.meas+=P[k].meas,a),{open:0,late:0,done:0,ontime:0,meas:0});
  const lateP=ks.filter(k=>P[k].late).length;
  $('tcHR').textContent=tot.late;
  $('hrTiles').innerHTML=`<div><b>${fmt(tot.open)}</b><span>شغلات مفتوحة</span></div><div class="${tot.late?'bad':''}"><b>${fmt(tot.late)}</b><span>متأخرة</span></div><div><b>${fmt(lateP)}</b><span>أشخاص متأخرين</span></div><div><b>${tot.meas?pct(tot.ontime,tot.meas):'—'}</b><span>خلصت بموعدها</span></div>`;
  $('tHR').innerHTML=ks.length?ks.map(k=>{const r=P[k];return `<tr><td data-l="الشخص"><b>${esc(k)}</b></td><td class="n" data-l="مفتوحة">${fmt(r.open)}</td><td class="n" data-l="متأخرة">${r.late?`<b style="color:#c23">${fmt(r.late)}</b> <span class="hint">(أقدم ${dTxt(r.oldest)})</span>`:'٠'}</td><td class="n" data-l="خلصت">${fmt(r.done)}</td><td class="n" data-l="بموعدها">${r.meas?pct(r.ontime,r.meas):'—'}</td></tr>`}).join(''):'<tr><td colspan="5"><div class="empty">ما في شغل مسجّل.</div></td></tr>';
  if($('hmHR'))$('hmHR').innerHTML=tot.late?`<p><b style="color:#c23">${fmt(tot.late)} شغلات متأخرة</b> عند ${fmt(lateP)} ${lateP===1?'شخص':'أشخاص'}. <a href="#hr">شوف مين</a></p>`:'<p class="hint">ما حدا متأخر.</p>';
}
/* ===== performance charts (inline SVG, no libraries) ===== */
function hbars(rows,{cls='bar',fmtv=v=>fmt(v),max}={}){const W=420,lh=30,lw=150,H=rows.length*lh+6,mx=max||Math.max(1,...rows.map(r=>r.v));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" style="direction:ltr">${rows.map((r,i)=>{const y=i*lh+4,w=Math.max(r.v>0?3:0,(W-lw-60)*r.v/mx);
    return `<g class="m"><title>${esc(r.l)}: ${esc(fmtv(r.v))}${r.t?' — '+esc(r.t):''}</title><text x="${W}" y="${y+17}" text-anchor="start" direction="rtl" font-size="13" font-weight="700">${esc(r.l)}</text><rect class="${cls}" x="${W-lw-w}" y="${y+5}" width="${w}" height="16" rx="4"/><text class="mut" x="${W-lw-w-6}" y="${y+17}" text-anchor="end" font-size="12" font-weight="800">${esc(fmtv(r.v))}</text></g>`}).join('')}</svg>`}
function vbars(rows){const W=420,H=170,pb=26,pt=14,n=rows.length||1,bw=Math.min(36,(W-20)/n-8),mx=Math.max(1,...rows.map(r=>r.v));
  const sx=i=>W-10-(i+.5)*((W-20)/n);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" style="direction:ltr"><line class="grid" x1="0" x2="${W}" y1="${H-pb}" y2="${H-pb}"/>${rows.map((r,i)=>{const h=(H-pb-pt)*r.v/mx,x=sx(i)-bw/2;
    return `<g class="m"><title>${esc(r.l)}: ${esc(fmt(r.v))} مشاهدة</title><rect class="bar" x="${x}" y="${H-pb-h}" width="${bw}" height="${Math.max(h,r.v?2:0)}" rx="4"/><text class="mut" x="${sx(i)}" y="${H-pb-h-4}" text-anchor="middle" font-size="11" font-weight="800">${esc(fmt(r.v))}</text><text class="mut" x="${sx(i)}" y="${H-8}" text-anchor="middle" font-size="11">${esc(r.l)}</text></g>`}).join('')}</svg>`}
function renderCharts(){const el=$('perfCharts');if(!el)return;const pub=S.posts.filter(p=>p.status==='pub');if(!pub.length){el.innerHTML='';return}
  const R={};pub.forEach(p=>{const k=progOf(p);const r=R[k]=R[k]||{v:0,c:0};r.v+=num(p.views);r.c+=num(p.clicks)});
  const ks=Object.keys(R);
  const byViews=ks.map(k=>({l:PROG[k],v:R[k].v})).sort((a,b)=>b.v-a.v);
  const byRate=ks.map(k=>({l:PROG[k],v:R[k].v?R[k].c/R[k].v*100:0,t:`${fmt(R[k].c)} نقرات من ${fmt(R[k].v)} مشاهدة`})).sort((a,b)=>b.v-a.v);
  const D={};pub.forEach(p=>{if(p.date)D[p.date]=(D[p.date]||0)+num(p.views)});
  const days=Object.keys(D).sort().slice(-10).map(d=>({l:d.slice(8)+'/'+String(+d.slice(5,7)),v:D[d]}));
  const F=[...S.followers].sort((a,b)=>String(a.date).localeCompare(String(b.date)));const last=F[F.length-1]||{};
  const prev=k=>{for(let i=F.length-2;i>=0;i--){if(F[i][k]!==''&&F[i][k]!=null)return num(F[i][k])}return null};
  const ft=[['fb','فيسبوك'],['ig','إنستغرام'],['li','لينكد إن']].map(([k,l])=>{const v=last[k],p=prev(k);return `<div><b>${v===''||v==null?'—':fmt(v)}</b><span>${l}</span><i>${p!=null&&v!==''&&v!=null&&num(v)!==p?(num(v)>p?'+':'')+fmt(num(v)-p)+' من آخر قراءة':''}</i></div>`}).join('');
  el.innerHTML=`<div class="ch"><h3>نسبة النقر على الرابط حسب البرنامج</h3><p class="cap">النقرات ÷ المشاهدات، من أول منشور</p>${hbars(byRate,{cls:'bar2',fmtv:v=>v.toFixed(1)+'%'})}</div>
   <div class="ch"><h3>المشاهدات حسب البرنامج</h3><p class="cap">مجموع كل المنصات</p>${hbars(byViews)}</div>
   <div class="ch"><h3>المشاهدات حسب يوم النشر</h3><p class="cap">آخر ${days.length} أيام فيها نشر</p>${vbars(days)}</div>
   <div class="ch"><h3>المتابعين</h3><p class="cap">آخر قراءة: ${esc(last.date||'—')}</p><div class="ftiles">${ft}</div></div>`}

const SECID=['sec-expert','sec-guard'];
function renderSec(){const L=SECID.map(id=>S.agents.find(a=>a._id===id)).filter(Boolean);const hm=$('hmSec'),bx=$('secBox');if(!L.length){if(hm)hm.hidden=true;return}
  const stale=x=>!x.lastCheck||Date.now()-Date.parse(x.lastCheck)>2.2*36e5;
  const iss=L.flatMap(x=>[...(x.issues||[]),...(x.staffIssues||[])].map(t=>[x.person,t]));const st=L.filter(stale);
  if(hm){hm.hidden=false;if(iss.length){hm.className='sec bad';hm.textContent='🚨 تنبيه أمني: '+iss[0][1]+(iss.length>1?' (+'+(iss.length-1)+')':'')+' — شوف التفاصيل'}
    else if(st.length){hm.className='sec stale';hm.textContent='⚠️ الفحص الأمني متوقف من أكثر من ساعتين ('+st.map(x=>x.person).join('، ')+')'}
    else{hm.className='sec ok';hm.textContent='🛡️ الحماية سليمة · '+L.map(x=>x.person+' فحص '+ago(x.lastCheck)).join(' · ')}}
  if(bx)bx.innerHTML=L.map(x=>{const h=x.hour||{};return `<div class="secp"><h4>${(x.issues||[]).length?'🚨':stale(x)?'⚠️':'✅'} ${esc(x.person)} — ${esc(x.title||'')}</h4>
    <div class="m">${esc(x.role||'')} · آخر فحص: ${x.lastCheck?esc(ago(x.lastCheck)):'لسا'} · ${num(x.checks||0)} فحص${x.lastAlert?' · آخر تنبيه: '+esc(ago(x.lastAlert)):''}${x._id==='sec-guard'&&x.hour?` · آخر ساعة: دخول ${num(h.logins||0)}، تعديل ${num(h.edits||0)}، حذف ${num(h.deletes||0)}`:''}</div>
    ${(x.issues||[]).length||(x.warns||[]).length?`<ul>${(x.issues||[]).map(t=>`<li class="i">${esc(t)}</li>`).join('')}${(x.warns||[]).map(t=>`<li class="w">${esc(t)}</li>`).join('')}</ul>`:'<div class="m">كل الفحوصات سليمة.</div>'}${x.staff?staffTable(x):''}</div>`}).join('')}
function staffTable(x){const R=x.staff||[];return `<h4 style="margin-top:10px">👥 فحص الموظفين ${(x.staffIssues||[]).length?'🚨':'✅'} <span class="m">${x.staffCheck?esc(ago(x.staffCheck)):''}</span></h4>
  <div class="m">ما حدا يعتمد أو ينشر بدون سائد · ما في أرقام غير مؤكدة · ما في أرقام تلفون غير رقم الشركة · ما في محتوى من aspfedu.com · ما في الاسم القديم</div>
  <div class="scroll"><table><thead><tr><th>الموظف</th><th>شغله</th><th>آخر نشاط</th><th>الحالة</th></tr></thead><tbody>${R.map(r=>`<tr><td><b>${esc(r.person||r.id)}</b><div class="m">${esc(r.title||'')}</div></td><td>${num(r.items)}</td><td>${r.last?esc(ago(r.last)):'—'}</td><td>${(r.issues||[]).length?`<ul style="margin:0">${r.issues.map(t=>`<li class="i">${esc(t)}</li>`).join('')}</ul>`:'✅ سليم'}</td></tr>`).join('')}</tbody></table></div>`}
function renderHome(){if(!$('hmPend'))return;renderSec();
  const W=win(),st=stats(W.from,W.to),noL=!S.leads.length;
  $('hmRange').textContent=W.v==='all'?'من أول منشور لليوم':`من ${dAr(W.from)} لـ ${dAr(W.to)}`;
  const box=(n,l,sub,cls)=>`<div class="fs ${cls||''}"><b>${n}</b><span>${l}</span><i>${sub||''}</i></div>`;
  $('hmFunnel').innerHTML=box(fmt(st.views),'مشاهدات',`${fmt(st.pub.length)} منشور`)+box(fmt(st.clicks),'نقرات على الرابط',pct(st.clicks,st.views)+' من المشاهدات')
   +(noL?box('مش مسجّل','طلبات تسجيل','<a href="#leads">سجّل الطلبات</a>','miss')+box('—','تواصلنا معهم','')+box('—','تعاقد',''):box(fmt(st.leads),'طلبات تسجيل',st.clicks?pct(st.leads,st.clicks)+' من النقرات':'','key')+box(fmt(st.reached),'تواصلنا معهم',pct(st.reached,st.leads))+box(fmt(st.won),'تعاقد',pct(st.won,st.leads)));
  const pAt=S.posts.map(p=>p._at).filter(Boolean).sort().pop(),fAt=[...S.followers].sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];
  const old=iso=>iso&&(Date.now()-Date.parse(iso))>7*864e5;
  const fd=fAt&&fAt.date?fAt.date+'T00:00:00':null;
  $('hmFresh').innerHTML=`الأرقام: <span class="${old(pAt)?'old':''}">${pAt?esc(ago(pAt)):'—'}${old(pAt)?' (قديمة)':''}</span> · المتابعين: <span class="${!fd||old(fd)?'old':''}">${fd?esc(fAt.date):'ما في'}</span>`;
  const pend=S.approvals.filter(x=>x.status==='pending').sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
  $('tcH').textContent=pend.length;
  const readyAp=S.approvals.filter(x=>x.status==='approved'&&x.publish!=='done'&&x.stage==='ready');
  $('hmPend').innerHTML=(pend.length||readyAp.length)?pend.map(homeRow).join('')+readyAp.map(homeRow).join(''):'<p class="hint">ما في إشي.</p>';
  const po={high:0,mid:1,low:2};
  const mine=S.tasks.filter(t=>!t.done&&/^\s*سائد/.test(t.owner||'')&&(!t.due||t.due<=dAdd(today(),14))).sort((a,b)=>(po[a.prio]??1)-(po[b.prio]??1)).slice(0,3);
  $('hmDo').innerHTML=mine.length?mine.map(t=>`<div class="tk"><input type="checkbox" aria-label="منجزة" data-tk="${esc(t._id)}" ${canEdit('tasks')?'':'disabled'}><div><div class="tt">${t.prio==='high'?'<span class="st ready" style="margin-inline-end:6px">عاجل</span>':''}${esc(t.title)}</div><div class="tm">${esc(t.notes||'')}${t.due?' · الموعد: '+esc(t.due):''}</div></div><button class="ghost" data-edit="task" data-id="${esc(t._id)}">تعديل</button></div>`).join(''):'<p class="hint">ما في إشي.</p>';
  const nm=agentNames(),cut=Date.now()-48*36e5;
  const stuck=S.approvals.filter(x=>x.status==='approved'&&x.publish!=='done'&&x.decidedAt&&Date.parse(x.decidedAt)<cut).sort((a,b)=>String(a.decidedAt).localeCompare(String(b.decidedAt)));
  $('tcW').textContent=pend.length+stuck.length;
  $('hmStuck').innerHTML=hrPanel(stuck);fillWho();renderHR(stuck);
  const ps=st.pub.filter(p=>num(p.views)>0&&p.clicks!==''&&p.clicks!=null);
  const best=[...ps].sort((a,b)=>(num(b.clicks)-num(a.clicks))||(num(b.clicks)/num(b.views)-num(a.clicks)/num(a.views)))[0];
  const worst=[...ps].filter(p=>p!==best).sort((a,b)=>(num(a.clicks)/num(a.views)-num(b.clicks)/num(b.views))||(num(b.views)-num(a.views)))[0];
  const card=(p,cls,h,lesson)=>p?`<div class="c ${cls}"><h4>${h}</h4><b>${esc(p.title)}</b> ${pf(p.platform)}<div>${fmt(p.views)} مشاهدة ← <b>${fmt(p.clicks)} نقرة</b> (${pct(num(p.clicks),num(p.views))})</div><div class="hint">${lesson}</div></div>`:'';
  $('hmBW').innerHTML=best?`<div class="bw">${card(best,'g','👍 الأحسن','كرّروا نفس الأسلوب.')}${card(worst,'r','👎 الأضعف',num(worst&&worst.clicks)===0?'بدون نقرات: حطوا الرابط بكومنت مثبّت.':'نقرات قليلة.')}</div>`:'<p class="hint">ما في منشورات بأرقام نقرات بهالفترة.</p>';
}
async function openDetails(id,rej){const x=S.approvals.find(a=>a._id===id);if(!x)return;const a=S.agents.find(g=>g._id===x.agent)||{};const v=VERD[x.audit];
  const p=x.status==='pending';const pv=(x.where==='#preview'||x.ref==='content')&&Array.isArray(PV)?PV:[];
  $('drwB').innerHTML=`<div class="dh"><div><h3 id="drwT">${esc(x.title)}</h3><div class="who">${esc((a.person||'')+' — '+(a.title||''))}</div></div><button class="ghost" data-drwclose aria-label="إغلاق">✕</button></div>
   <div class="sm" style="background:#f5f7fb;border-radius:10px;padding:10px 12px">${esc(x.summary)}</div>
   ${v?`<div class="who"><span class="vchip ${v[0]}">${v[1]}</span> ${esc(x.auditNote||'')}</div>`:''}
   ${x.onApprove?`<div class="who"><b>إذا وافقت:</b> ${esc(x.onApprove)}</div>`:''}
   ${x.stageNote?`<div class="who"><b>شو صار:</b> ${esc(x.stageNote)}</div>`:''}
   ${pv.length?`<div><b>التصاميم:</b><div class="pvimgs">${pv.flatMap(q=>(q.images||[]).filter(i=>!/strip/.test(i)).slice(0,3)).map(i=>`<img src="${esc(pvSrc(i))}" alt="" loading="lazy">`).join('')}</div></div>`:''}
   <div><b>الشغل الكامل:</b><article class="md" id="drwMd"><div class="empty">عم يحمّل…</div></article></div>
   ${p?`<textarea data-apnote="${esc(id)}" placeholder="${rej?'ليش مش موافق؟ شو بدك يتغيّر؟':'ملاحظة أو تعديل (اختياري)'}" aria-label="ملاحظة"></textarea><div class="acts"><button class="ok" data-apd="approved" data-id="${esc(id)}">✓ موافق</button><button class="no" data-apd="rejected" data-id="${esc(id)}">✗ مش موافق</button><button class="ghost" data-drwclose>بعدين</button></div>`:`<div class="acts"><button class="ghost" data-drwclose>إغلاق</button></div>`}`;
  const d=$('drw');if(!d.open)d.showModal();if(rej){const ta=d.querySelector('textarea');ta&&ta.focus()}
  const f=RPFILE[x.ref]||RPFILE[x.agent];
  if(!f){$('drwMd').innerHTML='<div class="empty">ما في ملف مرفق.</div>';return}
  const dbr=S.reports.find(r=>r._id===f);if(dbr&&dbr.md!=null){$('drwMd').innerHTML=md(String(dbr.md));return}
  try{const t=rpCache[f]!=null?rpCache[f]:await loadReportText(f);rpCache[f]=t;$('drwMd').innerHTML=md(t)}catch(e){$('drwMd').innerHTML='<div class="empty">ما قدرت أحمّل الملف.</div>'}
}
document.addEventListener('click',e=>{const d=e.target.closest('[data-det]');if(d){openDetails(d.dataset.det,!!d.dataset.rej);return}
  if(e.target.closest('[data-drwclose]')){$('drw').close();return}
  if(e.target.closest('#drw [data-apd]'))setTimeout(()=>{if($('drw').open)$('drw').close()},400)});

document.addEventListener('click',e=>{if(e.target.closest('a,button,input,textarea,select'))return;const c=e.target.closest('.ap .sm,.pubq .sm,.ap .who,.tk .tm,.ag .at,#tLeads td div,#tPosts td div,#tKpi td div');if(c)c.classList.toggle('open')});
/* tabs on hash */
const views=['home','team','approvals','preview','reports','perf','hr','posts','leads','comments','followers','tasks'];
const GROUP={work:['approvals'],approvals:['approvals'],perf:['perf','followers'],followers:['perf','followers'],posts:['posts'],staff:['team','tasks','hr'],team:['team','tasks','hr'],tasks:['team','tasks','hr'],hr:['team','tasks','hr']};
const TABOF={followers:'perf',team:'staff',tasks:'staff',hr:'staff'};
function route(){const h=location.hash.slice(1);const v=(GROUP[h]||views.includes(h))?h:'perf';const show=GROUP[v]||[v];
  views.forEach(x=>{$('v-'+x).classList.toggle('on',show.includes(x))});const tv=TABOF[v]||v;
  if(v==='followers'){const el=$('v-'+v);setTimeout(()=>el.scrollIntoView({block:'start'}),50)}
  document.querySelectorAll('#tabs a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v)||a.removeAttribute('aria-current'));
  document.querySelectorAll('#tabs a').forEach(a=>{if(a.getAttribute('href')==='#'+tv)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
addEventListener('hashchange',route);route();
document.addEventListener('click',e=>{const b=e.target.closest('#moreT');if(b){const n=$('tabs').classList.toggle('open');b.setAttribute('aria-expanded',n);b.textContent=n?'أقل ▴':'المزيد ▾'}});
function openMoreIfNeeded(){const h=location.hash.slice(1);if(['preview','reports','team'].includes(h)){$('tabs').classList.add('open');$('moreT').setAttribute('aria-expanded','true');$('moreT').textContent='أقل ▴'}}
addEventListener('hashchange',openMoreIfNeeded);openMoreIfNeeded();
renderAll();


/* ===== owner: new post from the site ===== */
const PLAT={fb:'فيسبوك آفاق',ig:'إنستغرام آفاق',li:'لينكدإن آفاق',gbp:'جوجل (صفحة الشركة)'};
const UPURL={};
function upBlock(x){const m=Array.isArray(x.media)?x.media:[];
  return `<div class="up-chips">${(x.platforms||[]).map(k=>`<span>${esc(PLAT[k]||k)}</span>`).join('')}<span>${x.when&&x.when!=='asap'?'🗓️ '+esc(new Date(x.when).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'})):'⏱️ بأقرب وقت'}</span></div>`
   +(m.length?`<div class="up-media">${m.map(f=>/\.(mp4|mov|webm|m4v)$/i.test(f)?`<video data-up="${esc(f)}" controls preload="metadata"></video>`:`<img data-up="${esc(f)}" alt="">`).join('')}</div>`:'')
   +`<div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0">
      <button type="button" data-upcopy="${esc(x._id)}">📋 نسخ النص</button>
      ${m.map((f,i)=>`<a class="btnl" data-updl="${esc(f)}" href="#" download>⬇️ تنزيل ${/\.(mp4|mov|webm|m4v)$/i.test(f)?'الفيديو':'الصورة'} ${m.length>1?i+1:''}</a>`).join('')}</div>`
   +(x.pubNote?`<div class="who"><b>ملاحظة سائد:</b> ${esc(x.pubNote)}</div>`:'')}
async function hydrateUploads(){
  const els=[...document.querySelectorAll('[data-up],[data-updl]')];if(!els.length||!sb||!sb.storage)return;
  const need=[...new Set(els.map(e=>e.dataset.up||e.dataset.updl))].filter(f=>!UPURL[f]);
  if(need.length){try{const {data}=await sb.storage.from('reports').createSignedUrls(need,3600);(data||[]).forEach(d=>{if(d&&d.signedUrl)UPURL[d.path]=d.signedUrl})}catch(e){}}
  els.forEach(e=>{const f=e.dataset.up||e.dataset.updl,u=UPURL[f];if(!u)return;
    if(e.dataset.up){if(e.getAttribute('src')!==u)e.src=u}else{e.href=u+(u.includes('?')?'&':'?')+'download='+encodeURIComponent(f.replace(/^up__/,''))}})}
document.addEventListener('click',async e=>{
  const o=e.target.closest('[data-npopen]');if(o){if(ME.role!=='owner'){deny();return}openNewPost();return}
  const c=e.target.closest('[data-upcopy]');if(c){const x=S.approvals.find(a=>a._id===c.dataset.upcopy);if(!x)return;
    try{await navigator.clipboard.writeText(x.summary||'');toast('انسخ النص ✓')}catch(err){toast('ما قدرت أنسخ — حدد النص وانسخه يدوي')}return}});
let NPREADY=null;
async function pingPublish(){const el=$('npSt');el.className='np-st wait';el.textContent='عم نفحص النشر الفوري…';
  try{const {data,error}=await sb.functions.invoke('publish-now',{body:{ping:true}});let r=data;if(error){try{r=await error.context.json()}catch(_){r=null}}
    NPREADY=!!(r&&r.ready);
    if(NPREADY){el.className='np-st ok';el.textContent='⚡ النشر الفوري شغّال: فيسبوك'+(r.ig?' وإنستغرام':'')+' بينزلوا خلال ثواني (الفيديو لحد دقيقتين). لينكدإن وجوجل: احفظه واحكي لـ Claude «انشر».'}
    else{el.className='np-st no';el.textContent='⚠️ النشر الفوري مش مفعّل لسا ('+((r&&(r.why||r.error))||'ما قدرنا نفحص')+'). إذا كبست «انشر فوراً» المنشور بينحفظ بالطابور.'}}
  catch(e){NPREADY=false;el.className='np-st no';el.textContent='⚠️ ما قدرنا نفحص النشر الفوري. المنشور رح ينحفظ بالطابور.'}}
function openNewPost(){pingPublish();
  $('npForm').reset();$('npThumbs').innerHTML='';$('npMsg').textContent='';$('npAtL').hidden=true;$('npSend').disabled=false;$('npNow').disabled=false;$('npDlg').showModal()}
$('npCancel').addEventListener('click',()=>$('npDlg').close());
$('npWhen').addEventListener('change',()=>{$('npAtL').hidden=$('npWhen').value!=='at'});
$('npFiles').addEventListener('change',()=>{const fs=[...$('npFiles').files];
  $('npThumbs').innerHTML=fs.map((f,i)=>{const u=URL.createObjectURL(f);return /^video\//.test(f.type)?`<video src="${u}" muted></video>`:`<img src="${u}" alt="">`}).join('');
  const big=fs.find(f=>f.size>50*1024*1024);$('npMsg').textContent=big?'⚠️ «'+big.name+'» أكبر من 50 ميغا — صغّره أو ابعتلي ياه مباشرة.':''});
async function toJpeg(f){ // IG needs JPEG; also keeps uploads small
  if(!/^image\//.test(f.type)||/gif$/i.test(f.type))return f;
  try{const bmp=await createImageBitmap(f);const MAX=2048,k=Math.min(1,MAX/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
    const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));return bl?new File([bl],f.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'}):f}
  catch(e){return f}}
const PLINK={fb:'فيسبوك',ig:'إنستغرام'};
$('npForm').addEventListener('submit',async e=>{e.preventDefault();
  if(ME.role!=='owner'){deny();return}
  let instant=!(e.submitter&&e.submitter.id==='npSend');const fellBack=instant&&NPREADY===false;if(fellBack)instant=false;
  const text=$('npText').value.trim(),plats=[...document.querySelectorAll('input[name=npP]:checked')].map(i=>i.value),msg=$('npMsg');
  let files=[...$('npFiles').files];
  if(!text){msg.textContent='اكتب نص المنشور.';return}
  if(!plats.length){msg.textContent='اختار صفحة وحدة على الأقل.';return}
  if(files.some(f=>f.size>50*1024*1024)){msg.textContent='في ملف أكبر من 50 ميغا.';return}
  if(instant&&plats.includes('ig')&&!files.length){msg.textContent='إنستغرام بدّه صورة أو فيديو. ضيف ملف أو شيل إنستغرام.';return}
  if(files.filter(f=>/^video\//.test(f.type)).length>1||(files.some(f=>/^video\//.test(f.type))&&files.length>1)){msg.textContent='الفيديو لازم يكون لحاله (فيديو واحد بدون صور).';return}
  let when='asap';if($('npWhen').value==='at'){const v=$('npAt').value;if(!v){msg.textContent='حدد الموعد.';return}when=new Date(v).toISOString()}
  if(instant&&when!=='asap'){msg.textContent='«انشر فوراً» بينشر هلأ. للموعد المحدد استخدم «احفظ بالطابور».';return}
  $('npNow').disabled=true;$('npSend').disabled=true;
  const id='up-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const media=[];
  let saved=false;const done=()=>{if(saved)return;$('npNow').disabled=false;$('npSend').disabled=false};
  try{
    msg.textContent='عم نجهّز الملفات…';files=await Promise.all(files.map(toJpeg));
    for(const [i,f] of files.entries()){msg.textContent='عم نرفع الملف '+(i+1)+' من '+files.length+'…';
      const ext=OK_EXT[f.type];if(!ext)throw new Error('نوع ملف مش مسموح: '+(f.type||f.name));
      const path='up__'+id+'__'+(i+1)+'.'+ext;
      const {error}=await sb.storage.from('reports').upload(path,f,{contentType:f.type,upsert:false});if(error)throw error;media.push(path)}
    msg.textContent='عم نحفظ…';
    const now=new Date().toISOString(),first=text.split('\n').find(l=>l.trim())||text;
    await db.collection('approvals').doc(id).set({title:'📝 منشور سائد: '+first.trim().slice(0,70),summary:text,kind:'owner-post',agent:'saed',
      status:'approved',decidedAt:now,createdAt:now,platforms:plats,media,when,pubNote:$('npNote').value.trim(),
      stage:instant&&plats.some(p=>p==='fb'||p==='ig')?'publishing':'ready',
      stageNote:(instant?'نشر فوري — ':'جاهز للنشر على: ')+plats.map(k=>PLAT[k]).join('، ')+(when==='asap'?'':''),
      publishSteps:(instant&&plats.some(p=>p==='fb'||p==='ig')?'⏳ عم ينشر تلقائياً على فيسبوك/إنستغرام — استنى لحد ما تتحدّث هالخانة. ':'')+'النص كما هو بدون تعديل'+(media.length?'، مع الملفات المرفقة بنفس الترتيب':'')+'. على إنستغرام الروابط ما بتنضغط: إذا في رابط بالنص، استبدليه بـ«الرابط بالبايو».'});
    saved=true;db.refresh(['approvals']);
    if(!instant){msg.textContent=fellBack?'⚠️ النشر الفوري مش مفعّل، فالمنشور انحفظ بالطابور ✓':'✅ انحفظ بالطابور — احكي لـ Claude «انشر».';toast('المنشور بطابور النشر ✓');setTimeout(()=>{$('npDlg').close();location.hash='#approvals'},1200);return}
    if(!plats.some(p=>p==='fb'||p==='ig')){msg.textContent='✅ انحفظ. لينكدإن وجوجل: احكي لـ Claude «انشر».';done();return}
    msg.textContent='⚡ عم ننشر على '+plats.filter(p=>PLINK[p]).map(p=>PLINK[p]).join(' و')+'…'+(media.some(f=>/\.(mp4|mov|webm|m4v)$/i.test(f))?'\n(الفيديو ممكن ياخد دقيقة أو دقيقتين)':'');
    const {data,error}=await sb.functions.invoke('publish-now',{body:{id}});
    let res=data;if(error){try{res=await error.context.json()}catch(_){res={error:error.message}}}
    if(!res||res.error){
      try{const q=await sb.from('docs').select('data').eq('collection','approvals').eq('id',id).maybeSingle();const d=q.data&&q.data.data;if(d&&!d.instantStarted)await db.collection('approvals').doc(id).update({stage:'ready',stageNote:'النشر الفوري ما زبط ('+((res&&res.error)||'خطأ')+') — انحفظ بالطابور',publishSteps:'النص كما هو بدون تعديل'+(media.length?'، مع الملفات المرفقة بنفس الترتيب':'')+'.'})}catch(_){}
      msg.innerHTML=esc('⚠️ ما انتشر: '+((res&&res.error)||'خطأ'))+'<br>'+esc('المنشور محفوظ بالطابور. لا تكبس مرة ثانية.');db.refresh(['approvals']);return}
    const r=res.results||{};
    msg.innerHTML=Object.keys(r).map(k=>r[k].ok?`✅ ${esc(PLINK[k])}: <a href="${esc(safeHref(r[k].link))}" target="_blank" rel="noopener noreferrer">شوف المنشور</a>`:`⚠️ ${esc(PLINK[k])}: ${esc(r[k].error||'ما زبط')}`).join('<br>')
      +((res.manual||[]).length?'<br>'+esc('⏳ '+res.manual.map(p=>p==='li'?'لينكدإن':'جوجل').join(' و')+': احكي لـ Claude «انشر».'):'');
    toast(res.ok?'انتشر ✓':'انتشر جزئياً');db.refresh(['approvals','activity'])}
  catch(err){msg.textContent='ما انبعت: '+((err&&(err.message||err.code))||'خطأ')+(media.length?'\n(انرفع '+media.length+' ملف قبل الخطأ)':'');done()}});
/* ===== login (Supabase magic link) + data ===== */
const CFG=window.AFAQ_CONFIG||{};
const authMsg=(t,bad)=>{const m=$('authMsg');m.textContent=t||'';m.classList.toggle('bad',!!bad)};
const lock=on=>{document.body.classList.toggle('locked',on);$('auth').hidden=!on};
function isSecretKey(k){if(/^sb_secret_/.test(k))return true;
  try{const p=JSON.parse(atob(String(k).split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return p&&p.role==='service_role'}catch(e){return false}}
function setupProblem(){
  const u=String(CFG.SUPABASE_URL||''),k=String(CFG.SUPABASE_ANON_KEY||'');
  if(!/^https:\/\/[^\s/]+/.test(u)||u==='SUPABASE_URL')return 'الإعداد ناقص: حط رابط مشروع Supabase بملف js/config.js (SUPABASE_URL).';
  if(!k||k==='SUPABASE_ANON_KEY')return 'الإعداد ناقص: حط المفتاح العام (anon) بملف js/config.js (SUPABASE_ANON_KEY).';
  if(isSecretKey(k))return '⚠️ المفتاح بملف js/config.js هو مفتاح سرّي (service_role). شيله فوراً وحط المفتاح العام anon، وغيّر المفتاح السري من لوحة Supabase.';
  if(!window.supabase||!window.supabase.createClient||!window.SBDB)return 'ما قدرت أحمّل مكتبة Supabase. تأكد من الاتصال بالإنترنت وحدّث الصفحة.';
  return ''}
let entered=false;
async function enter(session){
  if(entered)return;entered=true;
  const email=String(session&&session.user&&session.user.email||'').toLowerCase();
  let row=null,err=null;
  try{const r=await sb.from('members').select('role,name').eq('email',email).maybeSingle();row=r.data;err=r.error}catch(e){err=e}
  if(err||!row||!row.role){entered=false;
    $('authForm').hidden=true;$('otpForm').hidden=true;$('authOut').hidden=false;
    authMsg(err?'ما قدرت أتحقق من صلاحيتك هلأ. حدّث الصفحة بعد شوي.':'الإيميل '+email+' مش مضاف للوحة.\nاطلب من سائد يضيفك، وبعدها حدّث الصفحة.',true);return}
  ME={role:row.role,name:row.name||'',email};
  document.body.dataset.role=ME.role;
  $('meName').textContent=ME.name||email;$('meRole').textContent=ROLE_AR[ME.role]||ME.role;
  $('hmHi').textContent='أهلاً '+(ME.name||'')+' 👋';
  $('roNote').textContent=ME.role==='viewer'?'👁️ إنت بوضع المشاهدة: بتشوف كل إشي، بس ما بتقدر تعدّل أو توافق.':ME.role==='publisher'?'📤 صلاحيتك: تعلّمي «تم النشر» على الموافَق عليه، وتسجّلي الأرقام والتعليقات والمتابعين. قرارات الموافقة لسائد بس.':'';
  if(/access_token|refresh_token|error_description|type=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#perf');
  lock(false);route();renderAll();
  db=SBDB.create(sb);startData();loadSync();
}
// 🔄 تحديث الأرقام: فيسبوك وإنستغرام تلقائياً من ميتا (sync-meta)، ولينكدإن وجوجل يدوي
function showSync(d){if(!d||!d.at)return;const p=d.report||{},er=(p.errors||[]).join(' ');
  const warn=/pages_read_user_content|permission/i.test(er)?' · ⚠️ فيسبوك: مفتاح ميتا ناقصه صلاحية، فأرقامه لسا يدوي':er?' · ⚠️ '+er.slice(0,80):'';
  document.querySelectorAll('.syncAt').forEach(el=>{el.textContent='آخر تحديث تلقائي (فيسبوك وإنستغرام): '+ago(d.at)+warn+' · لينكدإن وجوجل يدوي.'})}
async function loadSync(){try{const q=await sb.from('docs').select('data').eq('collection','activity').eq('id','sync-meta').maybeSingle();if(q.data)showSync(q.data.data)}catch(_){}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sync]');if(!b)return;
  if(!sb||!sb.functions){toast('لازم تكون داخل على الموقع');return}
  const bs=[...document.querySelectorAll('[data-sync]')];bs.forEach(x=>{x.disabled=true;x.dataset.t=x.dataset.t||x.textContent;x.textContent='⏳ عم يحدّث…'});
  try{const {data,error}=await sb.functions.invoke('sync-meta',{body:{}});let r=data;
    if(error){try{r=await error.context.json()}catch(_){r={error:error.message}}}
    if(!r||r.error){toast('⚠️ '+((r&&r.error)||'ما زبط التحديث'))}
    else{const p=r.report||{};toast(r.skipped?'الأرقام انحدّثت قبل أقل من دقيقة':'✓ انحدّث '+(p.updated||[]).length+' منشور'+((p.created||[]).length?' وانضاف '+p.created.length+' جديد':''));showSync(r)}
    db.refresh(['posts','followers'])}
  catch(err){toast('ما زبط التحديث')}
  finally{bs.forEach(x=>{x.disabled=false;x.textContent=x.dataset.t})}});
function startData(){
  const timer=setTimeout(()=>{$('status').textContent='البيانات ما وصلت لسا — جرّب بعد شوي.'},10000);
  const got=new Set();
  for(const col of ['posts','comments','tasks','followers','agents','activity','reports','approvals','kpis','leads']){
    db.collection(col).onSnapshot(snap=>{
      S[col]=snap.docs.map(d=>Object.assign({_id:d.id},d.data()));
      if(!snap.metadata.fromCache){got.add(col);if(got.size>=10){clearTimeout(timer);$('status').textContent='آخر تحديث: '+new Date().toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'})}}
      if(['posts','comments','tasks','leads'].includes(col))renderTop();if(col==='posts'||col==='leads'){renderPerf();renderKpis();renderHome()}
      ({leads:renderLeads,posts:renderPosts,comments:renderComments,tasks:()=>{renderTasks();renderAgents();renderHome()},followers:()=>{renderFollowers();renderHome();renderCharts()},agents:()=>{renderAgents();renderReports();renderOffice();renderHome()},activity:renderAgents,reports:renderReports,approvals:()=>{S._apLoaded=true;renderApprovals();renderAgents();renderHome()},kpis:renderKpis})[col]();
    },err=>{clearTimeout(timer);$('status').textContent='صار خطأ بتحميل البيانات ('+(err&&err.code||'')+').'});
  }
}
let leaving=false;
async function signOut(){leaving=true;try{await sb.auth.signOut()}catch(e){}try{localStorage.removeItem('afaqSeenAp')}catch(e){}location.replace(location.pathname)}
$('logout').addEventListener('click',signOut);
$('authOut').addEventListener('click',signOut);
let otpEmail='';
$('authForm').addEventListener('submit',async e=>{e.preventDefault();
  const email=$('authEmail').value.trim().toLowerCase(),password=$('authPass').value;if(!email||!password)return;
  const b=$('authBtn');b.disabled=true;authMsg('عم نتحقق…');
  try{const {data,error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;
    authMsg('');if(data&&data.session)enter(data.session)}
  catch(err){const m=String(err&&err.message||'');
    authMsg(/invalid login credentials/i.test(m)?'الإيميل أو كلمة السر غلط.\nإذا ما عندك كلمة سر لسا، اكبس «ابعتلي رابط دخول» تحت.':'ما قدرت أدخّلك: '+(m||'خطأ')+(err&&err.status===429?' (كثير محاولات — استنّى شوي)':''),true)}
  finally{b.disabled=false}});
$('authLinkBtn').addEventListener('click',async()=>{
  const email=$('authEmail').value.trim().toLowerCase();
  if(!email){authMsg('اكتب إيميلك أول، وبعدين اكبس على الرابط.',true);$('authEmail').focus();return}
  const b=$('authLinkBtn');b.disabled=true;authMsg('عم نبعت الرابط…');
  try{const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:false}});
    if(error)throw error;otpEmail=email;
    authMsg('بعتنالك رابط دخول على '+email+'.\nافتحه من نفس الجهاز والمتصفح، وبعد ما تدخل اكبس «🔑 كلمة السر» فوق وعيّن كلمة سر.');$('otpForm').hidden=false}
  catch(err){authMsg('ما قدرت أبعث الرابط: '+((err&&err.message)||'خطأ')+(err&&err.status===429?' (كثير طلبات — استنّى شوي وجرّب)':''),true)}
  finally{setTimeout(()=>{b.disabled=false},30000)}});
/* set / change password while signed in */
$('setPass').addEventListener('click',()=>{$('newPass').value='';$('newPass2').value='';$('passMsg').textContent='';$('passDlg').showModal()});
$('passCancel').addEventListener('click',()=>$('passDlg').close());
$('passForm').addEventListener('submit',async e=>{e.preventDefault();
  const p1=$('newPass').value,p2=$('newPass2').value,m=$('passMsg');
  if(p1.length<8){m.textContent='لازم 8 أحرف أو أكثر.';return}
  if(p1!==p2){m.textContent='الكلمتين مش متطابقتين.';return}
  $('passSave').disabled=true;m.textContent='عم نحفظ…';
  try{const {error}=await sb.auth.updateUser({password:p1});if(error)throw error;
    m.textContent='✅ انحفظت. من هلأ بتدخل بالإيميل وكلمة السر.';setTimeout(()=>$('passDlg').close(),1800)}
  catch(err){m.textContent='ما انحفظت: '+((err&&err.message)||'خطأ')}
  finally{$('passSave').disabled=false}});
$('otpForm').addEventListener('submit',async e=>{e.preventDefault();
  const token=$('otpCode').value.trim();if(!otpEmail||!token)return;authMsg('عم نتحقق…');
  try{const {data,error}=await sb.auth.verifyOtp({email:otpEmail,token,type:'email'});if(error)throw error;if(data&&data.session)enter(data.session)}
  catch(err){authMsg('الرمز مش صحيح أو انتهى. اطلب رابط جديد.',true)}});
(async()=>{
  lock(true);
  const prob=setupProblem();if(prob){authMsg(prob,true);return}
  const hp=new URLSearchParams(location.hash.slice(1));
  const linkErr=hp.get('error_description');
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'}});
  sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='SIGNED_OUT'){if(entered&&!leaving)location.replace(location.pathname);return}
    if(session&&!entered)setTimeout(()=>enter(session),0)});
  const IDLE_MS=45*60e3;let idleT;
  const bump=()=>{clearTimeout(idleT);idleT=setTimeout(()=>{if(entered)signOut()},IDLE_MS);try{localStorage.setItem('afaqLastAct',String(Date.now()))}catch(e){}};
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,bump,{passive:true}));
  try{const last=+(localStorage.getItem('afaqLastAct')||0);if(last&&Date.now()-last>IDLE_MS)await sb.auth.signOut()}catch(e){}
  bump();
  let session=null;
  try{session=(await sb.auth.getSession()).data.session}catch(e){}
  if(session){enter(session);return}
  $('authForm').hidden=false;
  if(linkErr){authMsg('رابط الدخول ما زبط أو انتهى. اطلب رابط جديد.',true);history.replaceState(null,'',location.pathname+location.search)}
  else authMsg('');
})();
})();
