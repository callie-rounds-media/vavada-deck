// Hero background options. index.html?bg=A..H swaps what plays behind "A proposal to go bigger".
(function(){
var m=location.search.match(/[?&]bg=([A-HX])/);var opt=m?m[1]:'A';if(opt==='X'){var b0=document.querySelector('#hero .bg');if(b0)b0.innerHTML='<video src="video/hero.mp4" poster="video/hero.jpg" autoplay muted loop playsinline></video>';return} // A = her pick (feed wall); X = old video
var bg=document.querySelector('#hero .bg');if(!bg)return;bg.innerHTML='';
var C=(window.CREATORS||[]).slice(),H=C.map(c=>c.h),phone=innerWidth<700;
var css=document.createElement('style');css.textContent=`
#hero .bg{overflow:hidden;background:#2d2a26}
.hb-wall{position:absolute;inset:-12% -6%;display:grid;grid-template-columns:repeat(${phone?4:7},1fr);gap:10px;transform:rotate(-6deg)}
.hb-col{display:flex;flex-direction:column;gap:10px;animation:hbUp 60s linear infinite}.hb-col:nth-child(even){animation-name:hbDown}
.hb-r .hb-col i{aspect-ratio:16/9!important}
.hb-col i{aspect-ratio:4/5;border-radius:10px;background:#444 center/cover;flex:none}
@keyframes hbUp{to{transform:translateY(-50%)}}@keyframes hbDown{from{transform:translateY(-50%)}to{transform:none}}
.hb-orbit{position:absolute;right:${phone?'-25vw':'-6vw'};top:${phone?'34%':'50%'};width:${phone?'120vw':'min(110vh,1000px)'};aspect-ratio:1;transform:translateY(-50%)}
.hb-ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(198,186,193,.2);animation:hbSpin var(--d) linear infinite}.hb-ring.r2{inset:15%}.hb-ring.r3{inset:30%}
.hb-ring b{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;background:#555 center/cover;box-shadow:0 0 0 2px #2d2a26,0 0 0 3px rgba(198,186,193,.6);animation:hbSpin var(--d) linear infinite reverse}
.hb-team{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex}
.hb-team i{width:${phone?64:110}px;height:${phone?64:110}px;border-radius:50%;background:center/cover;border:4px solid #f4f1ec;margin:0 -12px}
@keyframes hbSpin{to{transform:rotate(360deg)}}
.hb-mos{position:absolute;inset:0;display:grid;grid-template-columns:repeat(${phone?6:11},1fr);grid-template-rows:repeat(7,1fr)}
.hb-mos i{background:center/cover;opacity:0;filter:grayscale(1);transition:opacity 1.2s,filter 1.2s}.hb-mos i.on{opacity:.9;filter:none}
.hb-mont{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#141210}
.hb-mont div{position:relative;overflow:hidden}
.hb-mont i{position:absolute;inset:0;background:center/cover;opacity:0;transform:scale(1.06);transition:opacity .25s,transform 1.6s ease-out}.hb-mont i.on{opacity:1;transform:scale(1)}
.hb-who{position:absolute;right:clamp(20px,4vw,64px);bottom:14vh;z-index:4;text-align:right;color:#fff}
.hb-who b{display:block;font:600 clamp(40px,5vw,84px)/1 "Barlow Condensed",Inter,sans-serif}
.hb-who span{display:block;margin-top:6px;letter-spacing:.18em;text-transform:uppercase;font-size:11px;color:#c6bac1}
.hb-who em{font-style:normal;display:block;margin-top:12px;font-size:13px}
${phone?'.hb-who{left:20px;right:auto;text-align:left;top:70px;bottom:auto}':''}
.hb-still{position:absolute;inset:0;background:center/cover;animation:hbPush 22s ease-in-out infinite alternate}
@keyframes hbPush{from{transform:scale(1)}to{transform:scale(1.12) translateX(-2%)}}`;
document.head.appendChild(css);
var rnd=a=>a.slice().sort(()=>Math.random()-.5);
if(opt==='A'){ // Callie 17 Dec: her 26 approved special-project renders, not creator photos
var R='01-island-canopy 02-flag-tow 03-inflatable-animals 04-magic-carpet 05-bmx-balloon 06-paraglider-zipline 07-sidecar-skyvan 09-halfpipe-balloon 10-tug-of-war 11-monkey-bars 12-car-under-balloon 13-car-and-sidecar 15-motorcycle-skyhook 16-skateboard-skyvan 17-boogie-board 19-trampoline-balloon 20-highline-balloons 21-couch-skyvan 22-shopping-trolley-race 26-heli-bungee-volcano 27-heli-bungee-cutaway 29-slip-slide-ramp 30-slip-slide-pool-floats 31-slip-slide-landing 32-slip-slide-friends 33-slip-slide-pov'.split(' ').map(n=>'img/hero-renders/'+n+'.jpg');
var w=null,lastNc=0;function cols(){var W=innerWidth||document.documentElement.clientWidth||screen.width;return Math.max(3,Math.min(7,Math.round(W/250)))}
 function build(){var nc=cols();if(nc===lastNc)return;lastNc=nc;if(w)w.remove();var per=Math.ceil(R.length*2/nc)+2,posts=[];for(var q=0;q<4;q++)posts=posts.concat(rnd(R));
 w=document.createElement('div');w.className='hb-wall hb-r';w.style.gridTemplateColumns='repeat('+nc+',1fr)';bg.appendChild(w);
 for(var c=0;c<nc;c++){var it=posts.slice(c*per,c*per+per);it=it.concat(it);w.insertAdjacentHTML('beforeend','<div class="hb-col" style="animation-duration:'+(60+c*6)+'s">'+it.map(u=>'<i style="background-image:url('+u+')"></i>').join('')+'</div>')}}
 build();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,250)});}
