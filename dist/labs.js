'use strict';
let labGroup='すべて';
const labMemory=new Map(),labPins=new Map();
const LabMath={
 seats(votes,n,divisorStep=1){const seats=votes.map(()=>0),order=[];for(let k=0;k<n;k++){let win=0;for(let i=1;i<votes.length;i++)if(votes[i]*(divisorStep*seats[win]+1)>votes[win]*(divisorStep*seats[i]+1))win=i;const divisor=divisorStep*seats[win]+1;seats[win]++;order.push({party:win,divisor,quotient:votes[win]/divisor})}return {seats,order}},
 allocation(weights){const sum=weights.reduce((a,b)=>a+b,0);return sum?weights.map(v=>100*v/sum):weights.map(()=>100/weights.length)},
 majority(groups,order){const ranks=[[0,1,2],[1,2,0],[2,0,1]],pairs=[[0,1],[1,2],[2,0]];const duel=(a,b)=>{let av=0,bv=0;ranks.forEach((r,i)=>{if(r.indexOf(a)<r.indexOf(b))av+=groups[i];else bv+=groups[i]});return {a,b,av,bv,winner:av===bv?null:av>bv?a:b}};const pair=pairs[order],first=duel(...pair),third=[0,1,2].find(i=>!pair.includes(i)),last=first.winner===null?null:duel(first.winner,third);return {pairs:pairs.map(p=>duel(...p)),first,last,winner:last?.winner??null}},
 average(last){const values=[2,3,4,5,last].sort((a,b)=>a-b);return {values,mean:values.reduce((a,b)=>a+b,0)/5,median:values[2]}},
 base(p){const red=1000*p/100,truePositive=red*.9,falsePositive=(1000-red)*.1;return {red,truePositive,falsePositive,posterior:truePositive/(truePositive+falsePositive)*100}},
 mix(a,b){return {a:(a*.9+(100-a)*.3),b:(b*.8+(100-b)*.2)}},
 packing(w,h,rotate){if(rotate)[w,h]=[h,w];return {w,h,cols:Math.floor(40/w),rows:Math.floor(30/h),count:Math.floor(40/w)*Math.floor(30/h)}},
 selection(p,w,t){const x=p/100*Math.pow(w,t);return 100*x/(x+1-p/100)},
 parallel(start){return Math.max(start+30,25)+5},
 clock(minutes){minutes=(Math.round(minutes)%1440+1440)%1440;return `${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`},
 unpaid(hours,opportunity,replacement){return {opportunity:hours*52*opportunity,replacement:hours*52*replacement}},
 contrast(paper,mark){return paper<=0?0:Math.max(-100,Math.min(100,(paper-mark)/paper*100))},
 equalize(a,b,rate){const high=Math.max(a,b),low=Math.min(a,b),transfer=(high-low)*rate/200,values=a>=b?[a-transfer,b+transfer]:[a+transfer,b-transfer];return {values,transfer,total:a+b,gap:Math.abs(values[0]-values[1])}},
 training(weights,weeks){const shares=this.allocation(weights);return {shares,weeks:shares.map(p=>p*weeks/100)}},
 seating(size,mix,rotate){
  const people=Array.from({length:12},(_,i)=>({id:i,group:'ABC'[Math.floor(i/4)]}));
  const first=mix?Array.from({length:12},(_,i)=>people[(i%3)*4+Math.floor(i/3)]):people;
  const rounds=[first];if(rotate)rounds.push(Array.from({length:12},(_,i)=>first[(i*5)%12]));
  const contacts=new Set(),cross=new Set();
  const tables=rounds.map(round=>Array.from({length:Math.ceil(12/size)},(_,t)=>round.slice(t*size,(t+1)*size)));
  for(const round of tables)for(const table of round)for(let i=0;i<table.length;i++)for(let j=i+1;j<table.length;j++){
   const key=[table[i].id,table[j].id].sort((a,b)=>a-b).join('-');contacts.add(key);if(table[i].group!==table[j].group)cross.add(key);
  }
  return {tables,contacts:contacts.size,cross:cross.size};
 },
 fare(residents,visitors,capacity,response){const afterVisitors=visitors*(1-response/100);return {beforeRevenue:(residents+visitors)*230,afterRevenue:residents*200+afterVisitors*360,beforeOver:Math.max(0,residents+visitors-capacity),afterOver:Math.max(0,residents+afterVisitors-capacity),afterVisitors}},
 experience(background,choice,reflection,sensitive){return {supports:background+choice+reflection,risks:(choice?0:1)+(sensitive?1:0),background:!!background,choice:!!choice,reflection:!!reflection,sensitive:!!sensitive}},
 gift(rule,review,privateExit){const rows=[
  {price:2,family:0,reach:3,label:'所得差が取引量へ直結'},
  {price:0,family:0,reach:1,label:'不足は待機時間へ移る'},
  {price:0,family:3,reach:1,label:'愛情と役割期待が重なる'},
  {price:0,family:0,reach:2,label:'提供先と関係を切り離す'}
 ][rule];return {...rows,safeguards:review+privateExit,review:!!review,privateExit:!!privateExit}},
 rush(people,trains,capacity,shift){const peak=people*(1-shift/100),transport=trains*capacity;return {peak,shifted:people-peak,transport,rate:peak/transport*100}},
 market(growth,shares){const normalized=this.allocation([shares[0],shares[1],Math.max(0,100-shares[0]-shares[1])]);return {market:growth.reduce((a,b)=>a+b,0)/growth.length,store:growth.reduce((sum,g,i)=>sum+g*normalized[i]/100,0),shares:normalized}},
 cremation(index){return [
  {year:1873,label:'火葬を禁止',rate:null,note:'宗教政策だけでなく、煙・臭気をめぐる都市問題も背景にありました。'},
  {year:1875,label:'禁止を撤回',rate:null,note:'都市で埋葬場所を確保する負担も重なり、禁止は長く続きませんでした。'},
  {year:1925,label:'全国43.2%',rate:43.2,note:'火葬は存在していても、全国では土葬の方が多い時期でした。'},
  {year:1998,label:'全国約98.4%',rate:98.4,note:'施設と制度を伴って、火葬が全国的な標準になっていました。'},
  {year:2022,label:'全国99.99%超',rate:99.99,note:'死体の埋葬103件、火葬1,611,745件という行政報告から計算できます。'}
 ][index]}
};
function labRecord(id){return LAB_EXPERIMENTS.find(e=>e.id===id)}
function labDefaults(e){return Object.fromEntries(e.controls.map(c=>[c.key,c.value]))}
function labNormalize(e,values){return Object.fromEntries(e.controls.map(c=>{let value=Number(values[c.key]);if(!Number.isFinite(value))value=c.value;const min=c.type==='select'?0:c.min,max=c.type==='select'?c.options.length-1:c.max;return [c.key,Math.max(min,Math.min(max,value))]}))}
function labPalette(e){return LAB_GROUPS.find(g=>g.name===e.group)}
function labSVG(body,label){return `<svg viewBox="0 0 600 320" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}
function labText(x,y,text,size=20,color='currentColor',anchor='start'){return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(text)}</text>`}
const labColors=['#378e83','#bd685d','#7971a8'];
function labBar(y,label,value,color=labColors[0],suffix='%'){return `${labText(28,y+7,label,17)}<rect x="150" y="${y-14}" width="360" height="28" rx="4" fill="currentColor" opacity=".08"/><rect x="150" y="${y-14}" width="${3.6*value}" height="28" rx="4" fill="${color}"/>${labText(535,y+7,value.toFixed(1)+suffix,17)}`}
function labDots(percent,color='#508c6b'){return Array.from({length:100},(_,i)=>`<circle cx="${78+i%10*49}" cy="${30+Math.floor(i/10)*27}" r="8" fill="${i<Math.round(percent)?color:'#c7c7c0'}"/>`).join('')}
const labPivotPoints = [[130,143],[182,112],[300,162],[418,112],[470,143],[236,89],[364,89],[300,70],[300,43],[258,206],[342,206],[232,259],[368,259]];
const labPivotLinks = [[0,1],[1,5],[4,3],[3,6],[5,6],[5,7],[6,7],[7,8],[5,2],[6,2],[2,9],[2,10],[9,11],[10,12]];
const labPivotNames = ['左手','左ひじ','腰','右ひじ','右手','左肩','右肩','首','頭','左膝','右膝','左足','右足'];
const labPivotDefaults = [
 {pins:[50], loads:[{at:12,angle:90,force:60}]},
 {pins:[2], loads:[{at:0,angle:90,force:60}]}
];
const labPivotPresets = [
 {name:'左右の力がつり合う',mode:0,pins:[50],loads:[{at:15,angle:90,force:60},{at:85,angle:90,force:60}]},
 {name:'板を２か所で固定',mode:0,pins:[25,75],loads:[{at:90,angle:90,force:70}]},
 {name:'足を固定して手を動かす',mode:1,pins:[11,12],loads:[{at:0,angle:270,force:65}]}
];
function labPivotState(v) {
 return v.scenes?.[v.mode] || labPivotDefaults[v.mode];
}
function labPivotConditions(v) {
 const {pins,loads}=labPivotState(v);
 const position=at=>v.mode?labPivotNames[at]:`左端から${at}%`;
 return `支点 ${pins.map(position).join('、') || 'なし'} / 力 ${loads.map(({at,angle,force})=>`${position(at)}・${angle}°・${force}%`).join('、') || 'なし'}`;
}
function labPivotVector({angle,force}) {
 const rad=angle*Math.PI/180;
 return [Math.cos(rad)*force,Math.sin(rad)*force];
}
function labPivotPose(fixed, loads) {
 const pose=labPivotPoints.map(point=>[...point]);
 for (const load of loads) {
  if (fixed.has(load.at)) continue;
  const [dx,dy]=labPivotVector(load);
  pose[load.at][0]+=dx*.35;
  pose[load.at][1]+=dy*.35;
 }
 const lengths=labPivotLinks.map(([a,b])=>Math.hypot(labPivotPoints[b][0]-labPivotPoints[a][0],labPivotPoints[b][1]-labPivotPoints[a][1]));
 for (let pass=0;pass<180;pass++) {
  labPivotLinks.forEach(([a,b],i)=>{
   const moveA=fixed.has(a)?0:1,moveB=fixed.has(b)?0:1;
   const dx=pose[b][0]-pose[a][0],dy=pose[b][1]-pose[a][1],length=Math.hypot(dx,dy);
   if ((!moveA&&!moveB)||!length) return;
   const correction=(length-lengths[i])/length/(moveA+moveB);
   pose[a][0]+=dx*correction*moveA;
   pose[a][1]+=dy*correction*moveA;
   pose[b][0]-=dx*correction*moveB;
   pose[b][1]-=dy*correction*moveB;
  });
 }
 return pose;
}
function labPivotBoard(pins,loads) {
 const origin=pins[0]??50;
 const sum=loads.reduce((total,load)=>{
  const [dx,dy]=labPivotVector(load);
  return {x:total.x+dx,y:total.y+dy,moment:total.moment+dy*(load.at-origin)/100};
 },{x:0,y:0,moment:0});
 const angle=pins.length<2?Math.atan(sum.moment/85)*.79:0;
 const shift=value=>Math.atan(value/50)*33;
 const point=at=>{
  const distance=(at-origin)*3.9;
  return [105+origin*3.9+distance*Math.cos(angle)+(pins.length?0:shift(sum.x)),150+distance*Math.sin(angle)+(pins.length?0:shift(sum.y))];
 };
 return {point,...sum,angle};
}
function labPivotNearest(mode,x,y) {
 if (!mode) return Math.abs(y-150)<=42&&x>=75&&x<=525
  ? Math.max(0,Math.min(100,Math.round((x-105)/3.9))) : null;
 const distances=labPivotPoints.map(([px,py])=>Math.hypot(px-x,py-y));
 const nearest=Math.min(...distances);
 return nearest<=29?distances.indexOf(nearest):null;
}
function labPivotModel(v) {
 const {pins,loads}=labPivotState(v);
 const active=loads.filter(load=>load.force);
 const board=labPivotBoard(pins,active);
 const pose=v.mode?labPivotPose(new Set(pins),active):null;
 const point=at=>v.mode?pose[at]:board.point(at);
 const line=(a,b)=>`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
 const drawing=(get,ink,opacity)=>v.mode
  ? `<g opacity="${opacity}"><path d="${labPivotLinks.map(([a,b])=>line(get(a),get(b))).join(' ')}" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><circle cx="${get(8)[0]}" cy="${get(8)[1]}" r="14" fill="${ink}"/></g>`
  : `<path d="${line(get(0),get(100))}" fill="none" stroke="${ink}" stroke-width="16" stroke-linecap="round" opacity="${opacity}"/>`;
 const rest=at=>v.mode?labPivotPoints[at]:[105+at*3.9,150];
 const guides=v.mode?labPivotPoints.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#8aa8ac"/>`).join(''):
  [0,25,50,75,100].map(at=>labText(rest(at)[0],181,at+'%',13,'#48696f','middle')).join('');
 const markers=pins.map((at,i)=>{
  const [x,y]=point(at);
  return `<circle cx="${x}" cy="${y}" r="14" fill="#1d647c" stroke="#fff" stroke-width="2"/>${labText(x,y+5,i+1,14,'white','middle')}`;
 }).join('');
 const arrows=loads.map((load,i)=>{
  if (!load.force) return '';
  const [x,y]=point(load.at),[dx,dy]=labPivotVector({...load,force:1});
  const length=25+load.force*.25,tip=17, tail=tip+length;
  const color=['#aa4825','#a53b72','#5450a7'][i];
  return `<path d="M${x-dx*tail} ${y-dy*tail}L${x-dx*tip} ${y-dy*tip}l${-dx*8-dy*5} ${-dy*8+dx*5}m${dx*8+dy*5} ${dy*8-dx*5}l${-dx*8+dy*5} ${-dy*8-dx*5}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>${labText(x-dx*(tail+9),y-dy*(tail+9)+4,i+1,14,color,'middle')}`;
 }).join('');
 const body=`<rect width="600" height="320" rx="14" fill="#edf6f5"/>`+
  Array.from({length:19},(_,i)=>`<path d="M${30+i*30} 22V298" stroke="#dbeae8"/>`).join('')+
  Array.from({length:10},(_,i)=>`<path d="M30 ${25+i*30}H570" stroke="#dbeae8"/>`).join('')+
  drawing(rest,'#73999e',.32)+guides+drawing(point,'#264d56',1)+markers+arrows;
 let result='力を追加するか、強さを上げてみましょう。';
 if (active.length) {
  if (v.mode) {
   const moved=pose.filter(([x,y],i)=>Math.hypot(x-labPivotPoints[i][0],y-labPivotPoints[i][1])>.5).length;
   result=moved?`位置が変わった点は ${moved}/13。薄い元の姿勢と比べてみましょう。`:'この条件では、関節の位置はほとんど変わりません。';
  } else if (pins.length>1) result='離れた２点以上が固定されているので、板は動きません。';
  else {
   const rotating=Math.abs(board.moment)>.05;
   const rotation=rotating?`合計モーメント ${board.moment.toFixed(1)}（${board.moment>0?'時計回り':'反時計回り'}）`:'合計モーメント 0（回転がつり合う）';
   result=pins.length?rotation+`。傾き ${(Math.abs(board.angle)*180/Math.PI).toFixed(1)}°。`:
    '支点なし・板の中央を基準に計算。'+rotation+`。合力の大きさ ${Math.hypot(board.x,board.y).toFixed(1)}。`;
  }
 }
 return {body,result:`支点 ${pins.length}/5 · 力 ${active.length}本。 ${result}`};
}

