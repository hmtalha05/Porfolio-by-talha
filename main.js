const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
$('#year').textContent=new Date().getFullYear();

const menu=$('#menu'), toggle=$('#toggle');
const setMenu=o=>{menu.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o)};
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};

addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  $('#bar').style.width=(max>0?scrollY/max*100:0)+'%';
},{passive:true});

// CV placeholder: put your PDF link in href="#" and this message stops showing.
$$('.cv').forEach(a=>a.addEventListener('click',e=>{
  if(a.getAttribute('href')!=='#')return;
  e.preventDefault();
  a.closest('div:not(.btns)').querySelector('.cvnote').textContent='CV download will be available soon.';
}));

// Sends to email (FormSubmit, no mail app needed) and/or opens WhatsApp with the message ready.
$('#form').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,d=new FormData(f),via=d.get('via'),name=d.get('name'),email=d.get('email'),msg=d.get('message');
  const note=$('#formnote'),btn=f.querySelector('button'),text='Hi Talha, this is '+name+' ('+email+').\n\n'+msg;
  const wa='https://wa.me/923462039921?text='+encodeURIComponent(text),mail='mailto:hmtalhaatiq@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(msg+'\n\n'+name+'\n'+email);
  let waOk=true,mailOk=true;
  if(via!=='email'){const w=window.open(wa,'_blank');if(w)w.opener=null;else waOk=false}
  btn.disabled=true;note.textContent='Sending...';
  if(via!=='wa'){
    try{
      const r=await fetch('https://formsubmit.co/ajax/hmtalhaatiq@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name,email,message:msg,_subject:'Portfolio enquiry from '+name,_replyto:email,_template:'table'})});
      const j=await r.json();if(!r.ok||j.success==='false')throw 0;
    }catch(err){mailOk=false;if(via!=='wa')location.href=mail}
  }
  btn.disabled=false;
  const parts=[];
  if(via!=='wa')parts.push(mailOk?'Email sent.':'Email could not be sent directly, so your email app was opened. Press Send there.');
  if(via!=='email')parts.push(waOk?'WhatsApp opened: press Send there.':'WhatsApp was blocked by your browser. Tap here: <a href="'+wa+'" target="_blank" rel="noopener">open WhatsApp</a>.');
  note.innerHTML=parts.join(' ');
  if(mailOk&&waOk)f.reset();
});

/* ---------- VIP effects ---------- */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches, root=document.documentElement;

function click(){try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=180;g.gain.setValueAtTime(.12,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.08);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.09)}catch(e){}}
function tug(el){el.classList.remove('pull');void el.offsetWidth;el.classList.add('pull');click()}

const intro=$('#intro');
const unlock=()=>{if(!root.classList.contains('locked'))return;root.classList.remove('locked');if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}route();type()};
const enter=()=>{$('.hint').textContent='Tap the glowing orb to enter ✨'};
function iris(cx,cy){
  const R=Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy))+60,m=$('main'),rb=document.createElement('div');
  rb.style.cssText='position:fixed;z-index:70;pointer-events:none;border-radius:50%;border:3px solid #ffe9a8;box-shadow:0 0 40px 10px rgba(232,194,104,.8),inset 0 0 40px rgba(232,194,104,.6)';
  document.body.append(rb);m.classList.add('zin');
  const t0=performance.now(),D=calm?1:1100;
  (function f(t){
    const k=Math.min(1,(t-t0)/D),r=R*(1-Math.pow(1-k,2.2)),mk='radial-gradient(circle at '+cx+'px '+cy+'px,transparent '+r+'px,#000 '+(r+2)+'px)';
    intro.style.webkitMaskImage=mk;intro.style.maskImage=mk;
    rb.style.cssText+=';left:'+(cx-r)+'px;top:'+(cy-r)+'px;width:'+2*r+'px;height:'+2*r+'px';
    if(k<1)return requestAnimationFrame(f);
    rb.remove();unlock();intro.style.webkitMaskImage=intro.style.maskImage='';setTimeout(()=>m.classList.remove('zin'),700);
  })(t0);
}
$('#seal').onclick=function(){
  if(this.dataset.go)return;this.dataset.go=1;click();
  const r=this.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  $('.hint').style.opacity=0;
  this.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(900deg) scale(1.6)',boxShadow:'0 0 160px 60px rgba(255,233,168,.95)'}],{duration:calm?1:1200,easing:'cubic-bezier(.45,0,.25,1)',fill:'forwards'}).onfinish=()=>{click();iris(cx,cy)};
};
let typing=false;
function type(){
  if(typing||calm)return;typing=true;
  const el=$('.role'),words=['Network Automation Engineer','Python Programming','WAN / LAN Troubleshooting','Data Center Operations'];
  let w=0,i=0,dir=1;
  (function step(){
    el.textContent=words[w].slice(0,i);
    let wait=dir>0?70:35;
    if(dir>0&&i===words[w].length){dir=-1;wait=1800}
    else if(dir<0&&i===0){dir=1;w=(w+1)%words.length}
    i=Math.max(0,Math.min(words[w].length,i+dir));
    setTimeout(step,wait);
  })();
}
if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}}
if(calm){type()}
else{
  root.classList.add('locked');
  $('#cord').onclick=function(){if(intro.classList.contains('on-light'))return;tug(this);intro.classList.add('on-light');$('.hint').textContent='Welcome ✨';setTimeout(enter,1300)};
}

