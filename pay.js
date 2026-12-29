/* Paid services with a fixed price, and the test checkout (#pay).
   Prices live in OFFERS in content.js. To sell another service: add it to OFFERS, add its name and text below
   ('sv.9', 'sv.9p' in all three languages), then add its key to SV, SVN and GROUPS in services.js.
   This is a test checkout. It has no card fields, takes no money and sends nothing by itself.
   To take real payments, replace the test button with a payment link from Coco Realty's own Stripe or PayPal account. */
Object.assign(T.en,{
'sv.6':'Video call','sv.6p':'30 minutes with Coco Realty, in English or Japanese. Bring a house you like or just your questions. If you order a house report afterwards, the price of the call comes off it.',
'sv.7':'House report','sv.7p':'A person checks one house from the desk: the listing, the size, rebuilding rules, road access, flood and landslide maps, and likely repairs. You get it in writing. It is not a structural inspection or a valuation.',
'sv.8':'Repair management','sv.8p':'Quotes from contractors, a schedule, progress checks and photos while the work is done. The contractor is paid separately.',
'sg.1':'Before you buy','sg.2':'Buying, repairs and care','sg.3':'For investors',
'sv.ex':'Example price','sv.pct':'{n}% of the repair cost','sv.mon':'{v} a month','sv.set':'plus {v} once to set up','sv.about':'about {v}','sv.ask':'Ask about this house','sv.rep':'Order a checked report',
'py.buy':'Order (test)','py.t':'Test checkout','py.p':'This shows how ordering would work. No card is asked for and nothing is charged.','py.what':'Service','py.sum':'Your order','py.set':'Setting up bills, taxes and keys, once','py.m1':'First month','py.tot':'Total today','py.then':'Then {v} a month. The visit schedule is agreed in writing first.',
'py.day':'Day you prefer','py.time':'Time of day','py.t1':'Morning','py.t2':'Afternoon','py.t3':'Evening','py.tz':'Your time zone: {z}','py.when':'Preferred time',
'py.go':'Finish the test order','py.ed':'Choose a day from tomorrow onward.','py.eh':'Enter a link, a listing number or a town.','py.done':'Test order finished. Nothing was charged.','py.donep':'This is the message Coco Realty would get. Nothing is sent or booked unless you send it yourself.','py.hi':'TEST ORDER from the demo website. Nothing has been paid.',
'rc.t':'These repairs are estimates','rc.p':'Have a person check this house before you rely on the numbers.'});
Object.assign(T.ja,{
'sv.6':'ビデオ相談','sv.6p':'ココリアルティとの30分のビデオ通話です。英語または日本語で対応します。気になる物件のことでも、ご質問だけでも構いません。後から物件レポートをご注文の場合、相談料をその代金から差し引きます。',
'sv.7':'物件レポート','sv.7p':'担当者が1件の物件を机上で調査します。掲載内容、面積、再建築の可否、接道、洪水や土砂災害のハザードマップ、想定される修繕を書面でお渡しします。建物状況調査(インスペクション)や不動産鑑定ではありません。',
'sv.8':'修繕の管理','sv.8p':'業者の見積もり、日程の調整、進み具合の確認、工事中の写真でのご報告を行います。工事代金は別途です。',
'sg.1':'購入の前に','sg.2':'購入、修繕、管理','sg.3':'投資家の方へ',
'sv.ex':'料金例','sv.pct':'修繕費の{n}%','sv.mon':'月額{v}','sv.set':'初回のみ設定費用{v}','sv.about':'約{v}','sv.ask':'この物件について相談する','sv.rep':'物件レポートを注文する',
'py.buy':'注文する(テスト)','py.t':'テスト注文','py.p':'ご注文の流れを確認するためのページです。カード情報の入力はなく、請求も発生しません。','py.what':'サービス','py.sum':'ご注文内容','py.set':'公共料金、税金、鍵の設定(初回のみ)','py.m1':'初月分','py.tot':'本日の合計','py.then':'以後は月額{v}です。訪問の頻度は事前に書面で決めます。',
'py.day':'ご希望の日','py.time':'時間帯','py.t1':'午前','py.t2':'午後','py.t3':'夜','py.tz':'お使いのタイムゾーン: {z}','py.when':'ご希望の日時',
'py.go':'テスト注文を完了する','py.ed':'明日以降の日付を選んでください。','py.eh':'リンク、物件番号、または町名を入力してください。','py.done':'テスト注文が完了しました。請求はありません。','py.donep':'ココリアルティに届くメッセージの見本です。ご自身で送信しない限り、送信も予約もされません。','py.hi':'【テスト注文】デモサイトからの注文です。お支払いは発生していません。',
'rc.t':'修繕費は概算です','rc.p':'この金額で判断する前に、担当者による確認をおすすめします。'});
Object.assign(T.zh,{
'sv.6':'視訊諮詢','sv.6p':'與Coco Realty進行30分鐘視訊，可使用英文或日文。可以討論您喜歡的房屋，也可以只提問。之後若訂購房屋報告，諮詢費會從報告費用中扣除。',
'sv.7':'房屋報告','sv.7p':'由專人以書面資料查核一間房屋：刊登內容、面積、能否重建、道路、洪水與土石流災害地圖，以及可能的修繕，並提供書面報告。這不是結構檢測，也不是估價。',
'sv.8':'修繕管理','sv.8p':'向承包商取得報價、安排時程、查看進度，施工期間附上照片。工程款另計。',
'sg.1':'購買之前','sg.2':'購買、修繕與管理','sg.3':'投資人專區',
'sv.ex':'範例價格','sv.pct':'修繕費的{n}%','sv.mon':'每月{v}','sv.set':'另加一次性設定費{v}','sv.about':'約{v}','sv.ask':'詢問這間房屋','sv.rep':'訂購房屋報告',
'py.buy':'訂購（測試）','py.t':'測試結帳','py.p':'此頁展示訂購流程。不需輸入信用卡，也不會收費。','py.what':'服務','py.sum':'您的訂單','py.set':'設定水電、稅金與鑰匙（一次性）','py.m1':'第一個月','py.tot':'今日合計','py.then':'之後每月{v}。到訪頻率會先以書面約定。',
'py.day':'希望的日期','py.time':'時段','py.t1':'上午','py.t2':'下午','py.t3':'晚上','py.tz':'您的時區：{z}','py.when':'希望的時間',
'py.go':'完成測試訂單','py.ed':'請選擇明天以後的日期。','py.eh':'請輸入連結、物件編號或城鎮名稱。','py.done':'測試訂單已完成，沒有收取任何費用。','py.donep':'以下是Coco Realty會收到的訊息。除非您自行傳送，否則不會送出，也不會預約。','py.hi':'【測試訂單】來自示範網站，尚未支付任何費用。',
'rc.t':'修繕費為估算','rc.p':'依賴這些數字之前，請先由專人確認這間房屋。'});
const PAY=Object.keys(OFFERS).filter(k=>OFFERS[k].yen);
let P={k:PAY[0],id:'',ord:null};
/* The same amount in the visitor's currency, using the rate from the calculator. */
const near=n=>S.lang!=='ja'&&S.cur&&S.fx>0?t('sv.about',{v:S.cur+' '+Math.round(n/S.fx).toLocaleString('en-US')}):'';
function priceHTML(k){const o=OFFERS[k];if(k==='sheet')return esc(t('sv.free'));if(!o||!(o.yen||o.pct))return esc(t('sv.price'));
const main=o.pct?t('sv.pct',{n:o.pct}):o.month?t('sv.mon',{v:full(o.yen)}):full(o.yen),more=[o.setup&&t('sv.set',{v:full(o.setup)}),o.yen&&!o.month&&near(o.yen)].filter(Boolean);
return `${esc(main)}${more.map(x=>`<small>${esc(x)}</small>`).join('')}${EXAMPLE_PRICES?`<small class="ex">${esc(t('sv.ex'))}</small>`:''}`}
const due=k=>OFFERS[k].yen+(OFFERS[k].setup||0),dayStr=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tomorrow=()=>{const d=new Date();d.setDate(d.getDate()+1);return dayStr(d)};
const zone=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch{return'UTC'}};
const payMsg=o=>[t('py.hi'),`${t('sv.want')}: ${t('sv.'+SVN[o.k])}`,`${t('py.tot')}: ${full(due(o.k))}`,OFFERS[o.k].month&&t('py.then',{v:full(OFFERS[o.k].yen)}),o.day&&`${t('py.when')}: ${o.day}, ${t('py.t'+o.time)} (${o.zone})`,o.house&&`${t('sv.house')}: ${o.house}`,o.url,`${t('m.name')}: ${o.n}`,`${t('sv.mail')}: ${o.m}`].filter(Boolean).join('\n');
function rPay(){const k=P.k,o=OFFERS[k],call=k==='call',n='sv.'+SVN[k];
$('py-tabs').setAttribute('aria-label',t('py.what'));$('py-tabs').innerHTML=PAY.map(x=>`<button type="button" data-pay="${x}" aria-pressed="${x===k}">${t('sv.'+SVN[x])}</button>`).join('');
const rows=o.month?[[t('py.set'),o.setup],[t('py.m1'),o.yen]]:[[t(n),o.yen]];
$('py-sum').innerHTML=`<h2>${t('py.sum')}</h2><div><b>${t(n)}</b><p>${t(n+'p')}</p></div><dl class="fig">${rows.filter(r=>r[1]).map(([a,v])=>`<div><dt>${a}</dt><dd>${full(v)}</dd></div>`).join('')}<div class="tot"><dt>${t('py.tot')}</dt><dd>${full(due(k))}</dd></div></dl><p class="sm">${[[EXAMPLE_PRICES&&t('sv.ex'),near(due(k))].filter(Boolean).join(cjk()?'、':', '),o.month&&t('py.then',{v:full(o.yen)})].filter(Boolean).join('<br>')}</p>`;
$('py-call').hidden=!call;$('pyh').hidden=!call;$('py-day').min=tomorrow();opts('py-time',['1','2','3'].map(x=>[x,t('py.t'+x)]),$('py-time').value||'1');$('py-tz').textContent=t('py.tz',{z:zone()});
const h=P.id&&realBy(P.id);if(h)$('py-house').value=houseLine(h);
$('py-out').innerHTML=P.ord?`<h3 tabindex="-1">${t('py.done')}</h3><p class="mute">${t('py.donep')}</p><pre>${esc(payMsg(P.ord))}</pre><div class="row">${send(payMsg(P.ord))}</div>`:''}
function buy(k,id){P={k,id:id||'',ord:null};if(!id)$('py-house').value='';rPay();if(location.hash!=='#pay')location.hash='pay'}
function startPay(){
document.addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(b)buy(b.dataset.buy,b.dataset.house)});
$('py-tabs').onclick=e=>{const k=e.target.dataset.pay;if(k){P={...P,k,ord:null};for(const x of['pye1','pye2','pye3','pye4'])$(x).textContent='';rPay();$('py-tabs').querySelector(`[data-pay=${k}]`).focus()}};
$('py-house').oninput=()=>{P.id=''};
$('py-form').onsubmit=e=>{e.preventDefault();const v=x=>$('py-'+x).value.trim(),call=P.k==='call',day=v('day'),house=v('house');
if(!formCheck([['py-day',call&&!(day>=tomorrow()),'pye1','py.ed'],['py-house',!call&&!house,'pye2','py.eh'],['py-n',!v('n'),'pye3','sv.e2'],['py-m',!okContact(v('m')),'pye4','sv.e3']]))return;
const h=P.id&&realBy(P.id);P.ord={k:P.k,day:call?day:'',time:v('time'),zone:zone(),house,url:h?h.url:'',n:v('n'),m:v('m')};rPay();$('py-out').querySelector('h3').focus()}}