if(opt==='B'){var o=document.createElement('div');o.className='hb-orbit';o.innerHTML='<div class="hb-team"><i style="background-image:url(img/callie.jpg)"></i><i style="background-image:url(img/kyle.jpg)"></i></div>';bg.appendChild(o);
 var hs=rnd(H),n0=0;[[16,64,80],[14,54,60],[12,46,45]].forEach(function(r,ri){var ring=document.createElement('div');ring.className='hb-ring r'+(ri+1);ring.style.setProperty('--d',r[2]+'s');
 for(var k=0;k<r[0];k++){var h=hs[n0++%hs.length],a=k/r[0]*Math.PI*2,b=document.createElement('b');b.style.setProperty('--s',(phone?r[1]*.6:r[1]-ri*6)+'px');b.style.setProperty('--d',r[2]+'s');b.style.backgroundImage='url(creators-img/'+h+'.jpg)';b.style.left=(50+Math.cos(a)*50)+'%';b.style.top=(50+Math.sin(a)*50)+'%';ring.appendChild(b)}o.prepend(ring)})}
if(opt==='C'){var mo=document.createElement('div');mo.className='hb-mos';bg.appendChild(mo);var cols=phone?6:11,g=[];
 for(var i=0;i<cols*7;i++){var r=Math.floor(i/cols),cc=i%cols,p,t=0;do{p=H[Math.floor(Math.random()*H.length)];t++}while(t<60&&((cc>0&&g[i-1]===p)||(r>0&&g[i-cols]===p)||(cc>0&&r>0&&g[i-cols-1]===p)||(r>0&&cc<cols-1&&g[i-cols+1]===p)));g.push(p);mo.insertAdjacentHTML('beforeend','<i style="background-image:url(creators-img/'+p+'.jpg)"></i>')}
 rnd([...mo.children]).forEach((t,i)=>setTimeout(()=>t.classList.add('on'),600+i*40))}
if(opt==='D'){var mt=document.createElement('div');mt.className='hb-mont';bg.appendChild(mt);var who=document.createElement('div');who.className='hb-who';who.innerHTML='<b>0</b><span>Combined followers</span><em></em>';document.getElementById('hero').appendChild(who);
 var cs=rnd(C),sl=[0,1,2].map(()=>{var d=document.createElement('div');mt.appendChild(d);return{d:d,cur:null}}),k=0,tot=0,fmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':Math.round(n/1e3)+'K';
 (function step(){var c=cs[k%cs.length],s=sl[[0,2,1][k%3]],e=document.createElement('i');e.style.backgroundImage='url('+c.p[Math.floor(Math.random()*3)]+')';s.d.appendChild(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));var old=s.cur;s.cur=e;if(old)setTimeout(()=>old.remove(),400);
 if(k<cs.length){tot+=c.f;who.querySelector('b').textContent=fmt(tot)}who.querySelector('em').textContent='@'+c.h;k++;setTimeout(step,k<cs.length?380:1100)})()}
if('EFGH'.indexOf(opt)>=0){bg.innerHTML='<div class="hb-still" style="background-image:url(img/hero/h'+('EFGH'.indexOf(opt)+1)+'.png)"></div>'}
})();
