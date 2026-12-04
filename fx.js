(function(){
var R=matchMedia('(prefers-reduced-motion: reduce)').matches,D=document;D.documentElement.classList.add('js');
function go(){D.body.classList.add('go')}
requestAnimationFrame(function(){requestAnimationFrame(go)});addEventListener('load',go);
/* split text */
D.querySelectorAll('[data-split]').forEach(function(el){var t=el.getAttribute('data-split')||el.textContent,n=0,h='';
t.split(' ').forEach(function(w){var em=/^\{.*\}$/.test(w)||/^\{/.test(w);var open=/^\{/.test(w),close=/\}$/.test(w);var c=w.replace(/[{}]/g,'');h+='<span class="sw"><span style="--i:'+(n++)+'">'+(open?'<em>':'')+c+(close&&!open?'':'')+'</span></span> ';});
el.setAttribute('aria-label',t.replace(/[{}]/g,''));
/* handle multiword accents: re-open em per word */
var inA=false;h='';n=0;t.split(' ').forEach(function(w){if(w[0]=='{')inA=true;var c=w.replace(/[{}]/g,'');h+='<span class="sw" aria-hidden="true"><span style="--i:'+(n++)+'">'+(inA?'<em>'+c+'</em>':c)+'</span></span> ';if(w.slice(-1)=='}')inA=false});
el.innerHTML=h});
/* canvas effects */
function fxc(c){var ctx=c.getContext('2d'),mode=c.dataset.mode||'streaks',W=0,H=0,dp=Math.min(devicePixelRatio||1,2),t=0,on=true,it=[],col;
function rgba(a){var m=col.match(/\d+(\.\d+)?/g);return 'rgba('+m[0]+','+m[1]+','+m[2]+','+a+')'}
function rs(){var r=c.parentNode.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;c.width=W*dp;c.height=H*dp;ctx.setTransform(dp,0,0,dp,0,0);col=getComputedStyle(c).color;init()}
function init(){it=[];var i,n;
if(mode=='streaks'){n=Math.floor(W/13);for(i=0;i<n;i++)it.push({x:Math.random()*W,y:Math.random()*H,l:30+Math.random()*120,s:1.2+Math.random()*3.2,a:.15+Math.random()*.5})}
if(mode=='rain'){n=Math.floor(H/16);for(i=0;i<n;i++)it.push({x:Math.random()*W,y:Math.random()*H,l:40+Math.random()*200,s:6+Math.random()*12,a:.1+Math.random()*.45})}
if(mode=='sparks'){n=Math.min(70,Math.floor(W*H/14000));for(i=0;i<n;i++)it.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:-.15-Math.random()*.5,r:1+Math.random()*2})}}
function draw(){ctx.clearRect(0,0,W,H);var i,o,j;t++;
if(mode=='streaks'){for(i=0;i<it.length;i++){o=it[i];o.y+=o.s;if(o.y-o.l>H){o.y=-10;o.x=Math.random()*W}var g=ctx.createLinearGradient(0,o.y-o.l,0,o.y);g.addColorStop(0,rgba(0));g.addColorStop(1,rgba(o.a));ctx.strokeStyle=g;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(o.x,o.y-o.l);ctx.lineTo(o.x,o.y);ctx.stroke()}}
else if(mode=='rain'){for(i=0;i<it.length;i++){o=it[i];o.x-=o.s;if(o.x+o.l<0){o.x=W+10;o.y=Math.random()*H}var g2=ctx.createLinearGradient(o.x,0,o.x+o.l,0);g2.addColorStop(0,rgba(o.a));g2.addColorStop(1,rgba(0));ctx.strokeStyle=g2;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(o.x+o.l,o.y);ctx.stroke()}}
else if(mode=='sparks'){for(i=0;i<it.length;i++){o=it[i];o.x+=o.vx;o.y+=o.vy;if(o.y<-5){o.y=H+5;o.x=Math.random()*W}if(o.x<-5)o.x=W+5;if(o.x>W+5)o.x=-5;ctx.fillStyle=rgba(.55+.4*Math.sin(t/20+i));ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.3);ctx.fill();for(j=i+1;j<it.length;j++){var d=Math.hypot(o.x-it[j].x,o.y-it[j].y);if(d<95){ctx.strokeStyle=rgba((1-d/95)*.28);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(it[j].x,it[j].y);ctx.stroke()}}}}
else if(mode=='grid'){var hz=H*.58,k,x;ctx.strokeStyle=rgba(.35);ctx.lineWidth=1;for(k=-14;k<=14;k++){ctx.beginPath();ctx.moveTo(W/2+k*14,hz);ctx.lineTo(W/2+k*W*.22,H);ctx.stroke()}
var ph=(t*.012)%1;for(k=0;k<12;k++){var f=(k+ph)/12;var y=hz+(H-hz)*f*f;ctx.strokeStyle=rgba(.12+.4*f);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
var g3=ctx.createLinearGradient(0,hz-60,0,hz+10);g3.addColorStop(0,rgba(0));g3.addColorStop(1,rgba(.25));ctx.fillStyle=g3;ctx.fillRect(0,hz-60,W,70)}
else if(mode=='rings'){var cx=W/2,cy=H*(parseFloat(c.dataset.cy)||.6);for(i=0;i<5;i++){var f2=((t*.006)+i/5)%1;ctx.strokeStyle=rgba((1-f2)*.5);ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,f2*Math.max(W,H)*.7,0,6.3);ctx.stroke()}}
}
function loop(){if(on)draw();requestAnimationFrame(loop)}
rs();addEventListener('resize',rs);new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(c);
if(R){t=60;draw()}else loop()}
D.querySelectorAll('canvas.fxc').forEach(fxc);
/* scroll */
var drives=[].slice.call(D.querySelectorAll('[data-drive]')),pxs=[].slice.call(D.querySelectorAll('[data-px]')),q=false,de=D.documentElement;
function tick(){var vh=innerHeight,y=scrollY,tot=de.scrollHeight-vh;de.style.setProperty('--sp',tot>0?(y/tot).toFixed(4):0);
drives.forEach(function(el){var r=el.getBoundingClientRect(),m=r.height-vh,p=m>0?-r.top/m:0;p=Math.max(0,Math.min(1,p));el.style.setProperty('--p',R?.4:p.toFixed(4));var n=+el.dataset.drive||3;el.dataset.step=Math.min(n-1,Math.floor(p*n))});
pxs.forEach(function(el){var r=el.getBoundingClientRect();var s=parseFloat(el.dataset.px)||.1;el.style.transform='translate3d(0,'+(((r.top+r.height/2)-vh/2)*s).toFixed(1)+'px,0)'});q=false}
function rq(){if(!q){q=true;requestAnimationFrame(tick)}}addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);tick();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});D.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
/* counters */
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);var el=e.target,to=+el.dataset.count,s=el.dataset.suf||'',t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.4});D.querySelectorAll('[data-count]').forEach(function(e){io2.observe(e)});
/* tilt */
if(!R)D.querySelectorAll('.tilt').forEach(function(el){el.addEventListener('pointermove',function(e){if(e.pointerType=='touch')return;var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform='perspective(800px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg)'});el.addEventListener('pointerleave',function(){el.style.transform=''})});
/* cookies */
var cb=D.getElementById('ck');if(cb){if(!localStorage.getItem('ck'))cb.hidden=false;cb.querySelectorAll('button').forEach(function(b){b.onclick=function(){localStorage.setItem('ck',b.dataset.v);cb.hidden=true}})}
})();
