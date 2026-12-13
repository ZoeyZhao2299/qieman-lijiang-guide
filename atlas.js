function drawAtlas(atlas,region){
let seed=137;
function grain(){seed=(seed*16807)%2147483647;return seed/2147483647}
const fields=['#DBEBE9','#DBEBE9','#B2D0CF','#BACBB9','#F7DDDD','#E1E6D4'];
let parcels='',ridge='',houses='';
for(let row=-2;row<34;row++)for(let col=-2;col<33;col++){
 const x=col*18+4*Math.sin(row*.28),y=row*21;
 parcels+='<rect x="'+x+'" y="'+y+'" width="'+(14+grain()*3)+'" height="'+(16+grain()*3)+'" rx="2" fill="'+fields[Math.floor(grain()*fields.length)]+'" opacity="'+(.28+grain()*.42)+'"/>';
}
for(let i=0;i<28;i++)ridge+='<path d="M-40 '+(122+i*5)+' Q36 '+(115+i*5)+' 72 '+(73+i*4)+' T154 '+(46+i*4)+' T250 '+(-38+i*3)+'" fill="none" stroke="#F7DDDD" opacity=".32"/>';
for(const [cx,cy] of [[205,267],[150,389],[304,486]])for(let i=0;i<10;i++){
 const x=cx+grain()*42-21,y=cy+grain()*20-10;
 houses+='<g transform="translate('+x+' '+y+')"><path fill="#E1E6D4" stroke="#F7DDDD" stroke-width=".8" d="M-5 0h10v7H-5z"/><path fill="#416970" d="M-8 1l4-4h8l4 4z"/></g>';
}
atlas.innerHTML='<defs><filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3"/></filter></defs><rect width="500" height="600" fill="#E1E6D4"/><g transform="rotate(-13 250 300)">'+parcels+'</g>'+ridge+'<path fill="#94B6BE" d="M-12 150L57 88 75 93 133 28 154 46 191 5 231 0 165 65 142 60 78 122Z"/><path fill="#F3F6EF" d="M93 75l40-47 21 18 37-41-34 55-20-12-18 22 5-15Z"/><path fill="#94B6BE" stroke="#8CA7A1" d="M27 428q26-23 49-16t4 35q-5 16-38 28t-26-17Z"/><path d="M285 81Q220 148 236 220T205 318Q198 352 164 408T231 473L310 523" fill="none" stroke="#F7DDDD" stroke-width="5"/><path d="M285 81Q220 148 236 220T205 318Q198 352 164 408T231 473L310 523" fill="none" stroke="#F3F6EF" stroke-width="3"/>'+houses+'<rect width="500" height="600" filter="url(#paper)" opacity=".09"/>';
if(region!=='近郊'){atlas.querySelectorAll('g[transform^="translate"]').forEach(g=>g.remove());}
// Express relief through printed slope hatching rather than a shadow or a gradient.
const ridges=[[0,142],[24,116],[40,119],[62,73],[76,86],[99,40],[113,58],[133,21],[150,49],[162,40],[185,75],[202,66],[231,108]];
let ink='<g transform="translate(0 5)"><path d="M'+ridges.map(p=>p.join(' ')).join(' L')+' L210 138 Q130 90 0 193Z" fill="#F3F6EF" stroke="#688C8C" stroke-width=".9"/>';
for(const [x,y] of ridges.filter((_,i)=>i%2===1)){
 ink+='<path d="M'+x+' '+y+'l-19 46 13-8-20 32 34-39-11 4 9-22Z" fill="#94B6BE"/>';
 for(let k=0;k<14;k++){const a=x+grain()*12-5,b=y+9+grain()*29;ink+='<path d="M'+a+' '+b+'q-3 8 -13 20" stroke="#8CA7A1" stroke-width=".55" fill="none"/>'}
}ink+='</g>';
let forest='';for(let i=0;i<95;i++){const x=30+grain()*140,y=145+grain()*62-x*.25;forest+='<path d="M'+x+' '+y+'l-2 5 1-.4-2 3.4h6l-2-4 1 .5Z" fill="#F7DDDD" opacity=".7"/>'}
const regionName={近郊:'白 沙 坝 子',雪山:'玉 龙 山 麓',远行:'滇 西 北',交通:'丽 江 坝'}[region];
atlas.insertAdjacentHTML('beforeend',ink+forest+'<text x="16" y="255" fill="#416970" font-size="12" font-family="serif">'+regionName+'</text>');
if(region==='近郊')return;
const art={
 雪山:'<path d="M0 340Q75 262 104 184T162 51l35-37 27 59 13-12 40 90-43-32-26 37-22-43-32 71-39 47-35 62Z" fill="#87988d"/><path d="m140 98 57-84 27 59-25-25-10 21-7-8-16 28 6-25Z" fill="#fffdf2"/><path d="M299 210q22-21 43-10t23 29q-9 24-44 27t-42 23q-3-39 20-69Z" fill="#83a7a9"/><path d="M254 478Q280 401 265 367t63-108" fill="none" stroke="#a59a7e" stroke-dasharray="5 6"/>',
 远行:'<path d="M0 108Q54 162 65 215t83 66q41 3 39 52t83 81" stroke="#94b1b1" stroke-width="8" fill="none"/><path d="M350 178q-16-16 6-48t22-45q12-17 30-7t3 38q-17 17-19 45t-42 17Z" fill="#8faeae"/><text x="46" y="290" fill="#526958" font-size="13">金沙江</text>',
 交通:'<path d="M220 90Q184 210 223 290t56 168" fill="none" stroke="#b5a484" stroke-width="5"/><path d="M220 90Q184 210 223 290t56 168" fill="none" stroke="#fff9e7" stroke-width="2"/><text x="30" y="240" fill="#5b685c" font-size="15">向南 · 丽江城区</text>'
};
atlas.innerHTML='<rect width="500" height="600" fill="#eeeadc"/>'+ridge+art[region]+'<text x="20" y="560" font-size="12" fill="#6f796b">'+regionName+'</text>';
}
