const app=document.querySelector('#app'),edition=document.body.dataset.edition;
const home='玉龙县白沙镇雪屿且慢民宿',regions=['近郊','雪山','远行','交通'];
const state={region:'近郊',type:'全部',time:0,distance:0,only:false,zoom:1,x:0,y:0,travel:'driving'};
let saved=[];try{saved=JSON.parse(localStorage.getItem('qieman-favourites')||'[]')}catch{}
const find=name=>places.find(p=>p.name===name);
const idLink=p=>'#place='+encodeURIComponent(p.name);
const link=p=>'<a href="'+idLink(p)+'">'+p.name+'</a>';
const options=items=>items.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('');
const navLink=(p,method)=>'https://api.map.baidu.com/direction?'+new URLSearchParams({origin:home,destination:p.dest,region:'丽江市',mode:method,output:'html'});
const townStops=['大水车','四方街','木府'];
for(const [name,en,lead,intro] of [['大水车','Water Wheels','从水车旁认清古城入口。','先在岸边看一会儿水轮，再沿水渠往四方街走。约同行的人在这里碰面，比在巷子里找人容易。'],['四方街','Sifang Square','在街巷交汇处停一下。','从广场边缘挑一条石板巷，走过几间铺子，再循水声折回来。想接着看院落，可以继续步行去木府。']]) places.push({...find('丽江古城'),name,en,lead,intro,hours:0.5,images:[],experiences:['沿街步行','留意水渠','记住返程入口']});
find('丽江古城').images.unshift('dayan-blossom');
const oldPhotos={'大水车':['Old_Town_of_Lijiang_water_wheels_front_2.JPG','BrokenSphere','BY-SA 3.0'],'四方街':['丽江四方街.JPG','Gisling','BY 3.0'],'木府':['Lijiang_Oct_2007_296.jpg','G41rn8','BY-SA 4.0']};
const remotePins={'虎跳峡':[12,7],'泸沽湖':[85,8],'丽江站':[39,89],'丽江三义国际机场':[80,93]};
const xy=p=>remotePins[p.name]||[p.x,p.y];
const owner=p=>townStops.includes(p.name)?'丽江古城':p.region==='雪山'?'玉龙雪山':p.name==='龙女湖'?'玉湖村':p.name;
const baseName=p=>p.name==='龙女湖'?'玉湖村':p.name;
const mapName=p=>baseName(p)==='玉湖村'?'玉湖村 · 龙女湖':p.name;
const yuhuCaptions={'dayan-blossom':'丽江古城 · 花枝下的雪山与屋檐','yuhu-lakeside':'云影下的湖岸','yuhu-meadow':'湖边的草甸','yuhu-street':'石头村望金色山脊','spruce-pasture':'云杉坪 · 草甸上的牛群','spruce-peaks':'云杉坪 · 越过林梢看雪峰','dayan-bamboo':'丽江古城 · 竹灯笼下的石板巷','dayan-lanterns':'丽江古城 · 沿街红灯笼与远山','dayan-umbrellas':'丽江古城 · 彩伞下的街巷','wenhai-reflection':'文海 · 湖面的山影与白云','wenhai-pasture':'文海 · 云雾下的草甸牛群','dongba-reflection':'东巴谷 · 日照金山与水中倒影'};
function album(p){
 const scene=localPress[p.name];
 if(scene){const [file,title,credit,article]=scene;return '<figure><img style="display:block;width:100%;height:auto;max-height:360px;object-fit:contain;clip-path:none" src="assets/'+file+'.jpg" alt="'+title+'"><figcaption class="caption">'+title+' · <a target="_blank" rel="noopener" href="https://www.lijiang.cn/article/'+article+'.html">'+credit+' ↗</a></figcaption></figure>'}
 if(p.images.length<2)return visual(p);
 return '<section class="album" aria-label="景点照片"><div class="frames" tabindex="0">'+p.images.map((_,i)=>photo(p,i)).join('')+'</div><div class="album-nav"><button aria-label="上一张照片">←</button><small aria-live="polite"></small><button aria-label="下一张照片">→</button></div></section>';
}
function wireAlbum(){
 const track=document.querySelector('.frames');if(!track)return;
 const buttons=track.nextElementSibling.querySelectorAll('button');
 const page=()=>Math.round(track.scrollLeft/track.clientWidth);
 const to=i=>track.scrollTo({left:i*track.clientWidth,behavior:'smooth'});
 function sync(){const i=page();buttons[0].disabled=i<=0;buttons[1].disabled=i>=track.children.length-1;track.nextElementSibling.querySelector('small').textContent=(i+1)+' / '+track.children.length+'　左右滑动查看'}
 buttons[0].onclick=()=>to(page()-1);buttons[1].onclick=()=>to(page()+1);track.onscroll=sync;sync();
}
function photo(p,index=0){const im=p.images[index];if(im==='glacier-boardwalk')return '<figure><img style="height:auto;clip-path:none" src="assets/glacier-boardwalk.png" alt="游客沿冰川公园雪地木栈道走向观景平台"><figcaption class="caption">冰川公园雪地栈道 · 图片署名：新华社</figcaption></figure>';if(yuhuCaptions[im])return '<figure><img src="assets/'+im+'.jpg" alt="'+yuhuCaptions[im]+'"><figcaption>'+yuhuCaptions[im]+' · 用户提供</figcaption></figure>';if(im==='black-dragon-pool')return '<figure class="pool-photo"><div class="pool-frame"><img src="assets/black-dragon-pool.jpg" alt="从黑龙潭望见晨光中的玉龙雪山与水中倒影"></div><figcaption class="caption">黑龙潭望玉龙雪山 · 用户提供</figcaption></figure>';return im?'<figure><div class="plate"><img src="assets/'+im+'.jpg" alt="'+p.name+'实景"></div><figcaption class="caption">'+p.name+' · '+(im.startsWith('location')?'云南《丽江市取景地推荐》':'文化和旅游部乡村旅游线路')+'</figcaption></figure>':''}
function visual(p){if(oldPhotos[p.name]){const [name,author,license]=oldPhotos[p.name],h=({'大水车':'8a','四方街':'9f','木府':'6e'})[p.name],file=encodeURIComponent(name);return '<figure><img style="object-fit:contain;height:auto;max-height:350px" src="https://upload.wikimedia.org/wikipedia/commons/'+h[0]+'/'+h+'/'+file+'" alt="'+p.name+'实景（联网加载）"><figcaption><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:'+file+'">'+p.name+' · '+author+' · CC '+license+' ↗</a></figcaption></figure>'}return photo(p)||'<figure class="plate"><svg viewBox="0 0 450 210" role="img" aria-label="山脊意象插画"><path fill="#829ca9" d="M0 180l68-30 44-57 21 17 67-88 31 60 33-20 58 62 28-13 100 57v42H0Z"/><path fill="#f4f0e5" d="m161 76 39-54 31 60-31-33-8 20-1-10Z"/></svg><figcaption>山脊意象 · 原创插画</figcaption></figure>'}
const golden='<h2>日照金山观赏指南</h2><p>晴天日出前，先找一处能望见雪峰、东方天空也较开阔的位置。太阳刚越过地平线时，峰顶可能先接到低角度的暖光，坝子仍留在阴影里。</p><p>建议前晚查丽江当地日出时间、云量与风况，提前约半小时到位。白沙开阔街口和玉湖村公共道路可以作候选机位，现场确认视线。用长焦保留山脊，轻点亮部测光。云层遮住峰顶或东方低云挡光，都可能看不到金色。</p>';
const practical='<h2>出发前的小提醒</h2><p>保存民宿地址：玉龙县白沙村委会忠义村三组56号。约车时把目的地细化到入口，进雪山前再看票面写的是哪条索道。高原天气变化快，带一层防风外套、饮水和防晒用品。</p><p>原索道停运的牦牛坪暂不纳入推荐行程。票价、末班车和开放情况请以当天公告为准。照片为内部选片样稿，来源和授权状态见项目记录。</p>';
const notes={
 白沙古镇:['街角可以同时读到壁画、民居和山的关系，也方便中途回店休息。','早晨顺光看街面，午后挑带阴影的屋檐。','开放街巷与壁画院落分别管理，先确认壁画是否开放。'],
 束河古镇:['从桥到水源有一条容易记住的步行线，走短走长都方便。','阴天拍水面反光时，沿岸多走几步避开亮白天空。','把集合点定在同一个入口，少在石板路上拖箱。'],
 丽江古城:['适合把半天花在一条支巷里，天光和灯光交接时再走回主街。','日落前后在水渠转弯处取景，给行人留路。','古城外围下车，返程前确认司机所在街口。'],
 玉湖村:['石墙、村道和山脚田野在步行范围内能形成完整的一段散步。','晴天用石墙做前景；起风时在村内缩短行程。','龙女湖另算往返时间。拍摄院落前征得主人同意。'],
 玉龙雪山:['同一片群峰在山脚、林缘和高处看起来很不同，值得留出一天。','早晨先看峰顶云量。春夏山脚可关注草甸，冬季留意冰雪路面。','两条索道的票和乘车方向各自独立，不能替换使用。'],
 蓝月谷:['山上的云遮住峰顶时，低处水岸仍有颜色和细节可看。','阴天拍水底层次，晴天避开直射反光，带一层防风衣。','不要下水或越过隔离设施，先记好返程车站。'],
 云杉坪:['从暗处的森林走向亮处草甸，风景的变化很适合慢步观察。','上午从栈道寻找林间侧光，雨后把木板当湿滑路面走。','按小索道票面时段检票，留足回到接驳站的时间。'],
 拉市海:['固定在一个观鸟点，比来回赶不同岸边更容易看清湿地。','带望远镜，冬季留意越冬水鸟。镜头放低，让水面作背景。','先问清开放入口和收费项目；保持距离，不追赶或投喂鸟群。'],
 泸沽湖:['在湖边住一晚，就有机会在完全不同的光线下走同一段岸。','日落前认好次日机位，早晚准备挡风外套。','大落水和里格是不同落客点，订房后按住址确认。']
};
function welcome(){app.innerHTML='<section class="hero"><div><small>雪屿且慢民宿　／　住客旅行手册</small><h1>丽江<br>漫游指南</h1><i class="folio">A Slow Journey Through Lijiang</i><p>欢迎住进白沙。今天可以只走到街口看山，也可以腾出一整天，沿着雪山的东麓慢慢走。</p><div class="tools"><a class="action primary" href="map.html">打开旅行地图 ↗</a><a class="action" href="zine.html">翻开旅行杂志 →</a></div></div>'+photo(find('玉龙雪山'))+'</section><hr><p>日照金山 · 雪屿且慢　｜　白沙村委会忠义村三组56号</p>'}
// Road distances and model driving minutes from the Baisha approach road (not live ETAs).
const driving={'束河古镇':[6,9],'丽江古城':[11,15],'黑龙潭':[9,11],'玉湖村':[14,22],'文海':[18,30],'东巴谷':[11,13],'拉市海':[18,20],'玉龙雪山':[22,22],'虎跳峡':[81,105],'泸沽湖':[198,160],'丽江站':[18,21],'丽江三义国际机场':[40,34]};
const stops={'虎跳峡':'丽江虎跳峡景区（玉龙县龙蟠乡）','文海':'文海村委会','东巴谷':'东巴谷日照金山观景区'};
for(const [n,[km]] of Object.entries(driving)){find(n).km=km;if(stops[n])find(n).dest=stops[n]}
find('丽江三义国际机场').intro='出发前核对机票上的航站楼。下方只估算道路行车时间，托运、安检和候机需要另外预留。';
const onwards={'蓝月谷':'到甘海子后换景区观光车，抵达湖区再步行。','云杉坪':'到甘海子后换乘观光车及云杉坪索道。','冰川公园':'到甘海子后按预约时段换乘观光车及冰川公园索道。','牦牛坪':'此数值仅供前往山脚参考，不代表索道开放。'};
const busNotes={
 '丽江古城':['白沙古镇旅游专线往大研古城，公布的全程单程约 40 分钟；步行、候车另计。','https://www.lijiang.cn/article/113195.html'],
 '束河古镇':['白沙古镇旅游专线往大研方向，在束河段下车。','https://www.lijiang.cn/article/113195.html'],
 '丽江站':['可先到丽江古城，再转火车站方向的古城快速直通车。','https://www.lijiang.cn/news/other/article/130241.html'],
 '虎跳峡':['先到丽江古城，再换丽江侧景区直通车；出发前核对开行日与集合点。','https://www.lijiang.cn/article/181895.html'],
 '玉龙雪山':['白沙古镇乘雪山轻轨旅游环线到观光火车站，再乘观光火车至甘海子。火车段约 35 分钟，不含步行与候车。','https://szb.lijiang.cn/pc/concent/202507/15/c88750.html']
};
function travel(p){
 const parent=owner(p),base=find(parent);
 const go=(mode,label)=>'<a class="action" target="_blank" rel="noopener" href="'+navLink(base,mode)+'">'+label+' ↗</a>';
 if(parent==='白沙古镇')return '<h3>已在白沙古镇内 · 0 公里</h3><p>出门即可逛古镇，不必打车。</p>'+go('walking','步行去白沙壁画');
 const [km,min]=driving[parent],bus=busNotes[parent],gorge=parent==='虎跳峡';
 const dest=parent==='玉龙雪山'?'甘海子集散区':base.dest;
 const more=onwards[p.name]||(townStops.includes(p.name)?'在大水车附近下车，'+(p.name==='大水车'?'步行到水车广场。':'再步行前往'+p.name+'。'):'');
 return '<h3>雪屿且慢 → '+dest+'</h3><p><b>打车约 '+km+' 公里 · '+(gorge?'约 1 小时 45 分钟':min>=60?Math.floor(min/60)+' 小时 '+min%60+' 分钟':min+' 分钟')+'</b></p><p class="caption">'+(gorge?'经丽江古城的分段参考，不是直达导航：白沙至古城约 11 公里、15 分钟；古城至丽江侧景区约 70 公里，按约 1.5 小时预留。':'按民宿附近道路至目的地附近可行车点估算，不含候车、拥堵和步行；实际以实时导航为准。')+'</p>'+(more?'<p>'+more+'</p>':'')+'<div class="tools">'+go('driving','查看驾车路线')+'</div>'+(bus?'<p><b>公共交通</b>　'+bus[0]+' <a href="'+bus[1]+'" target="_blank" rel="noopener">线路出处 ↗</a></p>':'')+go('transit','在地图查看公共交通');
}
const mountainStops=['冰川公园','云杉坪','蓝月谷'];
function selectPlace(p,follow=false){
 state.selected=owner(p);document.querySelectorAll('[data-route]').forEach(path=>path.classList.toggle('active',path.dataset.route===state.selected));
 document.querySelectorAll('.marker').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.place===state.selected)));
 detail(p);wireAlbum();
 const panel=document.querySelector('#panel');panel.scrollTop=0;
 if(follow&&innerWidth<=760)panel.scrollIntoView({block:'start'});
}
function detail(p){document.querySelector('#panel').innerHTML='<div class="article"><div class="bar"><button id="back">↑ 地图选点</button><button id="save"></button></div><div class="spread"><div><small>'+p.region+'　/　'+p.type+'</small><h1>'+p.name+'</h1><i class="folio">'+p.en+'</i><p>'+p.lead+'</p></div>'+album(baseName(p)==='玉湖村'?find('玉湖村'):p)+'</div><p>'+p.intro+'</p><h3>值得留意</h3><p>'+p.experiences.join('　／　')+'</p><div id="traffic"></div><h3>安排这段时间</h3><p>建议留出 '+p.hours+' 小时。'+(p.type==='山地'?'准备防风衣，按当天开放范围和体力决定折返点。':p.type==='古镇'?'上午看建筑细节，傍晚沿街散步。雨后石板湿滑，穿抓地力好的鞋。':'选择天光柔和的早晨或傍晚，出门前确认回程交通。')+'</p><p>开放时段、费用与预约规则请以景区当日公告为准。顺路可看：'+places.filter(q=>q!==p&&q.region===p.region).slice(0,2).map(link).join('、')+'。</p>'+(p.name==='玉龙雪山'?'<h3>雪山景区内</h3><p>'+places.filter(q=>q.region==='雪山').map(link).join('　')+'</p>':'')+'<div class="gallery"></div></div>';
 if(owner(p)==='丽江古城'||owner(p)==='玉龙雪山'){
  const menu=document.createElement('section');menu.className='mountain-menu';
  menu.innerHTML='<strong>'+owner(p)+'</strong><div class="tools" aria-label="景区游览点"></div>';
  for(const name of [owner(p),...(owner(p)==='丽江古城'?townStops:mountainStops)]){
   const button=document.createElement('button');button.textContent=name===owner(p)?'总览':name;
   button.classList.toggle('on',name===p.name);button.setAttribute('aria-pressed',String(name===p.name));
   button.onclick=()=>selectPlace(find(name));menu.lastChild.append(button);
  }
  document.querySelector('#panel .bar').after(menu);
 }
 if(baseName(p)==='玉湖村'){
 const row=document.createElement('div');row.className='tools';for(const [name,title] of [['玉湖村','逛石头村'],['龙女湖','去龙女湖']]){const btn=document.createElement('button');btn.textContent=title;btn.classList.toggle('on',p.name===name);btn.setAttribute('aria-pressed',p.name===name);btn.onclick=()=>selectPlace(find(name));row.append(btn)}document.querySelector('#panel .bar').after(row)}
 document.querySelector('#panel .spread').after(document.querySelector('#traffic'));
 // Each editorial note belongs to the place, not to a season inferred at runtime.
 if(notes[p.name]){const [,light,access]=notes[p.name];document.querySelector('.gallery').insertAdjacentHTML('beforebegin','<h3>光线与出行</h3><p>'+light+' '+access+'</p>')}
 const save=document.querySelector('#save');function label(){save.textContent=saved.includes(p.name)?'★ 已收藏':'☆ 收藏此地'}label();save.onclick=()=>{saved=saved.includes(p.name)?saved.filter(n=>n!==p.name):[...saved,p.name];try{localStorage.setItem('qieman-favourites',JSON.stringify(saved))}catch{}label()};
 function paint(){const box=document.querySelector('#traffic');box.innerHTML=travel(baseName(p)==='玉湖村'?find('玉湖村'):p)+(p.name==='龙女湖'?'<p>村内续程：从玉湖村广场步行至龙女湖约 20 分钟，游客中心至广场另计。</p>':'');box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{state.travel=b.dataset.mode;paint()})}if(state.travel==='walking'&&p.name!=='白沙古镇')state.travel='driving';paint();document.querySelector('#back').onclick=()=>{const b=document.querySelector('.marker[aria-pressed=true]');b?.focus();b?.scrollIntoView({block:'center'})}}