function labModel(id,v){let body='',result='',richVisual='';
 if(id==='pivot-playground'){
  ({body,result}=labPivotModel(v));
 }else if(id==='seats'){
  const votes=[v.a,v.b,v.c],n=v.n,{seats,order}=LabMath.seats(votes,n),total=v.a+v.b+v.c;
  body=seats.map((count,i)=>labBar(48+i*63,`${'ABC'[i]} ${count}席`,count/n*100,labColors[i])).join('');
  body+=order.map((s,i)=>`<circle cx="${45+i%10*53}" cy="${255+Math.floor(i/10)*32}" r="13" fill="${labColors[s.party]}"/>${labText(45+i%10*53,260+Math.floor(i/10)*32,'ABC'[s.party],13,'white','middle')}`).join('');
  result=`A ${seats[0]}席 / B ${seats[1]}席 / C ${seats[2]}席。得票率は ${votes.map((x,i)=>'ABC'[i]+' '+(x/total*100).toFixed(1)+'%').join('、')}。下の丸は席を得た順です。`;
 }else if(id==='budget'){
  const shares=LabMath.allocation([v.a,v.b,v.c]);body=shares.map((p,i)=>labBar(65+i*80,['学び','公園','交通'][i],p,labColors[i],'枚')).join('');
  result=shares.map((x,i)=>['学び','公園','交通'][i]+' '+x.toFixed(1)+'枚').join(' / ')+'。合計は100枚です（表示は小数1桁に丸めています）。';
 }else if(id==='majority'){
  const r=LabMath.majority([v.a,v.b,v.c],v.order);body=r.pairs.map((p,i)=>{const x=25+i*195;return `<rect x="${x}" y="35" width="170" height="185" rx="10" fill="${labColors[i]}" opacity=".15"/>${labText(x+85,90,'ABC'[p.a]+' 対 '+'ABC'[p.b],26,'currentColor','middle')}${labText(x+85,137,`${p.av} 対 ${p.bv}`,23,'currentColor','middle')}${labText(x+85,180,p.winner===null?'同票':'ABC'[p.winner]+' が多い',18,'currentColor','middle')}`}).join('');
  body+=labText(300,278,r.winner===null?'対決が同票で止まりました':'今回の順番の勝者：'+'ABC'[r.winner],26,'currentColor','middle');
  result=`人数は${v.a+v.b+v.c}人。最初の対決は${['A対B','B対C','C対A'][v.order]}。`+(r.winner===null?'同票のため勝者は決まりません。':'勝ち残り方式での最後の勝者は'+'ABC'[r.winner]+'です。');
 }else if(id==='wordorder'){
  const text=['6月10日までに、申し込みフォームを送ってください。','締め切りは6月10日です。','会場の席数を決めるために、参加人数を確認しています。'];
  // Keep each information unit independent, so only its order changes.
  text[0]='参加する方は、申し込みフォームを送ってください。';
  const order=[[0,1,2],[2,1,0],[1,0,2]][v.order];
  body=order.map((k,i)=>`<rect x="25" y="${15+i*100}" width="550" height="86" rx="8" fill="${labColors[k]}" opacity=".12"/>${labText(43,42+i*100,['すること','期限','理由'][k],16)}<foreignObject x="43" y="${51+i*100}" width="510" height="48"><div xmlns="http://www.w3.org/1999/xhtml" style="font:18px sans-serif;line-height:1.4">${esc(text[k])}</div></foreignObject>`).join('');
  richVisual='<div class="lab-word-stack">'+order.map(k=>`<div class="lab-word-unit" style="--word-ink:${labColors[k]}"><small>${['すること','期限','理由'][k]}</small>${esc(text[k])}</div>`).join('')+'</div>';
  result='最初に伝えるのは「'+['すること','理由','期限'][v.order]+'」。情報は同じで、順番だけが違います。';
 }else if(id==='ambiguity'){
  const person=(x,white)=>`<circle cx="${x}" cy="120" r="38" fill="#dbb09a"/><path d="M${x-43} 215Q${x} 155 ${x+43} 215V265H${x-43}Z" fill="#68908f"/><rect x="${x-53}" y="80" width="106" height="12" rx="5" fill="${white?'#fff':'#945756'}" stroke="#777"/><path d="M${x-33} 80v-35h66v35" fill="${white?'#fff':'#945756'}" stroke="#777"/>`;
  body=person(190,true)+person(410,v.scope===1)+labText(190,300,'女の子',18,'currentColor','middle')+labText(410,300,'男の子',18,'currentColor','middle');
  result=v.scope===0?'言い換え：白い帽子をかぶった女の子と、赤い帽子をかぶった男の子。':'言い換え：白い帽子をかぶった女の子と、同じく白い帽子をかぶった男の子。';
 }else if(id==='framing'){
  body=labDots(v.p);result=v.view===0?`${v.p}%が成功した。`:`${100-v.p}%が失敗した。`;result+=` どちらも成功${v.p}人・失敗${100-v.p}人、合計100人の同じ内訳です。`;
 }else if(id==='localtime'){
  const times=[v.hour*60-(v.mode===0?40:0),v.hour*60,v.hour*60+(v.mode===0?40:0)];
  body=times.map((m,i)=>{const x=105+i*195,angle=(m%720)/720*Math.PI*2;return `<circle cx="${x}" cy="138" r="73" fill="#fff9" stroke="currentColor" stroke-width="2"/><line x1="${x}" y1="138" x2="${x+Math.sin(angle)*43}" y2="${138-Math.cos(angle)*43}" stroke="currentColor" stroke-width="5"/><line x1="${x}" y1="138" x2="${x+Math.sin(m%60/60*Math.PI*2)*60}" y2="${138-Math.cos(m%60/60*Math.PI*2)*60}" stroke="currentColor" stroke-width="2"/>${labText(x,35,['西の町 125°','基準 135°','東の町 145°'][i],17,'currentColor','middle')}${labText(x,248,LabMath.clock(m),29,'currentColor','middle')}`}).join('');result=v.mode===0?'同じ瞬間でも、西と東の時計は80分違います。':'三つの町が同じ時刻を使うようにそろいました。';
 }else if(id==='barter'){
  body=`<path d="M120 230L300 70L480 230Z" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="8 8"/>`+[[120,230,'パン屋','欲しい：布'],[300,70,'仕立屋','欲しい：魚'],[480,230,'魚屋','欲しい：パン']].map(([x,y,name,want])=>`<circle cx="${x}" cy="${y}" r="52" fill="#fffc" stroke="currentColor"/>${labText(x,y-2,name,19,'currentColor','middle')}${labText(x,y+24,want,14,'currentColor','middle')}`).join('');
  if(v.token)body+=`<circle cx="300" cy="195" r="52" fill="#e4bc69"/>${labText(300,200,'共通の券',19,'#4b4128','middle')}`;else body+=labText(300,195,'三者同時なら？',17,'currentColor','middle');
  result=v.token?'共通の券をみんなが受け取るなら、欲しい物の一致する相手を待たず、売る時と買う時を分けられます。':'一対一では欲しい物が一致しません。ただし三者同時に輪をつくって交換する道はあります。';
 }else if(id==='evidence'){
  const papers=[['後年の回想','「5月、橋を渡った」'],['6月3日の日誌','「今日は渡り初め式」'],['4月28日の工事記録','「橋体工事、完了」']];
  body=papers.slice(0,v.set+1).map(([title,line],i)=>`<rect x="${25+i*190}" y="${35+i*14}" width="170" height="215" rx="4" fill="#fff8e8" stroke="#9e876c"/>${labText(38+i*190,78+i*14,title,14)}<foreignObject x="${38+i*190}" y="${110+i*14}" width="145" height="100"><div xmlns="http://www.w3.org/1999/xhtml" style="font:20px serif;line-height:1.7">${esc(line)}</div></foreignObject>`).join('');
  richVisual='<div><p class="lab-model-label">架空の町の資料を使った作例</p><div class="lab-paper-stack">'+papers.slice(0,v.set+1).map(([title,line])=>`<div class="lab-paper"><small>${esc(title)}</small><p>${esc(line)}</p></div>`).join('')+'</div></div>';
  result=['回想の5月だけでは、何をもって「開通」と呼んだのか分かりません。','5月と6月は矛盾でしょうか。通行した日と、式典の日が別だった可能性があります。','工事完成・実際の通行・式典。資料が記録する出来事を分けると、次に探したい証拠も変わります。'][v.set];
 }else if(id==='rgb'){
  const hex='#'+[v.r,v.g,v.b].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
  body=`<rect x="30" y="25" width="540" height="195" rx="12" fill="${hex}" stroke="#6b7783"/>`+[v.r,v.g,v.b].map((x,i)=>`<rect x="${30+i*183}" y="240" width="173" height="40" rx="4" fill="${['#d75252','#4e9a68','#5379c1'][i]}" opacity="${.15+.85*x/255}"/>${labText(116+i*183,267,['R','G','B'][i]+' '+x,18,'white','middle')}`).join('');result=`RGB（${v.r}, ${v.g}, ${v.b}） / ${hex.toUpperCase()}。上の大きな面が、三成分を組み合わせた画面の色です。`;
 }else if(id==='perspective'){
  body=`<rect width="600" height="${v.y}" fill="#b8d6de"/><rect y="${v.y}" width="600" height="${320-v.y}" fill="#ddd2b8"/><path d="M${v.x} ${v.y}L90 320H510Z" fill="#7a8b8a"/>`+Array.from({length:9},(_,i)=>`<path d="M${v.x} ${v.y}L${-180+i*120} 320" stroke="#f8f2dd" stroke-width="1.5" opacity=".65"/>`).join('')+Array.from({length:7},(_,i)=>`<path d="M0 ${v.y+(320-v.y)*((i+1)/8)**2}H600" stroke="#577078" opacity=".6"/>`).join('')+`<path d="M0 ${v.y}H600" stroke="#52696b" stroke-dasharray="8 5"/><circle cx="${v.x}" cy="${v.y}" r="8" fill="#b9594a"/>${labText(v.x,Math.max(24,v.y-16),'消失点',18,'#753b31','middle')}`;result=`消失点は横${v.x}、地平線は高さ${v.y}。奥へ延びる線が、一つの点に集まるよう描いています。`;
 }else if(id==='composition'){
  body=`<rect width="600" height="320" fill="#d5e3df"/><circle cx="480" cy="62" r="34" fill="#f3d48f"/><path d="M0 250L140 125L280 255L440 165L600 245V320H0Z" fill="#8cafa1"/><path d="M0 280Q280 155 600 280V320H0Z" fill="#597d73"/><circle cx="${v.x}" cy="${v.y-30}" r="19" fill="#d75f4d"/><path d="M${v.x} ${v.y-10}v42m0-23-23 22m23-22 23 22m-23 1-17 35m17-35 17 35" fill="none" stroke="#d75f4d" stroke-width="10" stroke-linecap="round"/>`;
  if(v.grid===0)body+='<path d="M200 0V320M400 0V320M0 106.67H600M0 213.33H600" stroke="white" stroke-width="1.5" stroke-dasharray="5 5"/>';
  result=`主役の位置：横${Math.round(v.x/6)}%、縦${Math.round(v.y/3.2)}%。余白がどちらに広がるかを比べてみましょう。`;
 }else if(id==='packing'){
  const p=LabMath.packing(v.w,v.h,v.rotate);body='<rect x="100" y="20" width="320" height="240" rx="3" fill="#fff9" stroke="currentColor" stroke-width="3"/>';
  for(let y=0;y<p.rows;y++)for(let x=0;x<p.cols;x++)body+=`<rect x="${102+x*p.w*8}" y="${22+y*p.h*8}" width="${p.w*8-4}" height="${p.h*8-4}" rx="5" fill="#d6ab7b" stroke="#977454"/>`;
  body+=labText(260,300,'棚 40 × 30 cm',22,'currentColor','middle');result=`${p.w} × ${p.h} cmを、横${p.cols}枚 × 縦${p.rows}枚 ＝ ${p.count}枚。同じ向きの格子配置での枚数です。`;
 }else if(id==='recipe'){
  const mult=v.people/2;body=[['きゅうり',mult,'本'],['ツナ',70*mult,'g'],['しょうゆ',.5*mult,'小さじ']].map(([label,num,unit],i)=>`${labText(30,60+i*85,label,22)}<rect x="170" y="${35+i*85}" width="${90*mult}" height="32" rx="6" fill="${labColors[i]}"/>${labText(480,60+i*85,(Math.round(num*100)/100)+' '+unit,21)}`).join('');result=`${v.people}人分は、2人分の${mult.toFixed(1)}倍。きゅうり${mult}本・ツナ${70*mult}g・しょうゆ小さじ${.5*mult}です。`;
 }else if(id==='parallel'){
  const total=LabMath.parallel(v.start),scale=6.4,x=90;body=[['洗濯機',v.start,30,0],['衣類整理',0,10,1],['荷物準備',10,15,1],['仕上げ',total-5,5,2]].map(([label,start,duration,c],i)=>`${labText(10,56+i*58,label,15)}<rect x="${x+start*scale}" y="${34+i*58}" width="${duration*scale}" height="29" rx="4" fill="${labColors[c]}"/>${labText(x+start*scale+8,55+i*58,duration+'分',14,'white')}`).join('');body+=labText(90,302,'0分',16)+labText(90+60*scale,302,'60分',16);result=`すべて終わるのは${total}分後。手作業は25分、洗濯機は${v.start+30}分後に終了し、その後5分で仕上げます。`;
 }else if(id==='average'){
  const m=LabMath.average(v.last);body=m.values.map((x,i)=>`<rect x="${60+i*105}" y="${260-x*4}" width="60" height="${x*4}" rx="5" fill="${i===4?'#bd685d':'#6e9b96'}"/>${labText(90+i*105,291,x+'分',18,'currentColor','middle')}`).join('');body+=`<path d="M30 ${260-m.mean*4}H580" stroke="#a25150" stroke-width="3"/><path d="M30 ${260-m.median*4}H580" stroke="#555796" stroke-width="3" stroke-dasharray="7 5"/>${labText(30,30,'赤：平均 / 紫の点線：中央値',17)}`;result=`平均 ${m.mean.toFixed(1)}分 / 中央値 ${m.median}分。元の五つの値は ${m.values.join('、')} 分です。`;
 }else if(id==='baserate'){
  const p=LabMath.base(v.p);body=`${labText(300,47,'反応した玉だけを集めると',23,'currentColor','middle')}<rect x="40" y="80" width="520" height="68" rx="8" fill="#c9c8bf"/><rect x="40" y="80" width="${520*p.posterior/100}" height="68" rx="8" fill="#bb6258"/>${labText(40,193,'本当に赤：'+p.truePositive.toFixed(1)+'個',21,'#994b43')}${labText(40,234,'白なのに反応：'+p.falsePositive.toFixed(1)+'個',21)}${labText(300,292,'赤い玉の割合 '+p.posterior.toFixed(1)+'%',26,'currentColor','middle')}`;result=`1000個中、赤${p.red.toFixed(0)}個。反応する赤は期待値${p.truePositive.toFixed(1)}個、白は${p.falsePositive.toFixed(1)}個。反応した中で本当に赤なのは${p.posterior.toFixed(1)}%です。`;
 }else if(id==='mix'){
  const m=LabMath.mix(v.a,v.b);body=labBar(70,'Aの全体',m.a,labColors[0])+labBar(135,'Bの全体',m.b,labColors[1])+labText(30,220,'易しい課題：A 90% / B 80%',21)+labText(30,260,'難しい課題：A 30% / B 20%',21);result=`全体ではA ${m.a.toFixed(1)}%、B ${m.b.toFixed(1)}%。`+(m.a<m.b?'難易度別ではAが高いのに、全体ではBが高い組合せです。':'現在の組合せでは、全体でもAが同等以上です。');
 }else if(id==='camouflage'){
  const bg=['#879770','#bba48b','#f2ece0'][v.background];body=`<rect width="600" height="320" fill="${bg}"/>`;
  if(v.background<2)body+=Array.from({length:20},(_,i)=>`<path d="M${i*37%600} ${i*79%320}q-45-38 12-75q50 45-12 75Z" fill="${v.background===0?'#768a5d':'#a68d77'}" opacity=".65"/>`).join('');
  body+='<path d="M255 233Q155 120 351 78Q425 200 255 233Z" fill="#8a9c64" stroke="#758655" stroke-width="3"/><path d="M244 245l99-154" stroke="#6d7c51" stroke-width="3"/>';result='葉の図形と色は同じまま、背景だけを「'+['葉が茂る場所','乾いた地面','明るい無地'][v.background]+'」へ変えました。';
 }else if(id==='selection'){
  const p=LabMath.selection(v.p,v.w,v.t);body=labDots(p,'#598756');result=`${v.t}世代後の緑の割合は ${p.toFixed(1)}%。最初は${v.p}%。1世代ごとに p′ = p×w / (p×w + 1−p) で更新します。丸の数は100個に丸めた図です。`;
 }else if(id==='limiting'){
  const values=[v.a,v.b,v.c],level=Math.min(...values);body=`<rect x="165" y="${275-level*2}" width="270" height="${level*2}" fill="#7bbdc7" opacity=".7"/>`+values.map((h,i)=>`<rect x="${165+i*90}" y="${275-h*2}" width="82" height="${h*2}" rx="4" fill="#a68158" opacity=".55" stroke="#725735"/>${labText(206+i*90,305,'ABC'[i]+' '+h+'%',18,'currentColor','middle')}`).join('')+`<path d="M148 ${275-level*2}H454" stroke="#266677" stroke-width="3" stroke-dasharray="5 4"/>`;
  result=`樽にためられる上限は${level}%。今の一番低い板は${values.map((x,i)=>x===level?'ABC'[i]:'').filter(Boolean).join('・')}です。`;
 }else if(id==='unpaid-work-value'){
  const values=LabMath.unpaid(v.hours,v.opportunity,v.replacement),selected=v.method?values.replacement:values.opportunity,max=Math.max(values.opportunity,values.replacement,1),scale=320/max;
  body=labText(36,48,'同じ '+v.hours+'時間/週を二つの式で評価',22)+
   `<rect x="190" y="82" width="${values.opportunity*scale}" height="54" rx="7" fill="${labColors[0]}"/><rect x="190" y="174" width="${values.replacement*scale}" height="54" rx="7" fill="${labColors[1]}"/>`+
   labText(36,116,'機会費用',19)+labText(36,208,'代替費用',19)+labText(522,116,(values.opportunity/10000).toFixed(0)+'万円/年',18,'currentColor','end')+labText(522,208,(values.replacement/10000).toFixed(0)+'万円/年',18,'currentColor','end')+
   `<path d="M170 ${v.method?201:109}h350" stroke="#2f3130" stroke-width="3" stroke-dasharray="6 5"/>`;
  result=`${v.method?'代替費用':'機会費用'}を表示：年 ${(selected/10000).toFixed(1)}万円。時間は同じで、使う時給が${v.method?v.replacement:v.opportunity}円です。`;
 }else if(id==='omr-reflectance'){
  const contrast=LabMath.contrast(v.paper,v.mark),read=v.mark<v.threshold;
  body=labText(34,45,'センサーへ戻る光',22)+labBar(92,'白紙',v.paper,labColors[0])+labBar(162,'マーク',v.mark,labColors[1])+`<path d="M${150+3.6*v.threshold} 61V198" stroke="#303b3d" stroke-width="3" stroke-dasharray="6 5"/>`+labText(150+3.6*v.threshold,224,'判定境界 '+v.threshold+'%',15,'currentColor','middle')+labText(300,276,read?'マークとして読む':'未記入として扱う',25,read?'#397665':'#a34f45','middle');
  result=`反射差 ${v.paper-v.mark}ポイント、PCS ${contrast.toFixed(1)}%。マーク反射率${v.mark}%は境界${v.threshold}%より${read?'低い':'高い'}ため、${read?'読取':'未記入'}判定です。`;
 }else if(id==='cremation-timeline'){
  const point=LabMath.cremation(v.milestone),years=[1873,1875,1925,1998,2022],x=55+v.milestone*122;
  body=`<path d="M55 126H543" stroke="#79614f" stroke-width="5"/>`+years.map((year,i)=>`<circle cx="${55+i*122}" cy="126" r="${i===v.milestone?15:8}" fill="${i===v.milestone?labColors[1]:'#b9a893'}"/>${labText(55+i*122,164,year,15,'currentColor','middle')}`).join('')+labText(300,52,point.label,28,'currentColor','middle')+
   (point.rate===null?labText(300,225,'この節目は割合ではなく制度の変更',20,'currentColor','middle'):`<rect x="80" y="205" width="440" height="38" rx="8" fill="#d9dfd8"/><rect x="80" y="205" width="${4.4*point.rate}" height="38" rx="8" fill="${labColors[0]}"/>${labText(300,232,'火葬 '+point.rate+'%',20,'white','middle')}`)+labText(x,105,'▼',18,labColors[1],'middle');
  result=`${point.year}年：${point.note} ${v.lens?'制度・都市・施設の条件も重ねます。':'信仰だけで、この変化を説明できるか問い直します。'}`;
 }else if(id==='consent-interface'){
  const accept=1,reject=1+v.steps,acceptColor=v.balance?labColors[1]:labColors[0],rejectColor=labColors[0];
  body=labText(300,42,v.need?'基本機能を使うための画面':'追加機能を選ぶ画面',23,'currentColor','middle')+
   `<rect x="65" y="78" width="210" height="64" rx="9" fill="${acceptColor}" opacity="${v.balance?1:.8}"/>${labText(170,118,'同意する · '+accept+'操作',19,'white','middle')}`+
   `<rect x="325" y="78" width="210" height="64" rx="9" fill="${rejectColor}" opacity="${v.balance ? .25 : .8}" stroke="${rejectColor}"/>${labText(430,118,'同意しない',19,v.balance?'currentColor':'white','middle')}`+
   Array.from({length:reject},(_,i)=>`<circle cx="${325+i*(190/Math.max(1,reject-1))}" cy="208" r="12" fill="${rejectColor}" opacity="${.35+i/reject*.65}"/>`).join('')+
   labText(300,270,`承諾 ${accept}操作 / 拒否 ${reject}操作`,25,'currentColor','middle');
  result=`説明文は同じ。承諾は${accept}操作、拒否は${reject}操作で、差は${reject-accept}操作です。ボタンは${v.balance?'承諾だけ強調':'同じ強さ'}。これは同意の有効性を自動判定しません。`;
 }else if(id==='tax-balance'){
  const r=LabMath.equalize(v.a,v.b,v.rate),max=Math.max(v.a,v.b,1),scale=250/max;
  body=labText(300,38,'二地域の合計 '+r.total.toFixed(0),22,'currentColor','middle')+
   [['都市A',v.a,r.values[0],labColors[0]],['地域B',v.b,r.values[1],labColors[1]]].map(([label,before,after,color],i)=>{const y=82+i*105;return labText(28,y+18,label,19)+`<rect x="120" y="${y}" width="${before*scale}" height="30" rx="5" fill="${color}" opacity=".25"/><rect x="120" y="${y+38}" width="${after*scale}" height="30" rx="5" fill="${color}"/>`+labText(555,y+23,'前 '+before.toFixed(0),16,'currentColor','end')+labText(555,y+61,'後 '+after.toFixed(1),16,'currentColor','end')}).join('')+
   labText(300,304,`移転 ${r.transfer.toFixed(1)} / 移転後の差 ${r.gap.toFixed(1)}`,20,'currentColor','middle');
  result=`A ${v.a}・B ${v.b}から${r.transfer.toFixed(1)}を移転。移転後はA ${r.values[0].toFixed(1)}、B ${r.values[1].toFixed(1)}。合計${r.total.toFixed(0)}は変わらず、差は${Math.abs(v.a-v.b).toFixed(0)}から${r.gap.toFixed(1)}へ変わりました。`;
 }else if(id==='training-allocation'){
  const r=LabMath.training([v.basics,v.guided,v.variation],v.weeks),labels=['基本・衛生','指導付き実践','条件を変えた応用'];
  body=r.shares.map((p,i)=>labBar(70+i*72,labels[i],p,labColors[i])).join('')+labText(300,298,`合計 ${v.weeks}週`,22,'currentColor','middle');
  result=labels.map((label,i)=>`${label} ${r.shares[i].toFixed(1)}%（${r.weeks[i].toFixed(1)}週）`).join(' / ')+'。これは技能の合格率ではなく、訓練時間の配分です。';
 }else if(id==='seating-network'){
  const r=LabMath.seating(v.size,v.mix,v.rotate),round=r.tables[r.tables.length-1];
  body=round.map((table,t)=>{const cx=85+t%4*145,cy=95+Math.floor(t/4)*145,rad=42;return `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="#fff9" stroke="#5f7e78"/>`+table.map((p,i)=>{const angle=2*Math.PI*i/table.length-Math.PI/2,x=cx+Math.cos(angle)*70,y=cy+Math.sin(angle)*70;return `<circle cx="${x}" cy="${y}" r="18" fill="${labColors['ABC'.indexOf(p.group)]}"/>${labText(x,y+5,p.group+(p.id+1),12,'white','middle')}`}).join('')}).join('');
  result=`${r.tables.length}回の配置で、同席した組合せは${r.contacts}組。そのうち所属が異なる組合せは${r.cross}組です。丸は架空の12人、色は所属です。`;
 }else if(id==='resident-fare'){
  const r=LabMath.fare(v.residents,v.visitors,v.capacity,v.response),max=Math.max(r.beforeRevenue,r.afterRevenue,1),scale=340/max;
  body=labText(28,42,'1便の架空モデル',21)+`<rect x="190" y="70" width="${r.beforeRevenue*scale}" height="45" rx="6" fill="${labColors[0]}" opacity=".45"/><rect x="190" y="140" width="${r.afterRevenue*scale}" height="45" rx="6" fill="${labColors[1]}"/>`+labText(28,100,'一律230円',18)+labText(28,170,'市民200円・市外360円',16)+labText(560,100,Math.round(r.beforeRevenue)+'円',16,'currentColor','end')+labText(560,170,Math.round(r.afterRevenue)+'円',16,'currentColor','end')+labText(300,238,`上限超過：前 ${r.beforeOver.toFixed(0)}人 → 後 ${r.afterOver.toFixed(0)}人`,24,'currentColor','middle')+labText(300,280,`仮定後の市外利用 ${r.afterVisitors.toFixed(1)}人`,17,'currentColor','middle');
  result=`運賃収入は${Math.round(r.beforeRevenue).toLocaleString()}円から${Math.round(r.afterRevenue).toLocaleString()}円。上限超過は${r.beforeOver.toFixed(0)}人から${r.afterOver.toFixed(0)}人です。利用減は観測値ではなく選んだ仮定です。`;
 }else if(id==='experience-design'){
  const r=LabMath.experience(v.background,v.choice,v.reflection,v.sensitive),items=[['背景資料',r.background],['不参加の選択',r.choice],['事後の振り返り',r.reflection]];
  body=items.map(([label,on],i)=>`<rect x="45" y="${45+i*68}" width="330" height="48" rx="8" fill="${on?labColors[0]:'#c9cbc5'}"/>${labText(210,76+i*68,label,19,on?'white':'#555','middle')}`).join('')+`<rect x="410" y="45" width="145" height="184" rx="9" fill="${r.sensitive?'#e8c7bd':'#dce7df'}"/>${labText(482,88,'当事者性',18,'currentColor','middle')}${labText(482,122,r.sensitive?'高い象徴':'一般的題材',17,'currentColor','middle')}${labText(482,182,`配慮 ${r.risks}件`,22,'currentColor','middle')}`+labText(300,280,`学習を支える条件 ${r.supports}/3`,24,'currentColor','middle');
  result=`学習を支える条件は${r.supports}/3、配慮を要する表示は${r.risks}件です。これは授業の合否、適法性、児童の感情を判定する点数ではありません。`;
 }else if(id==='gift-rules'){
  const r=LabMath.gift(v.rule,v.review,v.privateExit),labels=['価格による格差','家族内の圧力','提供者の広さ'],values=[r.price,r.family,r.reach];
  body=labels.map((label,i)=>`${labText(30,60+i*66,label,18)}<rect x="210" y="${38+i*66}" width="300" height="32" rx="6" fill="currentColor" opacity=".08"/><rect x="210" y="${38+i*66}" width="${values[i]*100}" height="32" rx="6" fill="${labColors[i]}"/>${labText(530,60+i*66,values[i]+'/3',17,'currentColor','end')}`).join('')+labText(300,260,`自由意思を支える防護策 ${r.safeguards}/2`,23,'currentColor','middle');
  result=`${r.label}。第三者確認は${r.review?'あり':'なし'}、理由を告げない撤回は${r.privateExit?'可能':'不可'}。棒は実測値ではなく、制度の論点を見落とさないための目印です。`;
 }else if(id==='rush-hour-spread'){
  const r=LabMath.rush(v.people,v.trains,v.capacity,v.shift),width=Math.min(500,r.rate*2.5),color=r.rate>150?labColors[1]:labColors[0];
  body=labText(300,45,'ピーク一時間の混雑率',22,'currentColor','middle')+`<rect x="50" y="90" width="500" height="58" rx="8" fill="currentColor" opacity=".08"/><rect x="50" y="90" width="${width}" height="58" rx="8" fill="${color}"/>`+labText(300,130,r.rate.toFixed(1)+'%',30,'white','middle')+labText(300,205,`ピーク ${r.peak.toFixed(0)}人 / 輸送力 ${r.transport.toFixed(0)}人`,21,'currentColor','middle')+labText(300,252,`ピーク外へ移動 ${r.shifted.toFixed(0)}人`,19,'currentColor','middle');
  result=`混雑率は${r.rate.toFixed(1)}%。${v.people}人のうち${r.shifted.toFixed(0)}人をピーク外へ移し、${v.trains}本×${v.capacity}人の輸送力と比べました。`;
 }else if(id==='market-mix'){
  const growth=[v.cards,v.classic,v.hobby],r=LabMath.market(growth,[v.cardShare,v.classicShare]),labels=['カード','従来玩具','ホビー'];
  body=labels.map((label,i)=>labBar(55+i*62,label,r.shares[i],labColors[i])).join('')+labText(300,263,`市場平均 ${r.market.toFixed(1)}% / 店 ${r.store.toFixed(1)}%`,24,'currentColor','middle');
  result=`市場全体は前年を100とすると${r.market.toFixed(1)}、架空の店は${r.store.toFixed(1)}。店の構成は${labels.map((x,i)=>x+' '+r.shares[i].toFixed(1)+'%').join('、')}です。`;
 }else if(id==='relief-light'){
  const shadow=v.angle===90?0:v.height/Math.tan(v.angle*Math.PI/180);
  const top=220-v.height*8;
  const edge=250;
  const target=edge+8*8;
  const tip=edge+shadow*8;
  const reached=shadow>=8;
  body=labText(40,47,'木の板の断面',19)+
   `<path d="M48 220H552V247H48Z" fill="#e4cdaa"/>
     <path d="M200 220V${top}H${edge}V220Z" fill="#997153"/>
     <path d="M${edge} 220H${tip}" stroke="#3e3846" stroke-width="8"/>
     <path d="M${edge-34*Math.cos(v.angle*Math.PI/180)} ${top-34*Math.sin(v.angle*Math.PI/180)}L${edge} ${top}L${tip} 220" fill="none" stroke="#a17024" stroke-width="3" stroke-dasharray="6 4"/>
     <circle cx="${target}" cy="220" r="6" fill="#286b92" stroke="white" stroke-width="2"/>`+
   labText(target,276,'8 cm先の模様',18,'currentColor','middle');
  result=`影の長さは約${shadow.toFixed(1)} cm。8 cm先の模様に影は${reached?'届きます':'届きません'}。`;
 }else if(id==='mural-angle'){
  const angle=2*Math.atan(v.width/(2*v.distance))*180/Math.PI;
  const scale=Math.min(390/v.distance,208/v.width);
  const x=92+v.distance*scale;
  const half=v.width*scale/2;
  body=labText(45,28,'上から見た図',17)+
   `<path d="M92 155L${x} ${155-half}V${155+half}Z" fill="#dfdcea" stroke="#747098" stroke-width="2"/>
     <path d="M${x} ${155-half}V${155+half}" stroke="#4b4e8c" stroke-width="9" stroke-linecap="round"/>
     <circle cx="92" cy="155" r="7" fill="#4b4e8c"/>`+
   labText(78,160,'目',16,'currentColor','end')+
   labText(300,292,`幅 ${v.width} m ／ 距離 ${v.distance} m`,22,'currentColor','middle');
  result=`絵の両端を結ぶ二本の視線の開きは約${angle.toFixed(1)}°です。幅と距離を同じ倍率で変えると、この角度は変わりません。`;
 }else if(id==='seat-formulas'){
  const votes=[v.a,v.b,v.c];
  const rows=[LabMath.seats(votes,v.n).seats,LabMath.seats(votes,v.n,2).seats];
  body=rows.map((counts,i)=>labText(30,55+i*120,['ドント式','サンラグ式'][i],24)+counts.flatMap((n,k)=>Array(n).fill(k)).map((k,j)=>`<rect x="${30+j*27}" y="${75+i*120}" width="24" height="40" rx="4" fill="${labColors[k]}"/>${labText(42+j*27,102+i*120,'ABC'[k],16,'white','middle')}`).join('')).join('');
  result=rows.map((row,i)=>['ドント式','サンラグ式'][i]+'：'+row.map((n,k)=>'ABC'[k]+' '+n+'席').join('、')).join('。');
 }else if(id==='meal-window'){
  const series=v.series?[100,100,100,100,100]:[70,130,100,100,100];
  body=series.map((n,i)=>`<rect x="${45+i*104}" y="${250-n*1.5}" width="76" height="${n*1.5}" rx="6" fill="${labColors[i+1===v.day?1:0]}"/>${labText(83+i*104,240-n*1.5,n,22,'currentColor','middle')}${labText(83+i*104,278,(i+1)+'日目',17,'currentColor','middle')}`).join('');
  result=`${v.day}日目の指数は${series[v.day-1]}。5日平均は100。最小は${Math.min(...series)}、最大は${Math.max(...series)}です。`;
 }else if(id==='sound-sync'){
  const position=300+v.offset*.75;
  body=`<path d="M65 152H535" stroke="currentColor" opacity=".35" stroke-width="3"/><circle cx="300" cy="152" r="13" fill="${labColors[0]}"/><circle cx="${position}" cy="178" r="13" fill="${labColors[1]}"/>${labText(300,112,'箱が床に触れる',23,'currentColor','middle')}${labText(position,220,'音',22,'currentColor','middle')}`;
  result=v.offset===0?'映像の接触と音を同時に設定しています。':`音は接触の${Math.abs(v.offset)} ms${v.offset<0?'前':'後'}です。`;
 }else if(id==='repair-identity'){
  const parts=[[140,148,38,110],[422,148,38,110],[132,125,336,28],[105,94,390,27],[110,66,185,24],[305,66,185,24],[201,160,24,78],[375,160,24,78]];
  body=parts.map(([x,y,w,h],i)=>`<rect x="${x}" y="${y-(v.design&&i>=3&&i<=5?28:0)}" width="${w}" height="${h}" rx="4" fill="${i<v.changed?labColors[1]:labColors[0]}"/>`).join('')+labText(300,290,v.records?'修理記録なし':'修理記録あり',20,'currentColor','middle');
  result=`元の部材 ${8-v.changed}点、交換 ${v.changed}点。形は${v.design?'変更':'維持'}、修理記録は${v.records?'なし':'あり'}。`;
 }else if(id==='sample-evidence'){
  const labels=['天体の広い範囲','地点の様子','試料の地上分析','粒と地点の照合'];
  const flags=[[true,false,false,false],[true,true,false,false],[false,false,true,!v.label]][v.mode];
  body=labels.map((label,i)=>labText(40,55+i*65,label,23)+labText(520,55+i*65,flags[i]?'○':'―',30,labColors[flags[i]?0:1],'middle')).join('');
  result='この条件で調べられること：'+labels.filter((_,i)=>flags[i]).join('、')+'。';
 }else if(id==='archive-chain'){
  const marks=[true,!v.meta,!v.access||!!v.place];
  const labels=['音源がある','名前で見つかる','視聴条件を満たす'];
  body=labels.map((label,i)=>labText(40,70+i*80,label,23)+labText(520,70+i*80,marks[i]?'○':'×',30,labColors[marks[i]?0:1],'middle')).join('');
  result=marks.every(Boolean)?'名前で検索して、今の場所で視聴できます。':(v.meta?'名前の目録がありません。':'名前で見つかります。')+(marks[2]?'利用場所の条件は満たしています。':'今の場所では視聴できません。');
 }else if(id==='painted-highlight'){
  const shade=`rgb(${v.background} ${v.background} ${v.background})`;
  body=`<rect width="600" height="320" fill="${shade}"/><ellipse cx="300" cy="160" rx="74" ry="100" fill="none" stroke="#ddd" stroke-width="2" opacity="${v.outline}"/><ellipse cx="273" cy="108" rx="28" ry="13" fill="#fffbea" opacity="${v.highlight/100}" transform="rotate(-20 273 108)"/><ellipse cx="316" cy="220" rx="33" ry="13" fill="#8baab3" opacity=".65" transform="rotate(-12 316 220)"/>`;
  result=`背景の明るさ ${v.background}、上の反射 ${v.highlight}%、輪郭${v.outline?'あり':'なし'}。`;
 }else throw Error('Unknown lab model '+id);
 return {visual:richVisual||labSVG(body,result),result};
}
function labPoster(e){const group=labPalette(e);return `<div class="lab-poster" style="--poster-bg:${group.bg};--poster-ink:${group.ink}" aria-hidden="true"><svg viewBox="0 0 300 180"><circle cx="235" cy="35" r="90" fill="currentColor" opacity=".08"/>${e.group==='芸術とデザイン'?'<circle cx="122" cy="78" r="49" fill="#e07c65" opacity=".8"/><circle cx="168" cy="78" r="49" fill="#6e94b4" opacity=".75"/><path d="M42 140H260M100 15V160M200 15V160" stroke="currentColor" opacity=".3"/>':e.group==='社会と制度'?Array.from({length:15},(_,i)=>`<rect x="${47+i%5*43}" y="${35+Math.floor(i/5)*40}" width="29" height="27" rx="5" fill="currentColor" opacity="${.2+(i%3)*.25}"/>`).join(''):e.group==='歴史と文化'?'<rect x="62" y="35" width="96" height="120" rx="3" fill="#fffa" transform="rotate(-12 110 90)"/><rect x="135" y="25" width="96" height="120" rx="3" fill="#fffa" transform="rotate(8 180 90)"/><path d="M159 60h45m-45 18h45m-45 18h28M80 64h48m-48 18h48m-48 18h22" stroke="currentColor" stroke-width="4" opacity=".5"/>':e.group==='言葉と対話'?'<path d="M50 40h135v70H95l-30 24v-24H50Z" fill="currentColor" opacity=".25"/><path d="M125 80h125v65h-20v22l-27-22h-78Z" fill="currentColor" opacity=".55"/><path d="M72 64h84m-84 22h60m89 16h-70m70 21h-47" stroke="white" stroke-width="5"/>':e.group==='暮らしと料理'?'<rect x="57" y="34" width="187" height="120" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M57 94h187M118 34v120M180 34v120" stroke="currentColor" opacity=".3"/><rect x="65" y="42" width="45" height="43" rx="5" fill="currentColor" opacity=".35"/><rect x="126" y="102" width="45" height="43" rx="5" fill="currentColor" opacity=".65"/>':e.group==='心理とデータ'?'<path d="M48 141H260" stroke="currentColor" opacity=".4"/><rect x="63" y="90" width="36" height="50" fill="currentColor" opacity=".3"/><rect x="119" y="64" width="36" height="76" fill="currentColor" opacity=".5"/><rect x="175" y="22" width="36" height="118" fill="currentColor" opacity=".7"/><path d="M38 88H260" stroke="#c06052" stroke-width="3"/>':e.group==='自然と生きもの'?'<path d="M117 146Q44 52 199 28Q239 130 117 146Z" fill="currentColor" opacity=".45"/><path d="M104 161l83-115m-52 65-32-27m49-1 29 1" stroke="currentColor" stroke-width="3"/>':'<path d="M75 30L114 130M225 30L184 130" stroke="currentColor" stroke-width="3"/><circle cx="114" cy="130" r="21" fill="currentColor" opacity=".4"/><circle cx="184" cy="130" r="21" fill="currentColor" opacity=".8"/>'}<circle cx="260" cy="145" r="12" fill="currentColor" opacity=".2"/></svg><span>${group.en}</span></div>`}
function labTile(e){const g=labPalette(e);return `<a class="lab-tile" href="#lab-${e.id}" style="--lab-ink:${g.ink}">${labPoster(e)}<div class="lab-tile-copy"><small>${esc(e.group)}</small><h2>${esc(e.title)}</h2><p>${esc(e.short)}</p><span class="lab-open">動かしてみる</span></div></a>`}
function lab(){
 const id=location.hash.startsWith('#lab-')?location.hash.slice(5):null,e=labRecord(id);
 if(e)return labDetail(e);
 const list=LAB_EXPERIMENTS.filter(e=>labGroup==='すべて'||e.group===labGroup);
 return `<div class="page lab-page"><section class="lab-cover"><div><div class="eyebrow">THE PLAYFUL MUSEUM</div><h1>「もしも」を、<br>動かしてみよう。</h1><p>言葉も、歴史も、暮らしも。<br>条件を変えると、世界の見え方が変わる。</p><div class="lab-cover-facts"><span>${LAB_EXPERIMENTS.length}の体験</span><span>${LAB_GROUPS.length}つのジャンル</span><span>正解も、宿題もなし</span></div><button class="primary" data-lab-random>今日は、偶然の扉から</button></div><div class="lab-cover-art" aria-hidden="true"><div class="lab-art-orbit"></div><span>IF</span><i class="lab-art-piece p-one"></i><i class="lab-art-piece p-two"></i><i class="lab-art-piece p-three"></i></div></section><div class="lab-guide"><p><b>変える。</b>ひとつの条件を動かす。</p><p><b>比べる。</b>この起動中の状態を残す。</p><p><b>気づく。</b>解説と行き来する。</p></div><section class="lab-directory"><div class="section-heading"><div><div class="eyebrow">PICK A LITTLE WHAT IF</div><h2>今日は、何を試そう。</h2></div><span id="lab-count">${list.length}の体験</span></div><div class="lab-filters" role="group" aria-label="実験のジャンル">${['すべて',...LAB_GROUPS.map(g=>g.name)].map(g=>`<button data-lab-filter="${g}" aria-pressed="${g===labGroup}">${g}</button>`).join('')}</div><div class="lab-gallery">${list.map(labTile).join('')}</div></section></div>`;
}
function labDetail(e){const g=labPalette(e),legacy=['pendulum','illusion','chance'].includes(e.id);return `<div class="page lab-detail" style="--lab-ink:${g.ink};--lab-bg:${g.bg}"><a class="lab-back" href="#lab">実験室の入口へ</a><div class="lab-detail-heading"><span class="eyebrow">${g.en} / ${esc(e.group)}</span><h1>${esc(e.title)}</h1><p>${esc(e.short)}</p></div><section class="lab-workshop ${e.id==='pivot-playground'?'pivot-workshop':''}" aria-label="${esc(e.title)}の操作体験">${legacy?'<div id="experiment" class="experiment"></div>':`<div class="lab-stage"><div id="lab-visual"></div>${e.id==='sound-sync'?'<div class="lab-control-buttons"><button type="button" class="secondary" id="lab-sound">映像と音を再生</button></div>':''}<p id="lab-result" class="lab-result" role="status" aria-live="polite"></p></div><div class="lab-console"><h2>もし、こう変えたら？</h2><div id="lab-controls"></div><div class="lab-control-buttons"><button class="primary" id="lab-preset">試すヒントの条件にする</button><button class="secondary" id="lab-pin">いまの条件を残す</button><button class="secondary" id="lab-reset">最初の条件に戻す</button></div><p class="lab-hint">${esc(e.prompt)}</p></div>`}</section><div id="lab-comparison"></div><section class="lab-explanation"><div><div class="eyebrow">WHAT CHANGED?</div><h2>何が変わった？<br>なぜ、そうなる？</h2></div><div><p>${esc(e.explain)}</p><details><summary>この体験で扱う条件</summary><p>${esc(e.limit)}</p></details><button class="text-link" id="lab-bridge">いまの発見をGPTへコピー</button></div></section>${labMedia(e)}<section class="lab-next"><div class="section-heading"><div><div class="eyebrow">ONE MORE LITTLE DETOUR</div><h2>次は、違う角度から。</h2></div><a href="#lab">${LAB_EXPERIMENTS.length}の体験へ戻る</a></div><div class="lab-gallery">${LAB_EXPERIMENTS.filter(x=>x.id!==e.id&&x.group===e.group).concat(LAB_EXPERIMENTS.filter(x=>x.group!==e.group).slice(0,1)).slice(0,3).map(labTile).join('')}</div></section></div>`}
function labVideo(e,a){const specific=e.id==='pivot-playground'?{title:'力点、作用点の位置と必要な力',provider:'NPO法人eboard',url:'https://www.youtube.com/watch?v=f4ZHnp04iBQ',id:'f4ZHnp04iBQ',key:'lab-pivot-playground',language:'ja',relation:'related',checked:'2026-11-25',verification:'publisher-page',note:'実験用のてこで、力点・作用点の位置を変えて比べる日本語動画です。映像は支点が一つの通常のてこを扱います。'}:e.id==='composition'?{title:'写真家 ハービー・山口氏が語る「よりそいの構図」',provider:'キヤノン公式',url:'https://www.youtube.com/watch?v=Q71ib8jioJU',id:'Q71ib8jioJU',key:'lab-composition',language:'ja',relation:'related',checked:'2026-11-25',verification:'publisher-page',note:'写真家が構図の考え方を語る日本語映像。三分割の操作手順だけを解説する動画ではありません。'}:null;
 const civic=['seats','majority'].includes(e.id)?{title:'民主主義と選挙の原則',provider:'eboard',url:'https://www.youtube.com/watch?v=CsBVfKYOqw8',id:'CsBVfKYOqw8',language:'ja',relation:'related',checked:'2026-11-25',verification:'publisher-page',note:'日本語の社会科映像。選挙と民主主義の背景を学ぶ補足で、ドント式や多数決循環だけを扱う動画ではありません。'}:null;
 const original=specific||civic||a.videos[0],v={...original,relation:'related',articleId:a.id,image:a.image,note:(specific||civic)?.note||`「${a.title}」の関連映像です。この模型そのものの操作説明ではありません。${original.note}`};
 return v;
}
function labMedia(e){const a=data.find(a=>a.id===e.article);if(!a)return '';const v=labVideo(e,a);
 const refs=e.references.length?e.references:a.sources;
 return `<section class="lab-media"><div class="section-heading"><div><div class="eyebrow">WATCH, READ, GO FURTHER</div><h2>見て、読んで、もう少し。</h2><p>日本語で確認できる参考映像と資料。映像の対象範囲は各説明に記載しています。</p></div></div><div class="lab-media-columns"><div>${videoCard(v)}</div><div class="lab-reading"><h3>日本語の参考資料</h3>${refs.map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a>`).join('')}${e.id==='pivot-playground'?'':`<button class="secondary" data-article="${e.article}">関連する展示を読む</button>`}<p class="fine">モデル・作例：Curiosity Lab。資料の文章を再現したものではありません。参考映像の全編採点は未実施。公開元の案内確認：${e.checked}。</p></div></div></section>`;
}
function labControlHTML(e,v){return e.controls.map(c=>`<label class="lab-control" for="lab-${c.key}"><span>${esc(c.label)}${c.type==='range'?`<output id="lab-out-${c.key}" for="lab-${c.key}">${v[c.key]}${esc(c.unit)}</output>`:''}</span>${c.type==='select'?`<select id="lab-${c.key}" data-lab-value="${c.key}">${c.options.map((x,i)=>`<option value="${i}" ${v[c.key]===i?'selected':''}>${esc(x)}</option>`).join('')}</select>`:`<input type="range" id="lab-${c.key}" data-lab-value="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${v[c.key]}">`}</label>`).join('')}
let labAudio;
async function playLabSound(values,button){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio){toast('このブラウザーでは音を再生できません。');return}
 const {offset,material}=values;
 button.disabled=true;
 try{
  labAudio??=new Audio();
  await labAudio.resume();
  if(!button.isConnected)return;
  const start=labAudio.currentTime+.08,impact=start+.5,when=impact+offset/1000;
  const tone=labAudio.createOscillator(),volume=labAudio.createGain();
  tone.type=material?'sine':'triangle';
  tone.frequency.setValueAtTime(material?105:390,when);
  tone.frequency.exponentialRampToValueAtTime(material?48:120,when+.06);
  volume.gain.setValueAtTime(.24,when);
  volume.gain.exponentialRampToValueAtTime(.001,when+(material?.25:.09));
  tone.connect(volume).connect(labAudio.destination);
  tone.start(when);
  tone.stop(when+.28);
  tone.onended=()=>{tone.disconnect();volume.disconnect()};
  const visual=$('#lab-visual');
  visual.innerHTML=labSVG('<path d="M80 242H520" stroke="currentColor" stroke-width="3"/><rect x="267" y="172" width="66" height="66" rx="6" fill="#508c6b"/>','箱が床へ落ちる図');
  visual.querySelector('rect').animate([{transform:'translateY(-150px)'},{transform:'translateY(0)'}],{duration:500,delay:80,easing:'ease-in',fill:'both'});
  setTimeout(()=>{button.disabled=false},950);
 }catch{button.disabled=false;toast('音を再生できませんでした。')}
}
function setupLabPivot(e) {
 const saved=labMemory.get(e.id);
 let mode=saved?.mode??0,scenes=structuredClone(saved?.scenes??labPivotDefaults),placement=null;
 const consoleEl=$('#lab-controls'),visual=$('#lab-visual');
 const values=()=>({mode,scenes});
 const placeLabel=()=>placement?.kind==='pins'?'支点':'力点';
 const stage=$('#lab-visual').parentElement;
 visual.insertAdjacentHTML('afterend','<p class="pivot-guide" id="pivot-guide"></p>');
 const guide=$('#pivot-guide');
 const comparison=$('#lab-comparison');
 function paint() {
  const v=values(),model=labModel(e.id,v);
  visual.innerHTML=model.visual;
  stage.classList.toggle('pivot-placing',Boolean(placement));
  guide.textContent=placement
   ? `薄い元の模型をタップして${placeLabel()}の位置を決めます。`
   : '● 青い丸は支点　↗ 番号付きの矢印は力';
  $('#lab-result').textContent=model.result;
  labMemory.set(e.id,v);
 }
 function position(kind,index,at,pins) {
  const attrs=`data-position="${kind}" data-index="${index}" aria-label="${kind==='pins'?'支点':'力点'} ${index+1} の位置"`;
  return mode
   ? `<select ${attrs}>${labPivotNames.map((name,i)=>`<option value="${i}" ${i===at?'selected':''} ${i!==at&&pins?.includes(i)?'disabled':''}>${name}</option>`).join('')}</select>`
   : `<input ${attrs} type="number" min="0" max="100" step="1" inputmode="numeric" value="${at}"><span>%</span>`;
 }
 function controls() {
  const {pins,loads}=scenes[mode];
  const row=(kind,index,at)=>`<div class="pivot-row"><button type="button" class="pivot-slot" data-place="${kind}" data-index="${index}" aria-pressed="${placement?.kind===kind&&placement.index===index}" aria-label="${kind==='pins'?'支点':'力点'} ${index+1} を図で配置">${index+1}</button>${position(kind,index,at,kind==='pins'?pins:null)}<button type="button" data-remove="${kind}" data-index="${index}" aria-label="${kind==='pins'?'支点':'力'} ${index+1} を外す">外す</button></div>`;
  consoleEl.innerHTML=labControlHTML(e,values())+
   `<div class="pivot-controls"><fieldset><legend>支点 ${pins.length}/5</legend>${pins.map((at,i)=>row('pins',i,at)).join('')}<button type="button" data-add="pins" ${pins.length>=5?'disabled':''}>＋ 支点を追加</button></fieldset>
   <fieldset><legend>力 ${loads.length}/3</legend>${loads.map((load,i)=>`<div class="pivot-load">${row('loads',i,load.at)}
    <label>向き <output>${load.angle}°</output><input data-load="angle" data-index="${i}" type="range" min="0" max="359" value="${load.angle}"></label>
    <label>強さ <output>${load.force}%</output><input data-load="force" data-index="${i}" type="range" min="0" max="100" value="${load.force}"></label></div>`).join('')}
    <button type="button" data-add="loads" ${loads.length>=3?'disabled':''}>＋ 力を追加</button>
   </fieldset></div><p class="pivot-guide">${mode?'一覧から部位を選べます。':'位置は左端からの割合（0〜100%）。'}向きは 0° →、90° ↓、180° ←、270° ↑。番号を押すと図から位置を選べます。</p>
   <label class="lab-control pivot-preset">実験例<select id="pivot-preset">${labPivotPresets.map(({name},i)=>`<option value="${i}">${name}</option>`).join('')}</select></label>`;
 }
 function refresh(focus) {
  const preset=$('#pivot-preset')?.value;
  controls();
  if (preset!==undefined) $('#pivot-preset').value=preset;
  paint();
  if (focus) consoleEl.querySelector(focus)?.focus({preventScroll:true});
 }
 function move(kind,index,at) {
  const scene=scenes[mode];
  if (kind==='pins') {
   if (scene.pins.some((pin,i)=>i!==index&&pin===at)) {
    toast('その位置にはすでに支点があります。');
    return false;
   }
   scene.pins[index]=at;
  } else scene.loads[index].at=at;
  return true;
 }
 visual.onclick=event=>{
  if (!placement) return;
  const svg=visual.querySelector('svg'),matrix=svg.getScreenCTM();
  if (!matrix) return;
  const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
  const at=labPivotNearest(mode,point.x,point.y);
  if (at===null||!move(placement.kind,placement.index,at)) return;
  const {kind,index}=placement;
  placement=null;
  refresh(`[data-place="${kind}"][data-index="${index}"]`);
 };
 consoleEl.onchange=({target})=>{
  if (target.id==='lab-mode') {
   mode=Number(target.value);
   placement=null;
   refresh('#lab-mode');
  }
  if (target.dataset.position) {
   const {position:kind,index}=target.dataset;
   const pos=Number(target.value);
   if (target.value!==''&&Number.isInteger(pos)&&pos>=0&&pos<=(mode?12:100)) move(kind,Number(index),pos);
   placement=null;
   refresh(`[data-position="${kind}"][data-index="${index}"]`);
  }
 };
 consoleEl.oninput=({target})=>{
  const {load,index}=target.dataset;
  if (!load) return;
  scenes[mode].loads[index][load]=Number(target.value);
  target.previousElementSibling.textContent=target.value+(load==='angle'?'°':'%');
  paint();
 };
 consoleEl.onclick=({target})=>{
  const button=target.closest('button');
  if (!button) return;
  const {add,place,remove,index}=button.dataset,scene=scenes[mode];
  if (add) {
   if (add==='pins') {
    if (scene.pins.length>=5) return;
    const candidates=mode?labPivotNames.map((_,i)=>i):[50,25,75,0,100];
    scene.pins.push(candidates.find(at=>!scene.pins.includes(at)));
   } else {
    if (scene.loads.length>=3) return;
    scene.loads.push({at:mode?4:85,angle:90,force:45});
   }
   const next=scene[add].length-1;
   placement={kind:add,index:next};
   refresh(`[data-place="${add}"][data-index="${next}"]`);
  }
  if (place) {
   const next=Number(index);
   placement=placement?.kind===place&&placement.index===next?null:{kind:place,index:next};
   refresh(`[data-place="${place}"][data-index="${index}"]`);
   if (placement) visual.scrollIntoView({block:"nearest"});
  }
  if (remove) {
   scene[remove].splice(Number(index),1);
   placement=null;
   refresh(`[data-add="${remove}"]`);
  }
 };
 $('#lab-preset').textContent='実験例をセット';
 $('#lab-preset').onclick=()=>{
  const example=labPivotPresets[Number($('#pivot-preset').value)];
  mode=example.mode;
  scenes[mode]=structuredClone({pins:example.pins,loads:example.loads});
  placement=null;
  refresh();
 };
 $('#lab-reset').onclick=()=>{
  mode=0;
  scenes=structuredClone(labPivotDefaults);
  placement=null;
  comparison.replaceChildren();
  labPins.delete(e.id);
  refresh();
 };
 function showComparison() {
  const pin=labPins.get(e.id);
  comparison.innerHTML=pin?`<section class="lab-previous"><div class="lab-previous-head"><h2>残した条件</h2><button class="secondary" id="lab-unpin">比較を閉じる</button></div><p>${esc(pin.conditions)}</p>${pin.visual}<p>${esc(pin.result)}</p></section>`:'';
  if (pin) $('#lab-unpin').onclick=()=>{labPins.delete(e.id);showComparison()};
 }
 $('#lab-pin').onclick=()=>{
  const v=values();
  labPins.set(e.id,{...labModel(e.id,v),conditions:e.controls[0].options[mode]+' / '+labPivotConditions(v)});
  showComparison();
  toast('この条件を残しました。');
 };
 refresh();
 showComparison();
}

function setupExperiment(){
 const id=location.hash.startsWith('#lab-')?location.hash.slice(5):null,e=labRecord(id);if(!e)return;
 if(['pendulum','illusion','chance'].includes(e.id)){expType=e.id;setupLegacyExperiment();if(e.id==='illusion')$('#experiment .source-list')?.remove();}
 else if(e.id==='pivot-playground')setupLabPivot(e);
 else{
  let values=labNormalize(e,labMemory.get(e.id)||labDefaults(e));
  function paint(){
   const m=labModel(e.id,values);$('#lab-visual').innerHTML=m.visual;$('#lab-result').textContent=m.result;labMemory.set(e.id,{...values});e.controls.forEach(c=>{const output=$('#lab-out-'+c.key);if(output)output.textContent=Number(values[c.key].toFixed(2))+(c.unit||'')});const pin=labPins.get(e.id);$('#lab-comparison').innerHTML=pin?`<section class="lab-previous"><div class="lab-previous-head"><h2>さっき残した条件と、比べよう。</h2><button class="secondary" id="lab-unpin">比較を閉じる</button></div><p class="fine">この起動中の比較用です。アプリを読み込み直すと消えます。</p><p>${esc(pin.conditions)}</p>${pin.visual}<p>${esc(pin.result)}</p></section>`:'';if(pin)$('#lab-unpin').onclick=()=>{labPins.delete(e.id);paint()};}
  function controls(){ $('#lab-controls').innerHTML=labControlHTML(e,values);$$('[data-lab-value]').forEach(input=>{const update=()=>{values=labNormalize(e,{...values,[input.dataset.labValue]:input.value});paint()};input.addEventListener(input.tagName==='SELECT'?'change':'input',update)}); }
  controls();paint();
  const soundButton=$('#lab-sound');
  if(soundButton)soundButton.onclick=()=>playLabSound(values,soundButton);
$('#lab-preset').onclick=()=>{values=labNormalize(e,{...values,...e.preset});controls();paint()};$('#lab-reset').onclick=()=>{values=labDefaults(e);labPins.delete(e.id);controls();paint()};$('#lab-pin').onclick=()=>{const m=labModel(e.id,values);labPins.set(e.id,{...m,conditions:e.controls.map(c=>c.label+'：'+(c.type==='select'?c.options[values[c.key]]:Number(values[c.key].toFixed(2))+(c.unit||''))).join(' / ')});paint();toast('この条件を残しました。次に条件を変えて比べてみましょう。')};
 }
 $('#lab-bridge').onclick=()=>{const values=labMemory.get(e.id)||{},conditions=(e.id==='pivot-playground'?labPivotConditions(values)+'\n':'')+e.controls.map(c=>c.label+'：'+(c.type==='select'?c.options[values[c.key]??c.value]:(values[c.key]??c.value)+(c.unit||''))).join('\n'),a=data.find(a=>a.id===e.article);copy(`【Curiosity Lab 実験室】\nテーマ：${e.title}\n操作した条件：\n${conditions||'実験画面の条件について'}\n観察：${$('#lab-result')?.textContent||e.short}\n仕組み：${e.explain}\n模型の条件：${e.limit}\n日本語の参考資料：\n${(e.references.length?e.references:a?.sources||[]).map(s=>s.name+' '+s.url).join('\n')}\n日本語の参考映像：\n${a?labVideo(e,a).title+' '+labVideo(e,a).url:''}\n依頼：この条件から何が言えて、何は言えないかを整理し、別の条件を試すならどこを変えると面白いか提案してください。実験の模型・根拠のある事実・推測を区別してください。`)};
}
document.addEventListener('click',event=>{const filter=event.target.closest('[data-lab-filter]');if(filter){labGroup=filter.dataset.labFilter;render();return}if(event.target.closest('[data-lab-random]')){const choices=LAB_EXPERIMENTS.filter(e=>labGroup==='すべて'||e.group===labGroup);location.hash='lab-'+choices[Math.floor(Math.random()*choices.length)].id;}});
