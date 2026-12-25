/* Costs and taxes for buying, repairing, holding and selling a house in Japan as a private individual.
   Rates checked 25 December 2026. Every figure is an estimate. Change a rate here and the whole site follows.
   land/building "assessed" values are the municipal values (固定資産税評価額), not market prices. */
const RATE={
 regLand:.015,regBuild:.02,            // registration and licence tax. Land 1.5% to 31 Mar 2029. 0.3% building rate is for owner-occupiers only
 acq:.03,acqLandShare:.5,              // acquisition tax 3%, land base halved, both to 31 Mar 2027
 acqMinLand:160000,acqMinBuild:340000, // no acquisition tax below these bases (from 1 Apr 2026)
 fix:.014,city:.003,                   // fixed asset tax, city planning tax ceiling
 minLand:300000,minBuild:200000,       // no annual tax below these bases
 shortHome:.3963,shortAway:.3063,longHome:.20315,longAway:.15315, // gain tax: living in Japan / abroad
 withhold:.1021,vat:.1};
const STAMP=[[1e4,0],[5e5,200],[1e6,500],[5e6,1000],[1e7,5000],[5e7,10000],[1e8,30000],[5e8,60000],[1e9,160000],[5e9,320000],[Infinity,480000]]; // reduced table to 31 Mar 2027
const stamp=p=>p>0?STAMP.find(([m])=>p<=m)[1]:0;
const feeOf=p=>p<=0?0:p<=8e6?330000:Math.round((p*.03+60000)*(1+RATE.vat)); // legal ceiling, tax included
const f100=n=>Math.floor(n/100)*100,f1000=n=>Math.floor(n/1000)*1000;
const ITEMS=['roof','wet','elec','quake','floor','inside','outside','drain','clear','garden'];
const SPLIT={light:[0,.35,.08,0,.08,.3,.07,0,.08,.04],mid:[.14,.24,.1,.1,.1,.16,.06,.03,.05,.02],heavy:[.2,.17,.09,.16,.12,.12,.06,.03,.04,.01]};
const PER_M2={light:20000,mid:60000,heavy:85000};
const renoOf=(cd,total)=>Object.fromEntries(ITEMS.map((k,i)=>[k,Math.round(total*SPLIT[cd][i]/1e4)*1e4]));
const regTax=k=>f100(f1000(k.vl)*RATE.regLand)+f100(f1000(k.vb)*RATE.regBuild);
const acqTax=k=>{const l=k.vl*RATE.acqLandShare;return (l<RATE.acqMinLand?0:f100(f1000(l)*RATE.acq))+(k.vb<RATE.acqMinBuild?0:f100(f1000(k.vb)*RATE.acq))};
const yearTax=k=>{const small=k.land>200?200/k.land:1,big=1-small,base=k.vl*(small/6+big/3),cityBase=k.vl*(small/3+big*2/3),L=base>=RATE.minLand,B=k.vb>=RATE.minBuild;
 return f100((L?f1000(base)*RATE.fix:0)+(B?f1000(k.vb)*RATE.fix:0)+(k.city?((L?f1000(cityBase):0)+(B?f1000(k.vb):0))*RATE.city:0))};
/* Long-term only when owned more than five years on 1 January of the year of sale. */
const isLong=(months,today=new Date())=>{const sell=new Date(today.getFullYear(),today.getMonth()+months,1),five=new Date(today.getFullYear()+5,today.getMonth(),today.getDate());return new Date(sell.getFullYear(),0,1)>five};
function calc(k,today){const ov=k.ov||{},o=(n,v)=>ov[n]??v,r={};
 r.agentB=o('agentB',feeOf(k.price));r.stampB=o('stampB',stamp(k.price));r.regT=o('regT',regTax(k));r.acqT=o('acqT',acqTax(k));r.ptax=o('ptax',yearTax(k));
 r.buy=r.agentB+r.stampB+r.regT+r.acqT+k.scriv+k.admin;
 const items=ITEMS.reduce((a,i)=>a+(k.reno[i]||0),0);r.spare=Math.round(items*k.cont/100);r.reno=items+r.spare;
 r.year=r.ptax+k.ins+k.up*12;r.hold=Math.round(r.year*k.months/12);
 r.keep=k.price+r.buy+r.reno+r.year*k.years;r.first=k.price+r.buy+r.reno;
 r.agentS=o('agentS',feeOf(k.sale));r.stampS=o('stampS',stamp(k.sale));r.sell=k.sale>0?r.agentS+r.stampS+k.prep:0;
 r.cash=r.first+r.hold;
 r.long=isLong(k.months,today);r.rate=r.long?(k.home?RATE.longHome:RATE.longAway):(k.home?RATE.shortHome:RATE.shortAway);
 r.gain=k.sale-(k.price+r.agentB+r.stampB+r.regT+r.acqT+k.scriv+r.reno)-(r.agentS+r.stampS);
 r.tax=k.sale>0&&r.gain>0?f100(r.gain*r.rate):0;
 r.profit=k.sale-r.cash-r.sell-r.tax;r.roi=r.cash?r.profit/r.cash*100:0;
 r.held=k.home?0:Math.floor(k.sale*RATE.withhold);return r}
const root=(f,lo,hi)=>{for(let i=0;i<60;i++){const m=(lo+hi)/2;f(m)>=0?hi=m:lo=m}return Math.ceil(hi/1e4)*1e4};
const breakEven=(k,t)=>root(s=>calc({...k,sale:s},t).profit,1e4,1e10);
const maxPrice=(k,t)=>{const g=p=>calc({...k,price:p},t).profit;if(g(1)<0)return 0;let lo=0,hi=1e10;for(let i=0;i<60;i++){const m=(lo+hi)/2;g(m)>=0?lo=m:hi=m}return Math.floor(lo/1e4)*1e4};
const scaled=(k,reno,sale)=>({...k,sale:k.sale*sale,reno:Object.fromEntries(ITEMS.map(i=>[i,(k.reno[i]||0)*reno]))});