function atlas(){app.innerHTML='<small>FIELD ATLAS　／　从白沙出发</small><h1>丽江漫游指南</h1><p>从白沙的院门出发，点选地名，沿高亮路线查看这一站的照片与走法。</p><div id="layers" class="layout"><div class="left"><div class="viewport"><div class="sheet"><svg viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true"></svg><div id="pins"></div></div><b class="compass">↑ 北</b><small class="key">出发方向示意 · 非导航轨迹</small></div><div class="tools"><button id="minus">− 缩小</button><button id="plus">＋ 放大</button><button id="reset">复位</button><small>放大后可拖动</small></div><details><summary>筛选与地点目录</summary><div class="tools"><label>类型 <select id="type"></select></label><label>停留 <select id="time">'+options([[0,'不限'],[2,'≤ 2 小时'],[4,'≤ 4 小时']])+'</select></label><label>里程 <select id="distance">'+options([[0,'不限'],[10,'≤ 10 km'],[25,'≤ 25 km']])+'</select></label><label><input type="checkbox" id="only"> 只看收藏</label></div><div id="list" class="list"></div></details></div><aside class="side" id="panel" aria-label="所选景点"></aside></div>'+golden+practical;
 const el=id=>document.getElementById(id),sheet=document.querySelector('.sheet'),view=sheet.parentNode;
 drawAtlas(sheet.querySelector('svg'),state.region);
 function transform(){sheet.style.transform='translate('+state.x+'px,'+state.y+'px) scale('+state.zoom+')';view.style.touchAction=state.zoom>1?'none':'pan-y'}
 function reset(){state.zoom=1;state.x=state.y=0;transform()}
 el('type').innerHTML=options(['全部',...new Set(places.filter(p=>owner(p)===p.name).map(p=>p.type))].map(x=>[x,x]));
 function pins(){const list=places.filter(p=>owner(p)===p.name&&(state.type==='全部'||p.type===state.type)&&(!state.time||p.hours<=state.time)&&(!state.distance||(p.km!=null&&p.km<=state.distance))&&(!state.only||saved.includes(p.name)||saved.some(n=>find(n)&&owner(find(n))===p.name)));
 const svg=sheet.querySelector('svg');svg.querySelector('.route-ink')?.remove();
 const lines=list.map(p=>{const [x,y]=xy(p),dx=x-58,dy=y-45;return '<path data-route="'+p.name+'" d="M290 270 Q'+((58+dx*.28)*5)+' '+((45+dy*.72)*6)+' '+(x*5)+' '+(y*6)+'"/>'}).join('');
 svg.insertAdjacentHTML('beforeend','<g class="route-ink">'+lines+'</g>');
 el('pins').innerHTML=list.map(p=>'<button class="marker" style="left:'+xy(p)[0]+'%;top:'+xy(p)[1]+'%" data-place="'+p.name+'">'+mapName(p)+(p.name==='玉龙雪山'?'<span class="mountain-subtitle">冰川公园 · 云杉坪 · 蓝月谷</span>':'')+'</button>').join('')+'<b class="origin" style="left:58%;top:45%"><small>⌂ 民宿出发点</small>雪屿且慢</b>';
 el('pins').querySelectorAll('button').forEach(b=>b.onclick=()=>selectPlace(find(b.dataset.place),true));el('list').innerHTML=list.map(p=>'<a href="'+idLink(p)+'">'+mapName(p)+'<small>'+p.hours+' h　'+(p.km!=null?p.km+' km':'待核')+'</small></a>').join('')||'<p>这一组条件下没有地点。</p>';if(list.length)selectPlace(list.find(p=>p.name===state.selected)||list[0]);else el('panel').innerHTML='<p>暂无匹配地点，可以调整左侧筛选条件。</p>'}
 for(const k of ['type','time','distance','only']){const e=el(k);if(k==='only')e.checked=state[k];else e.value=state[k];e.onchange=()=>{state[k]=k==='only'?e.checked:k==='type'?e.value:Number(e.value);pins()}}
 el('plus').onclick=()=>{state.zoom=Math.min(2.5,state.zoom+.5);transform()};el('minus').onclick=()=>{state.zoom=Math.max(1,state.zoom-.5);if(state.zoom===1)reset();transform()};el('reset').onclick=reset;let drag=null;
 view.onpointerdown=e=>{if(state.zoom<=1||e.target.closest('button'))return;drag=[e.clientX-state.x,e.clientY-state.y];view.setPointerCapture(e.pointerId)};view.onpointermove=e=>{if(!drag)return;const maxX=view.clientWidth*(state.zoom-1)/2,maxY=view.clientHeight*(state.zoom-1)/2;state.x=Math.max(-maxX,Math.min(maxX,e.clientX-drag[0]));state.y=Math.max(-maxY,Math.min(maxY,e.clientY-drag[1]));transform()};view.onpointerup=view.onpointercancel=()=>drag=null;transform();pins()}

function fromHash(follow){
 const p=find(decodeURIComponent(location.hash.replace('#place=','')));
 if(!p)return;
 if(!Array.from(document.querySelectorAll('.marker')).some(b=>b.dataset.place===owner(p))){
 Object.assign(state,{region:'近郊',type:'全部',time:0,distance:0,only:false,zoom:1,x:0,y:0,selected:p.name});atlas()}
 selectPlace(p,follow);if(follow&&innerWidth>760)document.querySelector('.layout').scrollIntoView({block:'start'});
}
const localPress={
 '丽江站':['rail-transfer','丽江站 · 中转换乘通道','丽江火车站供图',166917],
 '虎跳峡':['gorge-jinsha','丽江虎跳峡 · 金沙江穿过峡谷','丽江融媒 / 吴星 摄',164473],
 '丽江三义国际机场':['sanyi-terminal','丽江三义机场 · 2026 年 8 月建设中的 T3 航站区，非当日乘机指引','丽江融媒 / 杨四娟 摄',178367]
};
atlas();fromHash(false);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#place="]');if(!a)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));fromHash(true)});
