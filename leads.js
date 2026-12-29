/* Leads page (#leads), for Coco Realty. Two lists:
   Houses: every figure comes from houses.js (real listings) and engine.js (costs). Nothing is typed in by hand.
   Buyers: starts empty and holds only people Coco Realty adds. No invented people.
   Shown only after logging in. Status, notes, buyers and people are stored on the login server (auth.js). */
Object.assign(T.en,{
'd2.t':'Leads','d2.p':'Real houses for sale in western Japan, each with every cost worked out. Buyers who write to you go in the second list.',
'd2.th':'Houses to buy','d2.tb':'Buyers',
'd2.full':'Size and age stated','d2.any':'All houses','d2.which':'Show','d2.max':'Highest all-in cost',
'd2.o1':'Best first','d2.o2':'Lowest all-in cost','d2.o3':'Lowest price','d2.o4':'Highest fee','d2.o5':'Newest building','d2.best':'Best first means built in 1982 or later, under the newer earthquake rules, then lowest all-in cost.',
'd2.n':'Matching houses: {n}.','d2.none':'No house matches. Raise the limit or clear the filters.',
'd2.price':'Asking price','d2.all':'All in, first year','d2.be':'Must sell above','d2.fee':'Agent fee, at most',
'd2.see':'See every cost','d2.g1':'Buying','d2.g2':'Repairs','d2.g3':'First year of owning','d2.g4':'If it is sold after a year',
'd2.real':'from the listing','d2.law':'legal limit','d2.rate':'official rate','d2.rough':'estimate',
'd2.sum':'All in, first year','d2.beL':'Resale price needed to avoid a loss','d2.feeS':'Agent fee on that resale, at most',
'd2.assume':'The listing leaves out {l}, so we assumed a value. Repairs could be very different.','d2.am2':'the floor area','d2.aland':'the land area','d2.ay':'the year built',
'd2.basis':'Repairs are estimated from the floor area and age. Taxes assume the town values the land at 50% and the house at 20% of the price. The fee is the legal limit for one side, tax included, and is agreed with the customer first.',
'd2.calc':'Change the numbers','d2.note':'Your notes','d2.st':'Status','d2.dl':'Download as a spreadsheet','d2.more':'Show {n} more',
'hs.new':'New','hs.check':'Checking','hs.view':'Viewing','hs.offer':'Offer','hs.pass':'Passed',
'd2.bp':'No buyers yet. When someone writes to you from the website, paste their message here.','d2.bpn':'Buyers: {n}',
'd2.paste':'Paste the message','d2.read':'Read the message','d2.readok':'Read. Check the details, then add the buyer.','d2.readno':'Nothing was recognized. Fill in the details yourself.',
'd2.name':'Name','d2.con':'Email or phone','d2.bud':'Total budget','d2.where':'Lives in','d2.time':'Timeline','d2.goal':'Goal','d2.unk':'Not said','d2.add':'Add buyer','d2.need':'Enter a name first.','d2.fits':'Houses that fit this budget: {n}','d2.del':'Delete','d2.delq':'Tap again to delete',
'd2.ad':'Open the landing page for ads'});
Object.assign(T.ja,{
'd2.t':'リード管理','d2.p':'西日本で販売中の実在の物件です。1件ごとに費用をすべて計算しています。お問い合わせのあった購入希望者は、二つ目の一覧に追加します。',
'd2.th':'購入候補の物件','d2.tb':'購入希望者',
'd2.full':'面積と築年が明記された物件','d2.any':'すべての物件','d2.which':'表示','d2.max':'総費用の上限',
'd2.o1':'おすすめ順','d2.o2':'総費用が安い順','d2.o3':'価格が安い順','d2.o4':'仲介手数料が高い順','d2.o5':'築年が新しい順','d2.best':'おすすめ順は、1982年以降の建物(新耐震基準の目安)を先に、総費用が安い順に並べています。',
'd2.n':'{n}件','d2.none':'条件に合う物件がありません。上限を上げるか、条件をクリアしてください。',
'd2.price':'販売価格','d2.all':'初年度の総費用','d2.be':'損益分岐の売却価格','d2.fee':'仲介手数料の上限',
'd2.see':'費用の内訳を見る','d2.g1':'購入','d2.g2':'修繕','d2.g3':'初年度の維持','d2.g4':'1年後に売却する場合',
'd2.real':'掲載価格','d2.law':'法定上限','d2.rate':'公的な税率','d2.rough':'概算',
'd2.sum':'初年度の総費用','d2.beL':'赤字にならない売却価格','d2.feeS':'売却時の仲介手数料の上限',
'd2.assume':'{l}が掲載されていないため、仮の数値で計算しています。修繕費は大きく変わる可能性があります。','d2.am2':'延床面積','d2.aland':'土地面積','d2.ay':'築年',
'd2.basis':'修繕費は延床面積と築年からの概算です。税金は、固定資産税評価額を土地は価格の50%、建物は20%と仮定しています。仲介手数料は片側分の法定上限(税込)で、事前にお客様の合意が必要です。',
'd2.calc':'数字を変えて試算する','d2.note':'メモ','d2.st':'状況','d2.dl':'表計算用にダウンロード','d2.more':'さらに{n}件を表示',
'hs.new':'新規','hs.check':'確認中','hs.view':'内見','hs.offer':'申し込み','hs.pass':'見送り',
'd2.bp':'購入希望者はまだいません。サイトからメッセージが届いたら、ここに貼り付けてください。','d2.bpn':'{n}人',
'd2.paste':'メッセージを貼り付ける','d2.read':'メッセージを読み取る','d2.readok':'読み取りました。内容を確認して追加してください。','d2.readno':'読み取れませんでした。手入力してください。',
'd2.name':'お名前','d2.con':'メールまたは電話番号','d2.bud':'総予算','d2.where':'お住まい','d2.time':'購入時期','d2.goal':'目的','d2.unk':'未確認','d2.add':'追加する','d2.need':'お名前を入力してください。','d2.fits':'予算に合う物件 {n}件','d2.del':'削除','d2.delq':'もう一度押すと削除します',
'd2.ad':'広告用ページを開く'});

