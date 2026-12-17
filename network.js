/* Creator network, laid out like the Brand Intelligence Network:
   every creator is a profile photo, linked back to Callie and/or Kyle.
   Filter by niche (top) and by followers (slider). Zoom in to see faces and names.
   DATA: replace CREATORS with Kyle's 50K+ list. Fields: name, h (handle), niche, f (followers as a number),
   by (['callie'] / ['kyle'] / both), av (profile photo path), p (3 feed image paths). */
(function(){
  var NICHES={lifestyle:{label:'Lifestyle',c:'#E79AAF'},travel:{label:'Travel',c:'#7FB3E0'},extreme:{label:'Extreme sports',c:'#EE1E46'},sport:{label:'Sport & fitness',c:'#E8B467'},comedy:{label:'Comedy',c:'#A992E2'},other:{label:'Creators & thinkers',c:'#8A8AAE'}};
  var keys=Object.keys(NICHES);

  var REAL=[
    {name:'Freddy Chase',h:'freddychase',niche:'extreme',by:['kyle']},
    {name:'Tristan Kuhn',h:'tristankuhn',niche:'extreme',by:['kyle']},
    {name:'Cora Schwan',h:'cora_schwan',niche:'adventure',by:['kyle','callie']},
    {name:'Yusef',h:'yusefireown',niche:'extreme',by:['kyle']},
    {name:'Salah',h:'salahviebrooks',niche:'adventure',by:['kyle']}
  ];
  /* DEMO filler (no real people) so the web can be judged now. Delete when the list lands. */
  var DEMO=[];
  for(var i=0;i<90;i++){DEMO.push({name:'Creator '+(i+1),h:'creator'+(i+1),niche:keys[i%keys.length],f:50000+Math.round(Math.pow(((i*53)%97)/97,2.2)*2500000),by:i%6===0?['callie','kyle']:(i%2?['callie']:['kyle']),demo:true})}
  var CREATORS=window.CREATORS||REAL.concat(DEMO);

  var host=document.getElementById('web');if(!host||typeof d3==='undefined')return;
  var W=host.clientWidth,H=host.clientHeight;
  var fmt=function(n){return n>=1e6?(n/1e6).toFixed(n>=1e7?0:1).replace('.0','')+'M':Math.round(n/1e3)+'K'};
  var rad=d3.scaleSqrt().domain([50000,5000000]).range([9,26]).clamp(true);

  /* a real web: Callie and Kyle, one point per niche, every creator linked to its niche and to whoever of us follows them */
  var hubs=[{id:'callie',name:'Callie',hub:true,img:'img/callie.jpg'},{id:'kyle',name:'Kyle',hub:true,img:'img/kyle.jpg'}];
  CREATORS.forEach(function(c){if(!c.ns)c.ns=[c.niche];var nm=String(c.name||c.h).split(/\s[|•·\-–—]\s|\s\||\|/)[0].replace(/[^\w\s'.&À-ɏ]/g,'').trim()||c.h;if(nm.length>22)nm=nm.slice(0,21).trim()+'…';c.short=nm});
  var used=keys.filter(function(k){return CREATORS.some(function(c){return c.ns.indexOf(k)>=0})});
  var nn=used.map(function(k){return {id:'n-'+k,name:NICHES[k].label,niche:k,nicheNode:true}});
  var nodes=hubs.concat(nn,CREATORS.map(function(c){return Object.assign({id:c.h},c)}));
  var byId={};nodes.forEach(function(n){byId[n.id]=n});
  var links=[];
  CREATORS.forEach(function(c){c.ns.forEach(function(k){links.push({source:byId['n-'+k],target:byId[c.h],t:'n'})});['callie','kyle'].forEach(function(w){links.push({source:byId[w],target:byId[c.h],t:'h'})})});
  nn.forEach(function(n){links.push({source:byId.callie,target:n,t:'c'});links.push({source:byId.kyle,target:n,t:'c'})});

  /* stats */
  var sum=CREATORS.reduce(function(a,c){return a+(c.f||0)},0);
  document.getElementById('sCre').textContent=CREATORS.length;
  var vs=CREATORS.filter(function(c){return c.v});document.getElementById('sCon').textContent=vs.length?fmt(vs.reduce(function(a,c){return a+c.v},0)/vs.length):'';
  document.getElementById('sReach').textContent=fmt(sum);

  var svg=d3.select(host).append('svg').attr('width','100%').attr('height','100%');
  var defs=svg.append('defs');
  var sil=defs.append('symbol').attr('id','sil').attr('viewBox','0 0 100 100');
  sil.append('circle').attr('cx',50).attr('cy',38).attr('r',18).attr('fill','rgba(255,255,255,.55)');
  sil.append('path').attr('d','M18 92c4-20 18-30 32-30s28 10 32 30').attr('fill','rgba(255,255,255,.55)');
  nodes.forEach(function(n,i){n.clip='cl'+i;n.r=n.hub?46:n.nicheNode?0:rad(n.f||50000);if(!n.nicheNode)defs.append('clipPath').attr('id',n.clip).append('circle').attr('r',n.r)});

  var g=svg.append('g');
  var link=g.append('g').selectAll('path').data(links).join('path').attr('class',function(d){return 'lk lk-'+d.t}).attr('fill','none');
  var node=g.append('g').selectAll('g').data(nodes).join('g').attr('class',function(d){return 'nd'+(d.hub?' hub':'')+(d.nicheNode?' nn':'')});
  node.each(function(d){
    var s=d3.select(this),r=d.r;
    if(d.nicheNode){var w=d.name.length*7.4+34;d.r=w/2;
      s.append('rect').attr('class','npill').attr('x',-w/2).attr('y',-15).attr('width',w).attr('height',30).attr('rx',15);
      s.append('circle').attr('cx',-w/2+15).attr('r',4).attr('fill',NICHES[d.niche].c);
      s.append('text').attr('class','nlb').attr('x',-w/2+25).attr('dy',4.5).text(d.name);return}
    if(d.hub){s.append('circle').attr('r',r+5).attr('class','hring');
      s.append('g').attr('clip-path','url(#'+d.clip+')').append('image').attr('href',d.img).attr('x',-r).attr('y',-r).attr('width',2*r).attr('height',2*r).attr('preserveAspectRatio','xMidYMid slice');
      s.append('text').attr('class','hl').attr('dy',r+24).text(d.name);return}
    s.append('circle').attr('class','ring').attr('r',r+2.5).attr('fill','none').attr('stroke',NICHES[d.niche].c).attr('stroke-width',1.6).attr('stroke-opacity',.9);
    var ph=s.append('g').attr('clip-path','url(#'+d.clip+')');
    ph.append('circle').attr('r',r).attr('fill','#1b1b27');
    if(d.av)ph.append('image').attr('href',d.av).attr('x',-r).attr('y',-r).attr('width',2*r).attr('height',2*r).attr('preserveAspectRatio','xMidYMid slice');
    else ph.append('use').attr('href','#sil').attr('x',-r).attr('y',-r).attr('width',2*r).attr('height',2*r);
    s.append('text').attr('class','lb').attr('dy',r+13).text(d.short||d.name);
    s.append('text').attr('class','fl').attr('dy',r+24).text(d.f?fmt(d.f):'');
  });

  /* force layout with room for every face: niches spread around Callie and Kyle, creators orbit their niche */
  var cx=W/2,cy=H/2,RR=Math.max(520,used.length*95);
  nn.forEach(function(n,i){var t=-Math.PI/2+i/nn.length*Math.PI*2;n.ax=cx+Math.cos(t)*RR;n.ay=cy+Math.sin(t)*RR*.7;n.x=n.ax;n.y=n.ay});
  byId.callie.fx=cx-70;byId.callie.fy=cy;byId.kyle.fx=cx+70;byId.kyle.fy=cy;
  CREATORS.forEach(function(c){var n=byId[c.h],a=byId['n-'+c.niche],t=Math.random()*Math.PI*2;n.x=a.x+Math.cos(t)*120;n.y=a.y+Math.sin(t)*120});
  var sim=d3.forceSimulation(nodes)
    .force('link',d3.forceLink(links).distance(function(l){return l.t==='n'?220+l.target.r*6:l.t==='c'?RR:RR*1.2}).strength(function(l){return l.t==='n'?.12:l.t==='c'?.3:.012}))
    .force('charge',d3.forceManyBody().strength(function(d){return d.hub?-2200:d.nicheNode?-800:-320}).distanceMax(1400))
    .force('collide',d3.forceCollide(function(d){return d.hub?d.r+80:d.nicheNode?d.r+24:Math.max(d.r+30,(d.short||'').length*3.3+8)}).iterations(3))
    .force('x',d3.forceX(function(d){return d.nicheNode?d.ax:cx}).strength(function(d){return d.nicheNode?.5:.012}))
    .force('y',d3.forceY(function(d){return d.nicheNode?d.ay:cy}).strength(function(d){return d.nicheNode?.5:.012}))
    .stop();
  for(var t=0;t<700;t++)sim.tick();
  /* stretch sideways so the web fills the wide frame instead of a centred ball */
  (function(){var xs=nodes.map(function(n){return n.x}),ys=nodes.map(function(n){return n.y}),bw=d3.max(xs)-d3.min(xs),bh=d3.max(ys)-d3.min(ys),r=(W/H)/(bw/bh),f=Math.min(2.2,Math.max(1,r)),fy=Math.min(3,Math.max(1,1/r));if(f>1.02)nodes.forEach(function(n){n.x=cx+(n.x-cx)*f;if(n.fx!=null)n.fx=n.x;if(n.ax!=null)n.ax=n.x});if(fy>1.02)nodes.forEach(function(n){n.y=cy+(n.y-cy)*fy;if(n.fy!=null)n.fy=n.y;if(n.ay!=null)n.ay=n.y})})();
  nodes.forEach(function(n){if(!n.hub){n.fx=null;n.fy=null}});
  function render(){link.attr('d',function(d){var sx=d.source.x,sy=d.source.y,tx=d.target.x,ty=d.target.y,mx=(sx+tx)/2,my=(sy+ty)/2,dx=tx-sx,dy=ty-sy,b=d.t==='n'?0:((d.target.index%7)-3)*.05;return 'M'+sx+','+sy+'Q'+(mx-dy*b)+','+(my+dx*b)+' '+tx+','+ty});node.attr('transform',function(d){return 'translate('+d.x+','+d.y+')'})}
  sim.on('tick',render);render();

  /* zoom: pinch / ctrl+wheel / buttons / drag; normal scrolling still moves the deck */
  var zoom=d3.zoom().scaleExtent([.25,5]).filter(function(e){return e.type==='wheel'?e.ctrlKey:!e.button}).on('zoom',function(e){g.attr('transform',e.transform);host.classList.toggle('close',e.transform.k>1.25)});
  svg.call(zoom).on('dblclick.zoom',null);
  function fitTo(list,ms){W=host.clientWidth;H=host.clientHeight;var xs=list.map(function(n){return n.x}),ys=list.map(function(n){return n.y});var x0=d3.min(xs)-60,x1=d3.max(xs)+60,y0=d3.min(ys)-60,y1=d3.max(ys)+60;var k=Math.min(2.2,.9*Math.min(W/(x1-x0),H/(y1-y0)));svg.transition().duration(ms||900).call(zoom.transform,d3.zoomIdentity.translate(W/2-k*(x0+x1)/2,H/2-k*(y0+y1)/2).scale(k))}
  function visible(){return nodes.filter(function(n){return n.hub||!n.off})}
  svg.call(zoom.transform,d3.zoomIdentity.translate(W/2,H/2).scale(.3).translate(-W/2,-H/2));
  document.getElementById('zin').onclick=function(){svg.transition().duration(400).call(zoom.scaleBy,1.6)};
  document.getElementById('zout').onclick=function(){svg.transition().duration(400).call(zoom.scaleBy,1/1.6)};
  document.getElementById('zfit').onclick=function(){fitTo(visible())};

  /* filters: niche (top) + minimum followers (slider) */
  var niche='all',minF=20000;
  var bar=document.getElementById('nfilters');
  bar.innerHTML='<button data-n="all" class="on">All</button>'+keys.map(function(k){return '<button data-n="'+k+'"><i style="background:'+NICHES[k].c+'"></i>'+NICHES[k].label+'</button>'}).join('');
  var sl=document.getElementById('fslider'),slv=document.getElementById('fval'),cnt=document.getElementById('ncount');
  var steps=[20000,50000,100000,250000,500000,1000000,2000000];
  function apply(){
    nodes.forEach(function(n){if(n.hub)return;n.off=n.nicheNode?(niche!=='all'&&n.niche!==niche):((niche!=='all'&&(n.ns||[n.niche]).indexOf(niche)<0)||(n.f||0)<minF)});
    node.classed('dim',function(d){return !d.hub&&d.off});
    link.classed('dim',function(d){return d.target.off});
    cnt.textContent=nodes.filter(function(n){return !n.hub&&!n.nicheNode&&!n.off}).length;
    fitTo(visible(),700)}
  bar.onclick=function(e){var b=e.target.closest('button');if(!b)return;niche=b.dataset.n;[].forEach.call(bar.children,function(x){x.classList.toggle('on',x===b)});apply()};
  sl.oninput=function(){minF=steps[+sl.value];slv.textContent=fmt(minF)+'+'};
  sl.onchange=apply;
  cnt.textContent=CREATORS.length;

  /* detail card */
  var card=document.getElementById('ncard');
  function bg(u){return u?'style="background-image:url('+u+')"':''}
  node.on('click',function(e,d){if(d.hub||d.nicheNode)return;
    card.innerHTML='<button class="x" aria-label="Close">×</button><div class="ctop"><div class="cav" '+bg(d.av)+'></div><div><b>'+d.name+'</b><a href="https://www.instagram.com/'+d.h+'/" target="_blank" rel="noopener">@'+d.h+'</a></div></div>'+
      '<div class="cmeta">'+(d.ns||[d.niche]).map(function(k){return '<span><i style="background:'+NICHES[k].c+'"></i>'+NICHES[k].label+'</span>'}).join('')+(d.f?'<span>'+fmt(d.f)+' followers</span>':'')+(d.v?'<span>'+fmt(d.v)+' avg views</span>':'')+'</div>'+
      (d.p&&d.p.length?'<div class="cfeed"><i '+bg(d.p[0])+'></i><i '+bg(d.p[1])+'></i><i '+bg(d.p[2])+'></i></div>':'')+
      (d.p&&d.p.length?'':'')+'<a class="cgo" href="https://www.instagram.com/'+d.h+'/" target="_blank" rel="noopener">View on Instagram →</a><div class="cby">'+(d.friend?'Friend of the team':'In our network')+'</div>'+(d.demo?'<div class="todo">Demo node</div>':'');
    card.classList.add('on');card.querySelector('.x').onclick=function(){card.classList.remove('on');node.classed('sel',false)};
    node.classed('sel',function(n){return n===d});
    var t=d3.zoomTransform(svg.node());if(t.k<1.6)svg.transition().duration(700).call(zoom.transform,d3.zoomIdentity.translate(W/2-1.8*d.x,H/2-1.8*d.y).scale(1.8))});
  node.on('mouseenter',function(e,d){link.classed('hot',function(l){return l.target===d||l.source===d})}).on('mouseleave',function(){link.classed('hot',false)});


  /* loose search: ignores spaces, case, accents, symbols; matches parts of names and handles; tolerates typos */
  (function(){var q=document.getElementById('nq'),box=document.getElementById('nres');if(!q)return;
    var norm=function(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')};
    function lev(a,b){if(a===b)return 0;var m=a.length,n=b.length,p=[],c,i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){c=[i];for(j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
    function best(qq,t){if(!t)return 99;if(t.indexOf(qq)===0)return 0;if(t.indexOf(qq)>0)return .5;var L=qq.length,b=99;if(L<3)return 99;for(var k=Math.max(0,L-2);k<=L+2;k++)for(var s=0;s+k<=t.length||s===0;s++){b=Math.min(b,lev(qq,t.substr(s,k)));if(s+k>=t.length)break}var lim=L<4?0:L<=5?1:L<=8?2:3;return b<=lim?1+b:99}
    var list=nodes.filter(function(n){return !n.hub&&!n.nicheNode}).map(function(n){var words=String(n.name||'').split(/[\s|•·\-–—_.]+/).map(norm).filter(Boolean);return {n:n,keys:[norm(n.name),norm(n.short),norm(n.h)].concat(words)}});
    var hits=[],ki=-1;
    function find(v){var qq=norm(v);if(!qq)return [];return list.map(function(e){var s=99;e.keys.forEach(function(t){s=Math.min(s,best(qq,t))});return {e:e,s:s}}).filter(function(x){return x.s<99}).filter(function(x,i,all){return x.s<1||all.filter(function(y){return y.s<1}).length<4}).sort(function(a,b){return a.s-b.s||(b.e.n.f||0)-(a.e.n.f||0)}).slice(0,10).map(function(x){return x.e.n})}
    function draw(){var v=q.value;hits=find(v);ki=hits.length?0:-1;if(!norm(v)){box.classList.remove('on');return}
      box.innerHTML=hits.length?hits.map(function(n,i){return '<button data-i="'+i+'"'+(i===ki?' class="k"':'')+'><i'+(n.av?' style="background-image:url('+n.av+')"':'')+'></i><span><b>'+(n.short||n.name)+'</b><em>@'+n.h+(n.f?' · '+fmt(n.f):'')+'</em></span></button>'}).join(''):'<div class="none">No one close to that yet</div>';box.classList.add('on')}
    function pick(n){box.classList.remove('on');q.blur();if(n.off){niche='all';minF=20000;sl.value=0;slv.textContent='20K+';[].forEach.call(bar.children,function(x){x.classList.toggle('on',x.dataset.n==='all')});nodes.forEach(function(m){m.off=false});node.classed('dim',false);link.classed('dim',false);cnt.textContent=CREATORS.length}
      node.filter(function(d){return d===n}).dispatch('click')}
    q.addEventListener('input',draw);q.addEventListener('focus',draw);
    q.addEventListener('keydown',function(e){if(!hits.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ki=(ki+(e.key==='ArrowDown'?1:hits.length-1))%hits.length;[].forEach.call(box.children,function(b,i){b.classList.toggle('k',i===ki)})}else if(e.key==='Enter'){e.preventDefault();pick(hits[Math.max(0,ki)])}else if(e.key==='Escape'){box.classList.remove('on')}});
    box.addEventListener('mousedown',function(e){var b=e.target.closest('button');if(b){e.preventDefault();pick(hits[+b.dataset.i])}});
    q.addEventListener('blur',function(){setTimeout(function(){box.classList.remove('on')},150)});
  })();
  /* drag */
  node.call(d3.drag().on('start',function(e,d){if(!e.active)sim.alphaTarget(.15).restart();d.fx=d.x;d.fy=d.y}).on('drag',function(e,d){d.fx=e.x;d.fy=e.y}).on('end',function(e,d){if(!e.active)sim.alphaTarget(0);d.fx=null;d.fy=null}));

  /* first view: the web grows out of Callie and Kyle, then settles to fit */
  node.filter(function(d){return !d.hub}).attr('opacity',0);link.attr('opacity',0);
  var started=false;
  new IntersectionObserver(function(es){if(!es[0].isIntersecting||started||es[0].intersectionRect.height<Math.min(innerHeight*.3,es[0].boundingClientRect.height*.3))return;started=true;
    node.filter(function(d){return !d.hub}).each(function(d){var h={x:cx,y:cy};d3.select(this).attr('transform','translate('+h.x+','+h.y+') scale(.2)')})
      .transition().delay(function(d,i){return 300+i*4}).duration(900).ease(d3.easeCubicOut).attr('opacity',1).attr('transform',function(d){return 'translate('+d.x+','+d.y+')'});
    link.transition().delay(function(d,i){return 300+i*4}).duration(900).attr('opacity',1);
    fitTo(visible(),1800)},{threshold:[0,.05,.1,.15,.2,.25,.3,.4,.5]}).observe(host);
})();