function replayIntro(){
  if(calm)return;
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  $('#flash').getAnimations().forEach(a=>a.cancel());$('main').classList.remove('zin','zout');
  const sl=$('#seal');sl.getAnimations().forEach(a=>a.cancel());delete sl.dataset.go;
  intro.classList.remove('on-light','gone');intro.style.webkitMaskImage=intro.style.maskImage='';
  const h=$('.hint');h.style.opacity='';h.textContent='Pull the golden cord to light the chandelier 💡';
  root.classList.remove('lights-off');root.classList.add('locked');
  route();scrollTo(0,0);
}
window.replayIntro=replayIntro;
let hiddenAt=0;
const goneNow=()=>{if(!hiddenAt)hiddenAt=performance.now()};
const backNow=()=>{if(hiddenAt&&performance.now()-hiddenAt>1200)replayIntro();hiddenAt=0};
document.addEventListener('visibilitychange',()=>document.hidden?goneNow():backNow());
addEventListener('blur',goneNow);addEventListener('focus',backNow);
addEventListener('resize',()=>innerWidth<2||innerHeight<2?goneNow():backNow());
if('IntersectionObserver' in window)new IntersectionObserver(es=>es[0].isIntersecting?backNow():goneNow()).observe(document.documentElement);
addEventListener('pageshow',e=>{if(e.persisted)replayIntro()});
$('#switch').onclick=function(){tug(this);this.setAttribute('aria-pressed',root.classList.toggle('lights-off'))};

const glow=$('#glow');
addEventListener('pointermove',e=>{
  root.style.setProperty('--x',e.clientX+'px');root.style.setProperty('--y',e.clientY+'px');
  glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
},{passive:true});

$$('.card').forEach(c=>{
  c.addEventListener('pointermove',e=>{
    const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
    if(!calm&&e.pointerType==='mouse'&&c.tagName!=='FORM'&&!c.classList.contains('job'))
      c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*8}deg) rotateY(${(x/r.width-.5)*8}deg) translateY(-4px)`;
  });
  c.addEventListener('pointerleave',()=>c.style.transform='');
});

if(!calm){
  const cv=$('#net'),g=cv.getContext('2d');let W,H,pts;
  const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(36,W/30|0)},()=>({x:Math.random()*W,y:Math.random()*H,a:(Math.random()-.5)*.5,b:(Math.random()-.5)*.5}))};
  size();addEventListener('resize',size);
  let fr=0;
  (function draw(){
    requestAnimationFrame(draw);
    if((fr++&1)||root.classList.contains('locked'))return;
    g.clearRect(0,0,W,H);g.fillStyle='#fff6d8';
    pts.forEach((p,i)=>{
      p.x+=p.a;p.y+=p.b;if(p.x<0||p.x>W)p.a*=-1;if(p.y<0||p.y>H)p.b*=-1;
      g.beginPath();g.arc(p.x,p.y,1.8,0,7);g.fill();
      for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<110){g.strokeStyle=`rgba(232,194,104,${(1-d/110)*.45})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}
    });
  })();
}