const HST=['new','check','view','offer','pass'];
let D={tab:'h',f:{pref:'',max:0,sort:'1',which:'full',st:''},n:12,h:{},b:[],people:null,own:[],open:{}},LC=null;
/* One lead per real listing: the listing, its cost sheet, the resale price that breaks even, and the fee ceiling. */
const costOf=h=>{const k=fromHome(guess(h)),r=calc(k);return{h,k,r,all:r.cash,be:breakEven(k),fee:feeOf(h.price),full:!!(h.own||h.m20&&h.y)}};
const pubCosts=()=>LC??=RL.map(costOf),leadCosts=()=>[...(D.ownL||[]),...pubCosts()];
/* Houses the team added. They come from the login server and are only in memory while someone is logged in. */
const ownHouse=o=>({id:o.id,p:o.p,me:o.town,mj:o.town,d:'',no:'',price:o.price,ly:o.ly,q:0,real:1,own:1,shared:o.shared,about:o.about,url:o.url,direct:true,n:o.town+', '+PJ[o.p][1],nj:o.town,y:o.y,ya:false,land0:o.land,m20:o.m2,miss:[!o.m2&&'m2',!o.land&&'land',!o.y&&'y'].filter(Boolean),land:o.land||200,m2:o.m2||rooms(o.ly)});
const setOwn=l=>{D.own=(l||[]).filter(o=>PJ[o.p]);D.ownL=D.own.map(o=>costOf(ownHouse(o)))},ownBy=id=>{const l=D.ownL?.find(l=>l.h.id===id);return l&&guess(l.h)};
const stOf=id=>HST.includes(D.h[id]?.st)?D.h[id].st:'new';
const setH=(id,o)=>{D.h={...D.h,[id]:{...D.h[id],...o}};put('/house',{id,st:stOf(id),nt:D.h[id].nt||''})};
function leadList(noSt){const f=D.f,by={1:l=>(l.h.y>=1982?0:1e12)+l.all,2:l=>l.all,3:l=>l.h.price,4:l=>-l.fee*1e3+l.all/1e6,5:l=>-(l.h.y||0)}[f.sort];
return leadCosts().filter(l=>(f.which==='any'||l.full)&&inP(l.h,f.pref)&&(!f.max||l.all<=f.max)&&(noSt||!f.st||stOf(l.h.id)===f.st)).sort((a,b)=>(b.h.own||0)-(a.h.own||0)||by(a)-by(b)||a.all-b.all)}
/* Every line of the cost sheet: [label, yen, where the figure comes from]. The three groups add up to r.cash. */
const sheet=({h,k,r})=>[['d2.g1',[['k.price',h.price,'real'],['k.agentB',r.agentB,'law'],['k.stampB',r.stampB,'rate'],['k.regT',r.regT,'rough'],['k.acqT',r.acqT,'rough'],['k.scriv',k.scriv,'rough'],['k.admin',k.admin,'rough']]],
['d2.g2',[...ITEMS.map(i=>['k.'+i,k.reno[i]||0,'rough']),['k.cont',r.spare,'rough']]],
['d2.g3',[['k.ptax',r.ptax,'rough'],['k.ins',k.ins,'rough'],['d2.up',k.up*12,'rough']]]];
T.en['d2.up']='Upkeep and utilities, 12 months';T.ja['d2.up']='維持費・光熱費(12か月分)';
const full=n=>cjk()?yen(n).includes('億')||n%1e4?Math.round(n).toLocaleString('en-US')+(S.lang==='ja'?'円':'日圓'):yen(n):'¥'+Math.round(n).toLocaleString('en-US');
function sheetHTML(l){const row=([a,v,s])=>`<div><dt>${t(a).replace(/[,、，]\s*%$/,'')}<small>${t('d2.'+s)}</small></dt><dd>${full(v)}</dd></div>`,m=l.h.miss;
return `${m.length?`<p class="lw">${t('d2.assume',{l:m.map(x=>t('d2.a'+x)).join(cjk()?'、':', ')})}</p>`:''}<div class="lsh">${sheet(l).map(([g,v])=>{const z=v.filter(x=>x[1]>0);return `<div><h4>${t(g)}<b>${full(z.reduce((a,x)=>a+x[1],0))}</b></h4><dl>${z.map(row).join('')}</dl></div>`}).join('')}</div>
<dl class="ltot"><div><dt>${t('d2.sum')}</dt><dd>${full(l.all)}</dd></div><div><dt>${t('d2.beL')}</dt><dd>${full(l.be)}</dd></div><div><dt>${t('d2.feeS')}</dt><dd>${full(feeOf(l.be))}</dd></div></dl><p class="sm mute">${t('d2.basis')}</p>`}
const leadRow=l=>{const h=l.h,id=h.id,s=stOf(id);return `<li class="ld" data-id="${id}"><div class="lh"><div><h3 aria-level="2">${rn(h)}</h3><p class="sm mute"><span lang="ja">${h.own&&!cjk()?'':esc(cjk()?prefN(h.p)+(h.d?' '+h.d:''):h.mj+(h.d?' '+h.d:''))}</span> ${h.own?`<span class="tag">${t(isStaff()?h.shared?'oh.pub':'oh.priv':'oh.mem')}</span>`:`<span>${t('re.no',{n:esc(h.no)})}</span>`}</p><p class="lf">${esc(facts(h).join(cjk()?'、':', ').replace(', Floor',', floor'))}</p>${h.about?`<p class="ab">${esc(h.about)}</p>`:''}</div>
<div class="fld"><label for="hs-${id}">${t('d2.st')}</label><select id="hs-${id}" data-hs="${id}">${HST.map(x=>`<option value="${x}"${x===s?' selected':''}>${t('hs.'+x)}</option>`).join('')}</select></div></div>
<dl class="lk4">${[['price',h.price],['all',l.all],['be',l.be],['fee',l.fee]].map(([k,v])=>`<div class="${k}"><dt>${t('d2.'+k)}</dt><dd>${yen(v)}</dd></div>`).join('')}</dl>
<details data-id="${id}"${D.open[id]?' open':''}><summary>${t('d2.see')}</summary><div class="lb">${D.open[id]?sheetHTML(l):''}</div></details>
<div class="lg">${h.url?`<a class="lk" href="${esc(h.url)}" target="_blank" rel="noopener noreferrer">${t(h.direct?'re.open':'re.list')}</a>`:''}<button class="lk" data-calc="${id}">${t('d2.calc')}</button><div class="fld"><label for="hn-${id}">${t('d2.note')}</label><input id="hn-${id}" data-hn="${id}" autocomplete="off" maxlength="300" value="${esc(D.h[id]?.nt||'')}"></div></div>${h.own&&isStaff()?`<div class="lg2"><button class="lk" data-osh="${id}">${t(h.shared?'oh.unshare':'oh.share')}</button><button class="lk" data-oed="${id}">${t('oh.edit')}</button><button class="lk" data-odl="${id}">${t('pe.del')}</button></div>`:''}</li>`};
const capFit=b=>leadCosts().filter(l=>l.full&&l.all<=CAP[b]).length;
function rBuyers(){$('b-list').innerHTML=D.b.length?D.b.map(p=>`<li class="by"><div><h3 aria-level="2">${esc(p.n)}</h3><p>${esc(p.m||'')}</p>${p.web?`<p class="sm mute">${t('d2.web',{d:new Date(p.at).toLocaleDateString(HTMLL[S.lang],{month:'short',day:'numeric'})})}</p>`:''}</div><p class="sm">${[['bud','budget'],['where','where'],['time','time'],['goal','goal']].map(([l,k])=>`<span><b>${t('d2.'+l)}</b> ${p[k]?t(k+'.'+p[k]):t('d2.unk')}</span>`).join('')}</p><div class="fld"><label for="bs-${p.id}">${t('d2.st')}</label><select id="bs-${p.id}" data-bs="${p.id}">${STS.map(s=>`<option value="${s}"${s===p.st?' selected':''}>${t('st.'+s)}</option>`).join('')}</select></div><div class="fld"><label for="bn-${p.id}">${t('d2.note')}</label><input id="bn-${p.id}" data-bn="${p.id}" maxlength="300" autocomplete="off" value="${esc(p.nt||'')}"></div>${p.msg?`<details class="bm"><summary>${t('d2.msg')}</summary><pre>${esc(p.msg)}</pre></details>`:''}<div class="lg2">${p.budget?`<button class="lk" data-fit="${p.budget}">${t('d2.fits',{n:capFit(p.budget)})}</button>`:''}<button class="lk" data-bd="${p.id}">${t('d2.del')}</button></div></li>`).join(''):'';
$('b-count').textContent=D.b.length?t('d2.bpn',{n:D.b.length}):t('d2.bp')}
function rLeadList(){const r=leadList(),un=leadList(1);
$('ld-sum').innerHTML=HST.map(s=>`<button data-st="${s}" aria-pressed="${D.f.st===s}"><b>${un.filter(l=>stOf(l.h.id)===s).length}</b>${t('hs.'+s)}</button>`).join('');
$('ld-count').textContent=r.length?t('d2.n',{n:r.length})+' '+t('re.seen',{d:seen()}):t('d2.none');
$('ld-list').innerHTML=r.slice(0,D.n).map(leadRow).join('');$('ld-more').hidden=r.length<=D.n;$('ld-more').textContent=t('d2.more',{n:Math.min(12,r.length-D.n)})}
function rLeads(){if(!A.user){for(const i of['ld-list','b-list','pe-list','pe-out','ld-tabs','ld-sum'])$(i).innerHTML='';return}
if(D.tab==='b'&&!isStaff()||D.tab==='p'&&!D.people)D.tab='h';$('ld-who').textContent=t('lo.as',{n:A.user.name});$('ld-priv').textContent=t(isStaff()?'d2.priv':'d2.privm');$('ld-ad').hidden=!isStaff();$('oh-box').hidden=!isStaff();opts('oh-p',WEST.map(p=>[p,prefN(p)]),$('oh-p').value||WEST[0]);$('oh-go').textContent=t(D.oid?'oh.save':'oh.add');$('oh-no').hidden=!D.oid;$('ld-p0').textContent=t(isStaff()?'d2.p':'d2.pm');
const have=[...new Set(RL.map(h=>h.p))].map(p=>[p,prefN(p)]).sort((a,b)=>a[1].localeCompare(b[1],HTMLL[S.lang]));
$('ld-tabs').innerHTML=[['h','d2.th'],...(isStaff()?[['b','d2.tb']]:[]),...(D.people?[['p','pe.t']]:[])].map(([k,l])=>`<button data-tab="${k}" aria-pressed="${D.tab===k}">${t(l)} (${k==='h'?leadCosts().filter(x=>x.full).length:k==='p'?D.people.length:D.b.length})</button>`).join('');
$('ld-h').hidden=D.tab!=='h';$('ld-b').hidden=D.tab!=='b';$('ld-p').hidden=D.tab!=='p';
opts('ld-pref',[['',t('re.everyp')],['kansai',t('re.near')],...have],D.f.pref);opts('ld-sort',['1','2','3','4','5'].map(k=>[k,t('d2.o'+k)]),D.f.sort);opts('ld-which',[['full',t('d2.full')],['any',t('d2.any')]],D.f.which);
if(document.activeElement!==$('ld-max'))$('ld-max').value=D.f.max?D.f.max.toLocaleString('en-US'):'';
for(const [id,k] of [['b-budget','budget'],['b-where','where'],['b-time','time'],['b-goal','goal']]){const v=$(id).value;opts(id,[['',t('d2.unk')],...Q.find(q=>q[0]===k)[1].map(o=>[o,t(k+'.'+o)])],v)}
rLeadList();rBuyers();rPeople()}
/* Reads the message the website prepares, in any of its three languages. */
function readBuyer(src){const s=src.normalize('NFKC'),o={};
for(const L1 of Object.keys(T)){const w=k=>(T[L1][k]??'').normalize('NFKC');for(const [k,vs] of Q){if(o[k]||!w('q.'+k))continue;const i=s.indexOf(w('q.'+k));if(i<0)continue;const line=s.slice(i+w('q.'+k).length).split('\n')[0];const hit=vs.filter(v=>w(k+'.'+v)&&line.includes(w(k+'.'+v))).sort((a,b)=>w(k+'.'+b).length-w(k+'.'+a).length)[0];if(hit)o[k]=hit}
const line=k=>{const m=s.split('\n').find(x=>w(k)&&x.trim().startsWith(w(k)+':'));return m?m.trim().slice(w(k).length+1).trim():''};o.n||=line('m.name');o.m||=line('sv.mail')||line('m.mail');o.nt||=[line('sv.want'),line('sv.house'),line('ow.place')&&w('ft.ow')+': '+line('ow.place')].filter(Boolean).join('; ')}
o.m||=(s.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i)||[''])[0];return o}
const csvCell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
function download(){let rows,name;if(D.tab==='b'){name='coco-realty-buyers.csv';rows=[['d2.name','d2.con','d2.bud','d2.where','d2.time','d2.goal','d2.st','d2.note','d2.msgc'].map(k=>t(k)),...D.b.map(p=>[p.n,p.m,p.budget&&t('budget.'+p.budget),p.where&&t('where.'+p.where),p.time&&t('time.'+p.time),p.goal&&t('goal.'+p.goal),t('st.'+p.st),p.nt,p.msg])]}
else{name='coco-realty-houses.csv';rows=[[t('ho.h1'),'No.',t('re.pref'),t('l.age'),t('k.m2'),t('k.land'),t('d2.price'),t('d2.g1'),t('d2.g2'),t('d2.g3'),t('d2.sum'),t('d2.beL'),t('d2.fee'),t('d2.st'),t('d2.note'),'URL'],...leadList().map(l=>{const h=l.h;return[cjk()?h.mj:h.me,h.no,prefN(h.p),h.y||'',h.m20||'',h.land0||'',h.price,h.price+l.r.buy,l.r.reno,l.r.hold,l.all,l.be,l.fee,t('hs.'+stOf(h.id)),D.h[h.id]?.nt,h.url]})]}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}
/* Private houses: add, edit, share with members, remove. */
const ohF=['town','price','m2','land','y','ly','url','about'];
function ohFill(o){D.oid=o?.id||'';for(const k of ohF){const v=o?.[k]||'';$('oh-'+k).value=k==='price'&&v?v.toLocaleString('en-US'):v}if(o)$('oh-p').value=o.p;$('oh-sh').checked=!!o?.shared;$('oh-msg').textContent=''}
async function ohSave(o){const r=await put('/own',o);if(r)await load().catch(()=>{});return r}
function startOwn(){
$('oh-form').onsubmit=async e=>{e.preventDefault();const v=k=>$('oh-'+k).value.trim(),u=v('url');
if(!v('town')||!(num(v('price'))>0)){$('oh-msg').textContent=t('oh.need');return}if(u&&!/^https?:\/\/\S+$/.test(u)){$('oh-msg').textContent=t('oh.bad');return}
const r=await ohSave({...(D.oid?{id:D.oid}:{}),p:$('oh-p').value,town:v('town'),price:num(v('price')),m2:num(v('m2')),land:num(v('land')),y:num(v('y')),ly:v('ly'),url:u,about:$('oh-about').value,shared:$('oh-sh').checked});
if(!r){$('oh-msg').textContent=$('ld-msg').textContent;return}ohFill();$('oh-box').open=false;D.f={pref:'',max:0,sort:'1',which:'full',st:''};$('ld-max').value='';D.n=12;rLeads();$('ld-list').querySelector(`[data-id="${r.id}"]`)?.scrollIntoView({block:'center'})};
$('oh-no').onclick=()=>{ohFill();$('oh-box').open=false;rLeads()};
$('ld-list').addEventListener('click',async e=>{const d=e.target.dataset,id=d.osh||d.oed||d.odl,o=D.own.find(o=>o.id===id);if(!o)return;
if(d.osh)ohSave({...o,shared:!o.shared});else if(d.oed){ohFill(o);$('oh-box').open=true;rLeads();$('oh-box').scrollIntoView({block:'start'});$('oh-town').focus({preventScroll:true})}
else if(d.sure){if(await put('/own-delete',{id})){if(D.oid===id)ohFill();await load().catch(()=>{})}}else{d.sure=1;e.target.textContent=t('pe.delq')}})}
function startLeads(){startOwn();
$('ld-tabs').onclick=e=>{const k=e.target.dataset.tab;if(k){D.tab=k;rLeads();$('ld-tabs').querySelector(`[data-tab=${k}]`).focus()}};
$('ld-sum').onclick=e=>{const b=e.target.closest('button');if(b){D.f.st=D.f.st===b.dataset.st?'':b.dataset.st;D.n=12;rLeadList();$('ld-sum').querySelector(`[data-st=${b.dataset.st}]`).focus()}};
for(const k of['pref','sort','which'])$('ld-'+k).onchange=e=>{D.f[k]=e.target.value;D.n=12;rLeadList()};
$('ld-max').oninput=e=>{D.f.max=num(e.target.value);D.n=12;rLeadList()};$('ld-max').onchange=()=>{$('ld-max').value=D.f.max?D.f.max.toLocaleString('en-US'):''};
$('ld-reset').onclick=()=>{D.f={pref:'',max:0,sort:'1',which:'full',st:''};D.n=12;$('ld-max').value='';rLeads()};
$('ld-more').onclick=()=>{const n=D.n;D.n+=12;rLeadList();$('ld-list').children[n]?.querySelector('select').focus()};
$('ld-list').addEventListener('toggle',e=>{const d=e.target,id=d.dataset?.id;if(d.tagName!=='DETAILS'||!id)return;D.open[id]=d.open;if(d.open&&!d.querySelector('.lb').innerHTML)d.querySelector('.lb').innerHTML=sheetHTML(leadCosts().find(l=>l.h.id===id))},true);
$('ld-list').onchange=e=>{const d=e.target.dataset;if(d.hs){setH(d.hs,{st:e.target.value});rLeadList();$('hs-'+d.hs)?.focus()}else if(d.hn)setH(d.hn,{nt:e.target.value})};
document.querySelectorAll('[data-dl]').forEach(b=>b.onclick=download);
$('b-read').onclick=()=>{const o=readBuyer($('b-text').value),ok=Object.values(o).some(Boolean);if(o.n)$('b-n').value=o.n;if(o.m)$('b-m').value=o.m;for(const k of['budget','where','time','goal'])if(o[k])$('b-'+k).value=o[k];$('b-nt').value=o.nt||'';$('b-msg').textContent=t(ok?'d2.readok':'d2.readno')};
$('b-form').onsubmit=async e=>{e.preventDefault();const n=$('b-n').value.trim();if(!n){$('b-msg').textContent=t('d2.need');$('b-n').focus();return}
const p=await put('/buyer',{n,m:$('b-m').value,budget:$('b-budget').value,where:$('b-where').value,time:$('b-time').value,goal:$('b-goal').value,st:'new',nt:$('b-nt').value});if(!p){$('b-msg').textContent=$('ld-msg').textContent;return}D.b=[p,...D.b];$('b-form').reset();$('b-msg').textContent='';rLeads();$('b-n').focus()};
$('b-list').onchange=e=>{const d=e.target.dataset,id=d.bs||d.bn;if(id){D.b=D.b.map(p=>p.id===id?{...p,[d.bs?'st':'nt']:e.target.value}:p);put('/buyer',{id,[d.bs?'st':'nt']:e.target.value})}};
$('b-list').onclick=async e=>{const d=e.target.dataset;if(d.fit){D.tab='h';D.f={pref:'',max:CAP[d.fit]>=1e12?0:CAP[d.fit],sort:'1',which:'full',st:''};D.n=12;rLeads();scrollTo(0,0)}else if(d.bd){if(d.sure){if(await put('/buyer-delete',{id:d.bd})){D.b=D.b.filter(p=>p.id!==d.bd);rLeads()}}else{d.sure=1;e.target.textContent=t('d2.delq')}}}}
