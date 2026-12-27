const $=id=>document.getElementById(id),base='https://github.com/itzzsamy000/';
const projects=[
['Vertical tunnel FET','TCAD','I simulated a germanium source and silicon channel with a thin HfO₂ gate dielectric, then swept the gate to 1.2 V.'],
['NMOS transfer curve','TCAD','I built the mesh and doping profiles in Sentaurus and recorded the drain current across a gate sweep at 1 V drain bias.'],
['Radix-4 Booth multiplier','FPGA','I used a carry-save adder to reduce partial products in an 8 × 8 signed multiplier. The Vivado reports cover power, timing and placement on the ZCU104.'],
['Approximate multiplication','FPGA','I compared exact and approximate multiplication in a 5 × 5 Sobel filter. The figures show how the arithmetic changes the edges in each image.'],
['Four-bit parallel adder','FPGA','I connected four one-bit stages in Verilog and checked the carry chain in Vivado. Open the schematic to see the connections.']
];
function url(i,j){return files[i][1][j].split('/').map(encodeURIComponent).join('/')}
function photo(i,j){return localShots?'shots/'+i+'-'+j+'.png':'https://raw.githubusercontent.com/itzzsamy000/'+files[i][0]+'/main/'+url(i,j)}
let selected=0,pos=0;
function show(i,j){
selected=i;const n=files[i][1].length;pos=(j+n)%n;
$('caption').textContent=projects[i][0]+'  /  '+(pos+1)+' of '+n;
$('full').alt=files[i][1][pos];$('full').src=photo(i,pos);
$('original').href=base+files[i][0]+'/blob/main/'+url(i,pos)
if(!$('gallery').open)$('gallery').showModal()
}
$('prev').onclick=()=>show(selected,pos-1);$('next').onclick=()=>show(selected,pos+1)
$('gallery').onkeydown=e=>{if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()}
function render(type){
$('cards').replaceChildren()
projects.forEach(([name,cat,desc],i)=>{
if(type!=='All'&&type!==cat)return
const el=document.createElement('article'),j=i===4?3:0
el.innerHTML='<button class="shot"><img loading="lazy" alt="'+name+'"><span>'+files[i][1].length+' figures ↗</span></button><small>'+cat+' / 0'+(i+1)+'</small><h3>'+name+'</h3><p>'+desc+'</p><a href="'+base+files[i][0]+'">View repository ↗</a>'
el.querySelector('img').src=photo(i,j)
el.querySelector('button').onclick=()=>show(i,j)
$('cards').append(el)
})
}
for(const text of ['All','TCAD','FPGA']){
const b=document.createElement('button');b.textContent=text;b.onclick=()=>{for(const k of $('filters').children)k.classList.toggle('active',k===b);render(text)}
$('filters').append(b)
}
$('filters').firstChild.click()
function link(n,title){const a=document.createElement('a');a.href=base+encodeURIComponent(n);a.textContent=title+' ↗';$('more').append(a)}
link(files[5][0],'Any Data Paste — React, Redux Toolkit & local storage')
link(files[6][0],'Earlier portfolio — HTML, CSS & JavaScript')
link('port','port — repository')
link('itzzsamy000','GitHub profile & workflows')
link('itzzsamy000.github.io','Portfolio source')
async function api(path,fallback){
 try{const r=await fetch('./api/'+path);if(r.ok)return await r.json()}catch{}
 return (await fetch(fallback)).json()
}
api('profile','./profile.json').then(p=>{
 document.querySelectorAll('[data-key]').forEach(a=>{
 const key=a.dataset.key,v=p[key]
 if(key==='phone'||key==='email'){a.textContent=v;a.href=key==='phone'?'tel:'+v.replace(/ /g,''):'mailto:'+v}
 else if(v.startsWith('https://'))a.href=v
 })
}).catch(()=>{})
api('projects','https://api.github.com/users/itzzsamy000/repos?sort=pushed&per_page=100').then(arr=>{
for(const x of arr)if(!x.fork&&!files.some(f=>f[0]===x.name)&&!['port','itzzsamy000','itzzsamy000.github.io'].includes(x.name))link(x.name,x.name)
}).catch(()=>{})
$('theme').onclick=()=>document.body.classList.toggle('dark')
function add(){let a=$('a'),b=$('b'),n=+a.value + +b.value;$('sum').textContent=a.validity.valid&&b.validity.valid?'Carry '+(n>>4)+' · Sum '+(n%16).toString(2).padStart(4,'0')+' · Total '+n:'Use integers 0–15'}
$('a').oninput=$('b').oninput=add;add()
let tf=0,log=true,k=0,playing=false,start=0,flow=0,phase=0,frame=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const line=(x,y,X,Y,color='#41556d',w=1)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+w+'"/>'
const label=(x,y,s,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+s+'</text>'
function draw(){
const arr=curves[tf], [v,id]=arr[k],max=arr.at(-1)[0],u=v/max
const strength=Math.max(0,Math.min(1,(Math.log10(id/arr[0][1])-1)/4))
flow=strength
$('bias').value=$('bias2').value=k
$('volts').textContent=v.toFixed(3)+' V';$('gate').textContent='Gate  +'+v.toFixed(3)+' V'
$('src').textContent=tf?'p+ Ge':'n+ Si';$('bodyLabel').textContent=tf?'p-Si channel · unfolded view':'p-type silicon'
$('source').setAttribute('fill',tf?'#994b49':'#275aaa')
$('channel').setAttribute('opacity',strength)
$('barrier').setAttribute('width',tf?30-27*strength:0)
$('state').textContent=strength<.12?'LOW CURRENT':strength<.72?'TURNING ON':'CONDUCTING  ·  e⁻ →'
$('physics').textContent=tf?'The gate lowers the channel conduction band. As it overlaps the Ge source valence band, electrons can tunnel across the narrow junction.':'Positive gate bias repels holes and attracts electrons to the oxide interface. An inversion channel connects the n+ source and drain.'
$('device').textContent=tf?'TFET · tunneling at the source':'NMOS · surface inversion'
$('explain').textContent=tf?'The orange strip marks the tunneling barrier. The vertical device is drawn along its current path. The dashed arrow shows the transition from source valence states to channel conduction states.':'The gate reduces the energy barrier for electrons entering the channel. The green dots show electron travel from source to drain, opposite to conventional current.'
const y=tf?130-90*strength:35+68*strength
$('bands').innerHTML=label(12,18,'Energy ↑','start')+label(384,158,'Position →','end')+
(tf?line(15,76,135,76,'#e27f43',3)+label(72,66,'Source Ev')+line(200,y,385,y,'#268f80',3)+label(293,y-11,'Channel Ec')+
'<path d="M135 76L200 '+y+'" stroke="currentColor" fill="none" opacity=".35"/><path d="M100 76H237l-9 -5m9 5l-9 5" stroke="currentColor" stroke-dasharray="5 3" fill="none" opacity="'+(y<=76?1:.1)+'"/>':
'<path d="M15 110H78Q105 110 135 '+y+'H252Q300 '+y+' 345 130H386" fill="none" stroke="#268f80" stroke-width="3"/>'+label(194,y-10,'Channel Ec')+label(46,133,'Source')+label(353,119,'Drain'))
$('note').textContent='The cross-section, bands and electron motion are schematic. The curve uses '+arr.length+' Sentaurus samples at VDS = '+(tf?'0.5':'1.0')+' V. Current is shown per µm for the 2D model. The two drain biases differ.'
$('raw').href=base+files[tf?0:1][0]+'/blob/main/'+(tf?'REFERENCE_des.log':'Id_Vg_REFERENCE_des.plt')
$('plotName').textContent=(tf?'TFET':'NMOS')+'  /  ID–VGS'
$('current').textContent='VGS '+v.toFixed(3)+' V  ·  ID '+id.toExponential(3)+' A/µm'
const X=x=>78+340*x/max,top=tf?-6:-3,low=tf?-12:-9,cap=tf?4e-7:3e-4
const Y=a=>231-196*(log?(Math.log10(a)-low)/(top-low):a/cap)
let s=label(76,17,'ID (A/µm)','start')+label(245,278,'VGS (V)')
for(let i=0;i<=5;i++){let x=X(i*max/5);s+=line(x,35,x,231)+label(x,251,(max*i/5).toFixed(2))}
for(let i=0;i<=(log?6:4);i++){let val=log?10**(low+i):cap*i/4,yy=Y(val);s+=line(78,yy,418,yy)+label(69,yy+4,val?val.toExponential(2).replace(/\.00|0(?=e)/g,''):'0','end')}
const pts=arr.map(([x,a])=>X(x)+','+Y(a))
$("mini").innerHTML=label(0,28,"ID  /  "+(log?"LOG":"LINEAR"),"start")+label(0,52,id.toExponential(2)+" A/µm","start")+'<g transform="translate(152 -4) scale(.65 .3)"><polyline fill="none" stroke="#63819a" stroke-width="4" points="'+pts.join(" ")+'"/><polyline fill="none" stroke="#7cf4cd" stroke-width="6" points="'+pts.slice(0,k+1).join(" ")+'"/></g><circle r="4" fill="#ffb46c" cx="'+(152+.65*X(v))+'" cy="'+(.3*Y(id)-4)+'"/>'
s+='<polyline points="'+pts.join(' ')+'" stroke="#68869a" fill="none" stroke-width="2"/><polyline points="'+pts.slice(0,k+1).join(' ')+'" stroke="#7cf4cd" fill="none" stroke-width="3"/>'+line(X(v),Y(id),X(v),231,'#f8b671')+'<circle cx="'+X(v)+'" cy="'+Y(id)+'" r="5" fill="#ffb46c"/>'
$('plot').innerHTML=s
dots()
}
function dots(){
$('particles').innerHTML=Array.from({length:9},(_,i)=>{
const x=64+((i*34+phase)%306)
return '<circle cx="'+x+'" cy="'+(117+Math.sin(i)*3)+'" r="3.4" opacity="'+(tf&&x>120&&x<150-27*flow?0:flow)+'"/>'
}).join('')
}
function animate(t){
if(playing){
let next=Math.min(curves[tf].length-1,Math.floor((t-start)/7000*(curves[tf].length-1)))
if(k!==next){k=next;draw()}
if(k===curves[tf].length-1)pause()
}
if(!reduced&&t-frame>34){phase=(phase+flow*3)%306;dots();frame=t}
if(!reduced||playing)requestAnimationFrame(animate)
}
function pause(){playing=false;$('run').textContent=$('play').textContent='▶ Sweep'}
function sweep(){
if(playing){pause();return}
k=0;draw();start=performance.now();playing=true;$('run').textContent=$('play').textContent='Ⅱ Pause'
if(reduced)requestAnimationFrame(animate)
}
function choose(n){
pause();tf=n;k=Math.round((curves[n].length-1)*.58)
$('mos').classList.toggle('active',!tf);$('tf').classList.toggle('active',!!tf)
$('bias').max=$('bias2').max=curves[n].length-1;draw()
}
$('run').onclick=$('play').onclick=sweep
$('mos').onclick=()=>choose(0);$('tf').onclick=()=>choose(1);$('switch').onclick=()=>choose(1-tf)
$('bias').oninput=$('bias2').oninput=e=>{pause();k=+e.target.value;draw()}
$('scale').onclick=()=>{log=!log;$('scale').textContent=log?'Use linear scale':'Use log scale';draw()}
$('csv').onclick=()=>{
const a=document.createElement('a');a.download=tf?'TFET.csv':'NMOS.csv'
a.href=URL.createObjectURL(new Blob(['VGS_V,ID_A_per_um,VDS_V\n'+curves[tf].map(x=>x.join(',')+','+(tf?.5:1)).join('\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
choose(0);if(!reduced)requestAnimationFrame(animate)