/* count-up numbers */
if(!calm&&'IntersectionObserver' in window){
  const count=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;count.unobserve(e.target);
    const el=e.target,n=+el.dataset.n,d=el.dataset.n.includes('.')?2:0,t0=performance.now();
    (function f(t){const k=Math.max(0,Math.min(1,(t-t0)/1500));el.textContent=(n*k).toFixed(d);if(k<1)requestAnimationFrame(f)})(t0);
  }));
  const go=()=>$$('[data-n]').forEach(el=>count.observe(el));
  if(root.classList.contains('locked'))new MutationObserver((m,o)=>{if(!root.classList.contains('locked')){o.disconnect();go()}}).observe(root,{attributes:true});else go();
}

/* ---------- inner pages ---------- */
const PAGES=['about','skills','experience','projects','education','certificates','code','contact'];
$$('section').forEach(s=>{
  s.querySelectorAll('h2,.card,.about,.extra,.contact>div>*').forEach((el,i)=>el.style.setProperty('--i',i));
  s.querySelectorAll('li').forEach((el,j)=>el.style.setProperty('--j',j));
  const b=document.createElement('a');b.className='back';b.href='#home';b.textContent='← Back to doors';s.prepend(b);
  b.onclick=e=>{e.preventDefault();if(calm){location.hash='home';return}
    const a=s.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.9)'}],{duration:350,easing:'ease-in',fill:'forwards'});
    a.onfinish=()=>{location.hash='home';route();a.cancel()}};
});
$$('.dr').forEach(d=>d.onclick=()=>{
  if(d.classList.contains('open'))return;
  d.classList.add('open');click();
  const r=d.getBoundingClientRect();setTimeout(()=>warp(d.dataset.go,r.left+r.width/2,r.top+r.height/2,true),calm?0:750);
});
let cur='',curPage=null;
(function(){
  const box=$('#doors');let idx=-1,pause=0;
  ['pointerdown','touchstart','wheel'].forEach(ev=>box.addEventListener(ev,()=>pause=performance.now()+2500,{passive:true}));
  setInterval(()=>{
    if(calm||$('#homeView').style.display==='none'||root.classList.contains('locked')||performance.now()<pause||warping)return;
    const ds=[...box.querySelectorAll('.dr')];if(!ds.length)return;
    idx=(idx+1)%ds.length;
    const d=ds[idx];
    ds.forEach(x=>x.classList.remove('hl'));void d.offsetWidth;d.classList.add('hl');
    box.scrollTo({left:d.offsetLeft-box.offsetLeft-(box.clientWidth-d.offsetWidth)/2,behavior:'smooth'});
  },850);
})();
function route(){
  cur=location.hash;
  const id=cur.slice(1),s=PAGES.includes(id)?$('#'+id):null,prev=curPage;curPage=s?id:null;
  $('#homeView').style.display=s?'none':'';
  const lg=$('.langs');if(lg)lg.style.display=s?'none':'';
  $$('section').forEach(x=>{x.classList.remove('open','cur')});
  $$('.dr').forEach(d=>d.classList.remove('open'));
  $$('#menu a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
  if(s){s.classList.add('cur');void s.offsetWidth;s.classList.add('open');scrollTo(0,0)}
  else if(prev&&!calm)closeDoor(prev);
  else if(!id||id==='home')scrollTo(0,0);
  id==='code'?startCode():run++;
}
function closeDoor(id){
  const d=$('.dr[data-go="'+id+'"]'),box=$('#doors');if(!d)return;
  box.classList.add('noin');d.classList.add('open');void d.offsetWidth;
  scrollTo({top:box.getBoundingClientRect().top+scrollY-innerHeight/2+107,behavior:'instant'});
  box.scrollLeft+=d.getBoundingClientRect().left-box.getBoundingClientRect().left-(box.clientWidth-d.offsetWidth)/2;
  $('#homeView').animate([{opacity:0},{opacity:1}],{duration:350});
  setTimeout(()=>{d.classList.remove('open');setTimeout(click,780)},550);
}
addEventListener('hashchange',()=>{if(root.classList.contains('locked')){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return}if(location.hash!==cur)route()});

/* ---------- code studio ---------- */
const SN=[
{f:'backup.py',o:['python backup.py','10.0.0.1  config saved','10.0.0.2  config saved'],c:`from netmiko import ConnectHandler

routers = ["10.0.0.1", "10.0.0.2"]

for ip in routers:
    dev = ConnectHandler(device_type="cisco_ios", host=ip,
                         username="admin", password=KEY)
    dev.send_command("show ip interface brief")
    dev.save_config()  # config backup
    print(ip, "config saved")`},
{f:'card.js',o:['npm run dev','compiled successfully','card tilt ready on localhost:3000'],c:`const card = document.querySelector('.card');

card.addEventListener('mousemove', e => {
  const x = e.offsetX / card.clientWidth - 0.5;
  card.style.transform = 'rotateY(' + x * 14 + 'deg)';
});

async function load() {
  const res = await fetch('/api/projects');
  render(await res.json());
}`},
{f:'server.js',o:['node server.js','API running on port 5000','GET /api/trips 200 12ms'],c:`// Node + Express API
app.get('/api/trips', async (req, res) => {
  const trips = await db.trips.find({ user: req.user.id });
  res.json(trips);
});

app.post('/api/plan', auth, async (req, res) => {
  const plan = await ai.planTrip(req.body.city, 3);
  res.status(201).json(plan);
});`}];
const hl=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/(\/\/.*|#.*)|("[^"]*"|'[^']*')|\b(from|import|for|in|const|let|await|async|def|return)\b|\b(\d+)\b/g,
 (m,c,s,k,n)=>c?'<span class="c">'+c+'</span>':s?'<span class="s">'+s+'</span>':k?'<span class="k">'+k+'</span>':'<span class="n">'+n+'</span>');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let run=0,T=0;
function tabs(i){T=i;$$('.tabs button').forEach((b,k)=>b.classList.toggle('on',k===i));$('#fname').textContent=SN[i].f}
async function play(i,id){
  const sn=SN[i];tabs(i);$('#term').innerHTML='';
  if(calm){$('#src').innerHTML=hl(sn.c);$('#term').innerHTML=sn.o.map((l,k)=>k?l:'<b>$</b> '+l).join('<br>');return}
  for(let n=0;n<=sn.c.length;n++){
    if(id!==run)return;
    $('#src').innerHTML=hl(sn.c.slice(0,n))+'<span class="cur2"></span>';
    await wait(sn.c[n-1]==='\n'?150:18+Math.random()*28);
  }
  for(const [k,l] of sn.o.entries()){
    if(id!==run)return;
    $('#term').innerHTML+=(k?'<br>':'<b>$</b> ')+l;await wait(k?500:350);
  }
  await wait(2800);
  if(id===run)play((i+1)%SN.length,id);
}
function startCode(){play(T,++run)}
$$('.tabs button').forEach((b,i)=>b.onclick=()=>{T=i;startCode()});

/* ---------- zoom + light transition ---------- */
let warping=false;
function warp(go,ox,oy,zoomMain){
  if(calm){location.hash=go;return}
  warping=true;
  const m=$('main'),fl=$('#flash');let za=null;
  fl.style.setProperty('--fx',ox+'px');fl.style.setProperty('--fy',oy+'px');
  if(zoomMain){const r=m.getBoundingClientRect();m.style.transformOrigin=(ox-r.left)+'px '+(oy-r.top)+'px';za=m.animate([{transform:'scale(1)'},{transform:'scale(2.4)'}],{duration:700,easing:'cubic-bezier(.5,0,1,1)',fill:'forwards'})}
  fl.animate([{opacity:0,transform:'scale(.04)'},{opacity:.35,transform:'scale(.35)',offset:.45},{opacity:1,transform:'scale(1.2)'}],{duration:700,easing:'ease-in',fill:'forwards'}).onfinish=()=>{
    location.hash=go;route();
    if(za)za.cancel();m.style.transformOrigin='';m.classList.add('zin');
    fl.getAnimations().forEach(a=>a.cancel());
    fl.animate([{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'scale(1.6)'}],{duration:900,easing:'ease-out'}).onfinish=()=>{m.classList.remove('zin');warping=false};
  };
}

/* ---------- 3D tech cube ---------- */
(function(){
  const cv=$('#cube'),g=cv.getContext('2d');
  const D=[1.5,1,1],UV=[[-.5,-.45],[.5,-.45],[0,.5]];
  const F=[[0,1,'Python,JavaScript,Java','code'],[0,-1,'Cisco,VLAN,Routing','skills'],[1,1,'Linux,Data Center,NOC','experience'],[1,-1,'WAN/LAN,Switching,Automation','skills'],[2,1,'HTML/CSS,WordPress,Full-Stack','projects'],[2,-1,'REST APIs,Database,MS Office','projects']];
  const N=[];
  F.forEach(([a,s,l,go])=>l.split(',').forEach((t,k)=>{
    const p=[0,0,0],o=[0,1,2].filter(x=>x!==a);
    p[a]=s*D[a];p[o[0]]=UV[k][0]*D[o[0]]*1.6;p[o[1]]=UV[k][1]*D[o[1]]*1.6;
    N.push({t,go,p,f:0});
  }));
  const C=[];for(let i=0;i<8;i++)C.push([i&1?1:-1,i&2?1:-1,i&4?1:-1].map((v,k)=>v*D[k]));
  const E=[];for(let i=0;i<8;i++)for(let b=1;b<8;b<<=1)if(!(i&b))E.push([i,i|b]);
  const L=[],seen=new Set();
  N.forEach((a,i)=>N.map((b,j)=>[j,Math.hypot(...a.p.map((v,k)=>v-b.p[k]))]).filter(o=>o[0]!==i).sort((x,y)=>x[1]-y[1]).slice(0,3).forEach(([j])=>{
    const key=Math.min(i,j)+'-'+Math.max(i,j);if(!seen.has(key)){seen.add(key);L.push([i,j])}
  }));
  let vis=true;new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
  let W,H,ay=.6,ax=.42,zs=1,drag=null,moved=0,pulses=[],ph='spin',pt=0,fi=-1,fn=null,hold=0,clicked=false,last=0,TR={s:1,ex:0,ey:0};
  let ROLL=-.4;const SPIN=.9,NAMES={code:'Programming',skills:'Skills',experience:'Experience',projects:'Projects'};
  const size=()=>{const r=Math.min(1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)};
  size();addEventListener('resize',size);
  function pr(p){
    const c=Math.cos(ay),s=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),cr=Math.cos(ROLL),sr=Math.sin(ROLL);
    const x1=p[0]*c+p[2]*s,z1=-p[0]*s+p[2]*c,y2=p[1]*cx-z1*sx,z2=p[1]*sx+z1*cx;
    const xr=x1*cr-y2*sr,yr=x1*sr+y2*cr,k=Math.min(W/5,H/3.7)*6/(6-z2);
    return {x:W/2+xr*k,y:H/2-yr*k,z:z2,k};
  }
  const line=(a,b,st,w)=>{g.strokeStyle=st;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
  (function draw(now){
    requestAnimationFrame(draw);
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(!vis)return;
    if(!drag&&!calm){ax=.42+.5*Math.sin(now/1700);ROLL=-.4+.45*Math.sin(now/2300)}
    if($('#homeView').style.display==='none'||!W){zs=1;fn=null;clicked=false;ph='spin';pt=now;return}
    let zT=1;
    if(clicked)zT=4.6;
    else if(drag){ph='spin';pt=now;fn=null}
    else if(now<hold){ay+=SPIN*dt;ph='spin';pt=now;fn=null}
    else if(ph==='spin'){ay+=SPIN*dt;if(now-pt>650&&!calm){fi=(fi+1)%N.length;fn=N[fi];ph='in';pt=now}}
    else{
      const p=fn.p,d=Math.atan2(-p[0],p[2])-ay;
      ay+=(((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*Math.min(1,dt*9);
      zT=2;
      if(ph==='in'&&now-pt>420){ph='hold';pt=now}
      else if(ph==='hold'&&now-pt>800){ph='out';pt=now}
      else if(ph==='out'){zT=1;ay+=SPIN*dt;if(now-pt>250&&zs<1.04){ph='spin';pt=now;fn=null}}
    }
    zs+=(zT-zs)*Math.min(1,dt*(clicked?7:4));
    g.clearRect(0,0,W,H);
    const cp=C.map(pr);N.forEach((n,i)=>{Object.assign(n,pr(n.p));if(!calm)n.y+=Math.sin(now/260+i*1.3)*7});
    const w=Math.min(1,(zs-1)*1.1),ex=W/2+((fn?fn.x:W/2)-W/2)*w,ey=H/2+((fn?fn.y:H/2)-H/2)*w;
    TR={s:zs,ex,ey};
    g.save();g.translate(W/2,H/2);g.scale(zs,zs);g.translate(-ex,-ey);
    E.forEach(([i,j])=>line(cp[i],cp[j],'rgba(232,194,104,.4)',1.2));
    L.forEach(([i,j])=>line(N[i],N[j],'rgba(232,194,104,'+(.12+.22*((N[i].z+N[j].z+5)/10))+')',1));
    if(!calm&&Math.random()<.06){const l=L[Math.random()*L.length|0];pulses.push({l,t:0})}
    pulses=pulses.filter(u=>{
      const a=N[u.l[0]],b=N[u.l[1]];u.t+=.025;
      g.fillStyle='#fff';g.shadowColor='#E8C268';g.shadowBlur=14;
      g.beginPath();g.arc(a.x+(b.x-a.x)*u.t,a.y+(b.y-a.y)*u.t,2.6,0,7);g.fill();g.shadowBlur=0;
      if(u.t>=1){b.f=1;return false}return true;
    });
    [...N].sort((a,b)=>a.z-b.z).forEach(n=>{
      if(n===fn)n.f=1.2;
      const al=.5+.5*((n.z+2.5)/5);
      g.shadowColor='#E8C268';g.shadowBlur=(n.f>.12||n===fn)?10+n.f*24:0;g.fillStyle='rgba(255,247,222,'+Math.min(1,al+n.f)+')';
      g.beginPath();g.arc(n.x,n.y,4+n.z*.7+n.f*5,0,7);g.fill();g.shadowBlur=0;
      g.font='600 '+Math.round(11+n.z*1.1)+'px Inter,sans-serif';g.fillStyle='rgba(246,241,228,'+al+')';
      g.fillText(n.t,n.x+10,n.y+4);n.f*=.94;
      if(n===fn){
        g.strokeStyle='#fff3c4';g.lineWidth=1.5;g.beginPath();g.arc(n.x,n.y,12+3*Math.sin(now/140),0,7);g.stroke();
        const tx='Opens '+NAMES[n.go];g.font='600 10px Inter,sans-serif';const tw=g.measureText(tx).width;
        g.fillStyle='rgba(8,11,22,.88)';g.fillRect(n.x+8,n.y+10,tw+14,20);g.strokeStyle='#e8c268';g.lineWidth=1;g.strokeRect(n.x+8,n.y+10,tw+14,20);
        g.fillStyle='#ffe9a8';g.fillText(tx,n.x+15,n.y+24);
      }
    });
    g.restore();
  })(performance.now());
  const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left-W/2)/TR.s+TR.ex,(e.clientY-r.top-H/2)/TR.s+TR.ey]};
  const hit=(x,y)=>{let b=null,bd=28/TR.s;N.forEach(n=>{const d=Math.hypot(n.x-x,n.y-y)-n.z*3;if(d<bd){bd=d;b=n}});return b};
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;ay+=dx*.008;ax=Math.max(-1.2,Math.min(1.2,ax+dy*.008));moved+=Math.abs(dx)+Math.abs(dy);drag={x:e.clientX,y:e.clientY};cv.style.cursor='grabbing'}
    else cv.style.cursor=hit(...at(e))?'pointer':'grab';
  });
  cv.addEventListener('pointerup',e=>{
    if(moved<6&&!clicked){const n=hit(...at(e));if(n){fn=n;n.f=2;clicked=true;click();const r=cv.getBoundingClientRect();warp(n.go,r.left+r.width/2,r.top+r.height/2,false)}}
    drag=null;hold=performance.now()+2500;
  });
})();

route();
