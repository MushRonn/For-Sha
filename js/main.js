(()=>{const S=window.SITE,$=(s,r=document)=>r.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ph=l=>"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='#F7D9E0'/><path d='M0 0L800 600M800 0L0 600' stroke='#DFA7B5' stroke-width='2'/><text x='400' y='290' text-anchor='middle' font-family='Georgia' font-size='30' fill='#514047'>PLACEHOLDER</text><text x='400' y='335' text-anchor='middle' font-family='Georgia' font-size='20' fill='#514047'>${esc(l)}</text></svg>`);
const img=(src,alt)=>{const i=new Image();i.alt=alt||"";i.loading="lazy";i.onerror=()=>{i.onerror=null;i.src=ph("replace: "+src.split("/").pop())};i.src=src;return i};
const bg=(node,c)=>{const v=c.video&&$("video",node);if(v){v.src=c.video;v.hidden=false;v.play().catch(()=>{})}
 if(c.image){const t=new Image();t.onload=()=>node.style.backgroundImage=`url("${c.image}")`;t.src=c.image}};
// hero
$(".for").textContent="for "+S.herName;$(".sub").textContent=S.heroSubtitle;bg($("#hero"),S.hero);
// letter
$(".hand").textContent=S.letter.heading;$(".letter-body").innerHTML=S.letter.paragraphs.map(p=>`<p>${esc(p)}</p>`).join("");
const mini=$(".mini"),photo=img(S.letter.photo,"Letter photograph"),currentPhoto=$("img",mini);
if(currentPhoto)currentPhoto.replaceWith(photo);else mini.append(photo);
// timeline
let openLightbox=()=>{};
const timelineItem=t=>{const video=t.video||(t.photo&&/\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(t.photo)?t.photo:"");return{type:video?"video":"image",src:video||t.photo,poster:t.poster,caption:t.title}};
const timelineItems=S.timeline.map(timelineItem);
const timelineMedia=item=>{if(item.type==="image")return img(item.src,item.caption);const v=document.createElement("video");v.src=item.src;v.autoplay=true;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload="metadata";if(item.poster)v.poster=item.poster;v.play().catch(()=>{});return v};
S.timeline.forEach((t,i)=>{const it=el("article","tl-item reveal"),f=el("figure","polaroid");f.append(timelineMedia(timelineItems[i]));f.setAttribute("role","button");f.setAttribute("tabindex","0");f.setAttribute("aria-label",`Enlarge ${t.title}`);f.onclick=()=>openLightbox(timelineItems,i);f.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLightbox(timelineItems,i)}};
 it.append(f,el("span","date",esc(t.date)),el("h3","",esc(t.title)),el("p","",esc(t.text)));$("#tl").append(it)});
// gallery + lightbox
const lb=$("#lb"),lbi=$("img",lb),cap=$("figcaption",lb),lbv=document.createElement("video");lbv.hidden=true;cap.before(lbv);let cur=0,items=[];
const toggleVideo=()=>{if(lbv.paused)lbv.play().catch(()=>{});else lbv.pause()};let tapTimer;
lbv.setAttribute("role","button");lbv.setAttribute("tabindex","0");lbv.setAttribute("aria-label","Video. Tap to pause or play; double-tap left or right to seek 2 seconds.");lbv.setAttribute("aria-pressed","false");
lbv.addEventListener("play",()=>lbv.setAttribute("aria-pressed","true"));lbv.addEventListener("pause",()=>lbv.setAttribute("aria-pressed","false"));
lbv.addEventListener("click",e=>{if(e.detail===0)return;if(tapTimer){clearTimeout(tapTimer);tapTimer=undefined;const r=lbv.getBoundingClientRect(),dir=e.clientX-r.left<r.width/2?-1:1,next=Math.max(0,lbv.currentTime+dir*2);lbv.currentTime=Number.isFinite(lbv.duration)&&lbv.duration>0?Math.min(lbv.duration,next):next;return}tapTimer=setTimeout(()=>{tapTimer=undefined;toggleVideo()},280)});
lbv.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleVideo()}});
const show=i=>{if(!items.length)return;cur=(i+items.length)%items.length;const item=items[cur];cap.textContent=item.caption||"";lbv.pause();lbv.muted=true;lbv.defaultMuted=true;lbv.removeAttribute("src");lbv.load();lbv.hidden=item.type!=="video";lbi.hidden=item.type==="video";if(item.type==="video"){lbv.src=item.src;lbv.muted=false;lbv.defaultMuted=false;lbv.loop=true;lbv.playsInline=true;if(item.poster)lbv.poster=item.poster;else lbv.removeAttribute("poster");lbv.play().catch(()=>{})}else{lbv.removeAttribute("poster");lbi.onerror=()=>{lbi.onerror=null;lbi.src=ph("replace: "+item.src.split("/").pop())};lbi.src=item.src}};
openLightbox=(collection,index)=>{items=collection;show(index);lb.hidden=false;document.body.style.overflow="hidden"};
const galleryItems=S.gallery.map(g=>({type:/\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(g.src)?"video":"image",src:g.src,caption:g.caption||""}));
S.gallery.forEach((g,i)=>{const item=galleryItems[i],b=el("button","reveal");b.type="button";b.setAttribute("aria-label",`Open ${item.type==="video"?"video":"photo"} ${i+1}`);if(item.type==="video"){const v=document.createElement("video");v.src=item.src;v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.preload="metadata";v.setAttribute("aria-hidden","true");v.addEventListener("loadedmetadata",()=>{if(v.videoWidth&&v.videoHeight)v.style.aspectRatio=`${v.videoWidth} / ${v.videoHeight}`},{once:true});v.play().catch(()=>{});b.append(v)}else b.append(img(g.src,g.caption));b.onclick=()=>openLightbox(galleryItems,i);$("#grid").append(b)});
const close=()=>{lbv.pause();lbv.muted=true;lbv.defaultMuted=true;lb.hidden=true;document.body.style.overflow=""};
$(".lb-x").onclick=close;$(".lb-p").onclick=()=>show(cur-1);$(".lb-n").onclick=()=>show(cur+1);lb.onclick=e=>{if(e.target===lb)close()};
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
// quote, cinematic, final
$("blockquote").textContent=S.quote.text;$(".by").textContent=S.quote.by;
$(".cine h2").textContent=S.cinematic.title;$(".cine p").textContent=S.cinematic.text;
const cn=$("#cine");cn.prepend(el("video"));bg(cn,S.cinematic);
const fn=$("#final");fn.prepend(el("video"));bg(fn,S.final);
$(".final h2").textContent=S.final.text;$(".sign").textContent="Yours truly, "+S.yourName;$(".christmas").textContent="Merry Christmas";$(".foot").setAttribute("aria-hidden","true");
// A lightweight browser adaptation of the supplied Christmas tree concept.
const treeDialog=$("#tree-dialog"),treeCanvas=$("#tree-canvas");
if(treeDialog&&treeCanvas){
  const treeCtx=treeCanvas.getContext("2d"),treeOpen=$("#tree-open"),treeClose=$("#tree-close"),treePause=$("#tree-pause"),reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
  let seed=251225;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const glyphs=["·","+","*","x","✦","/","\\","|"],particles=Array.from({length:620},()=>({y:random(),x:random(),delay:random()*.65,size:random(),spin:random()*Math.PI*2,glyph:glyphs[Math.floor(random()*glyphs.length)]}));
  const snow=Array.from({length:58},()=>({x:random(),y:random(),r:1+random()*2.1,speed:12+random()*25,drift:random()*Math.PI*2}));
  let width=0,height=0,raf=0,started=0,elapsed=0,running=false;
  const resizeTree=()=>{const rect=treeCanvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);if(!rect.width||!rect.height)return;width=rect.width;height=rect.height;treeCanvas.width=Math.round(width*dpr);treeCanvas.height=Math.round(height*dpr);treeCtx.setTransform(dpr,0,0,dpr,0,0);if(!running)drawTree(elapsed)};
  const drawTree=time=>{if(!width||!height)return;const c=treeCtx,w=width,h=height,cx=w/2,top=h*.13,treeH=h*.61;c.clearRect(0,0,w,h);const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,"#101e2b");sky.addColorStop(.58,"#142c35");sky.addColorStop(1,"#182630");c.fillStyle=sky;c.fillRect(0,0,w,h);
    const glow=c.createRadialGradient(cx,h*.48,2,cx,h*.48,w*.55);glow.addColorStop(0,"rgba(205,164,97,.18)");glow.addColorStop(1,"rgba(205,164,97,0)");c.fillStyle=glow;c.fillRect(0,0,w,h);
    for(const flake of snow){const fy=(flake.y*h+time*flake.speed)%(h+10)-5,fx=flake.x*w+Math.sin(time*.35+flake.drift)*12;c.globalAlpha=.25+(flake.r/4);c.fillStyle="#e8f1f2";c.beginPath();c.arc(fx,fy,flake.r,0,Math.PI*2);c.fill()}c.globalAlpha=1;
    const canopy=c.createLinearGradient(cx-w*.38,top,cx+w*.38,top+treeH);canopy.addColorStop(0,"#275b43");canopy.addColorStop(.55,"#174936");canopy.addColorStop(1,"#102f2c");c.fillStyle=canopy;c.beginPath();c.moveTo(cx,top);c.lineTo(cx+w*.39,top+treeH);c.lineTo(cx-w*.39,top+treeH);c.closePath();c.fill();
    for(let tier=1;tier<6;tier++){const y=top+treeH*tier/6,half=w*.39*tier/6,nextHalf=w*.39*Math.min(1,tier/6+.13);c.fillStyle=tier%2?"rgba(68,128,83,.34)":"rgba(31,91,62,.4)";c.beginPath();c.moveTo(cx-half,y);c.lineTo(cx,y-treeH*.035);c.lineTo(cx+half,y);c.lineTo(cx+nextHalf,y+treeH*.105);c.lineTo(cx-nextHalf,y+treeH*.105);c.closePath();c.fill()}
    c.textAlign="center";c.textBaseline="middle";for(const p of particles){const q=Math.max(0,Math.min(1,(time-p.delay)/2.2)),ease=q*q*(3-2*q),half=w*(.025+p.y*.39),tx=cx+(p.x-.5)*2*half,ty=top+p.y*treeH,sx=cx+(p.x-.5)*w*1.35,sy=h*.92+p.y*h*.12,angle=Math.sin(time*.28+p.spin)*.025,px=cx+(sx+(tx-cx)*ease-cx)*Math.cos(angle)+(ty-top)*Math.sin(angle),py=sy+(ty-sy)*ease;c.globalAlpha=.92*ease;c.fillStyle=p.y>.78?"#d7b879":p.size>.86?"#d8e4ae":p.size>.45?"#93c68d":"#559b70";c.font=`${8+p.size*6}px Georgia,serif`;c.fillText(p.glyph,px,py)}c.globalAlpha=1;
    // A small golden star, glass ornaments, and gifts finish the tree.
    const reveal=Math.min(1,Math.max(0,(time-1.5)/.9));if(reveal){c.save();c.translate(cx,top-2);c.rotate(Math.sin(time*.6)*.06);c.globalAlpha=reveal;c.fillStyle="#f7d78c";c.shadowColor="#f2c96f";c.shadowBlur=18;const outer=12,inner=5;c.beginPath();c.moveTo(0,-outer);for(let i=1;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?inner:outer;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.restore()}
    for(const o of [[-.48,.28],[.38,.38],[-.23,.52],[.57,.62],[-.62,.68],[.12,.76]]){const ox=cx+o[0]*w*.38,oy=top+o[1]*treeH,shine=c.createRadialGradient(ox-3,oy-4,1,ox,oy,7);shine.addColorStop(0,"#fff3c5");shine.addColorStop(.35,"#e8bb70");shine.addColorStop(1,"#a44e58");c.fillStyle=shine;c.beginPath();c.arc(ox,oy,5,0,Math.PI*2);c.fill()}
    c.fillStyle="#704b3a";c.fillRect(cx-5,top+treeH-2,10,h*.08);for(const gift of [[-.23,"#a94b59"],[.18,"#d6b77b"],[.42,"#496e61"]]){const gx=cx+gift[0]*w*.43,gy=top+treeH+h*.09;c.fillStyle=gift[1];c.fillRect(gx-18,gy-13,36,26);c.fillStyle="#f0dcae";c.fillRect(gx-2,gy-13,4,26);c.fillRect(gx-18,gy-2,36,4)}
  };
  const frame=now=>{if(!running||!treeDialog.open)return;elapsed=(now-started)/1000;drawTree(elapsed);raf=requestAnimationFrame(frame)};
  const stopTree=()=>{running=false;if(raf)cancelAnimationFrame(raf);raf=0;elapsed=0};
  treeOpen.addEventListener("click",()=>{treeDialog.showModal();resizeTree();elapsed=reducedMotion.matches?5:0;started=performance.now()-elapsed*1000;treePause.disabled=reducedMotion.matches;treePause.textContent="Pause animation";treePause.setAttribute("aria-pressed","false");if(reducedMotion.matches)drawTree(elapsed);else{running=true;raf=requestAnimationFrame(frame)}});
  treeClose.addEventListener("click",()=>treeDialog.close());treeDialog.addEventListener("close",stopTree);treeDialog.addEventListener("cancel",stopTree);
  treePause.addEventListener("click",()=>{if(reducedMotion.matches)return;if(running){running=false;cancelAnimationFrame(raf);elapsed=(performance.now()-started)/1000;treePause.textContent="Resume animation";treePause.setAttribute("aria-pressed","true")}else{started=performance.now()-elapsed*1000;running=true;treePause.textContent="Pause animation";treePause.setAttribute("aria-pressed","false");raf=requestAnimationFrame(frame)}});
  addEventListener("resize",resizeTree);
}
// stats (auto from start date, local time)
const [y,m,d]=S.startDate.split("-").map(Number),start=new Date(y,m-1,d),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const days=Math.max(0,Math.round((today-start)/864e5));let yrs=today.getFullYear()-y;if(today<new Date(today.getFullYear(),m-1,d))yrs--;yrs=Math.max(0,yrs);
S.stats.forEach(s=>{const v=s.value==="days"?days.toLocaleString("en-US"):s.value==="years"?yrs:s.value;$("#stats").append(el("div","stat reveal",`<b>${esc(v)}</b><span>${esc(s.label)}</span>`))});
$("#stats-note").textContent=S.statsNote||"";
// floating petals / hearts
const drift=(box,n,ch)=>{for(let i=0;i<n;i++){const s=el("span","",ch);s.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*10}px;animation-duration:${14+Math.random()*14}s;animation-delay:${-Math.random()*20}s`;box.append(s)}};
drift($("#petals"),14,"❀");drift($("#hearts"),12,"♥");
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(n=>io.observe(n));
// music player
const p=$("#player"),a=$("#aud"),btn=$(".play-toggle",p),loopBtn=$(".loop-toggle",p),muteBtn=$(".mute-toggle",p),seek=$(".seek",p),current=$(".current",p),duration=$(".duration",p),M=S.music;let ok=true;
$("b",p).textContent=M.title;$("small",p).textContent=M.artist;if(M.art)$(".disc",p).style.backgroundImage=`url("${M.art}")`;a.src=M.file;
const formatTime=value=>{if(!Number.isFinite(value)||value<0)return"0:00";const seconds=Math.floor(value);return`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`};
const updateProgress=()=>{current.textContent=formatTime(a.currentTime);if(Number.isFinite(a.duration)){seek.max=String(a.duration);seek.value=String(a.currentTime);duration.textContent=formatTime(a.duration);seek.style.setProperty("--progress",`${a.duration>0?a.currentTime/a.duration*100:0}%`)}else{seek.value="0";duration.textContent="0:00";seek.style.setProperty("--progress","0%")}};
const sync=()=>{const playing=!a.paused;p.classList.toggle("playing",playing);btn.textContent=playing?"Ⅱ":"▶";btn.setAttribute("aria-label",playing?"Pause music":"Play music");btn.setAttribute("aria-pressed",String(playing));loopBtn.setAttribute("aria-pressed",String(a.loop));loopBtn.setAttribute("aria-label",a.loop?"Turn repeat off":"Turn repeat on");muteBtn.textContent=a.muted?"×":"♫";muteBtn.setAttribute("aria-pressed",String(a.muted));muteBtn.setAttribute("aria-label",a.muted?"Unmute music":"Mute music");updateProgress()};
const fail=()=>{ok=false;$("small",p).textContent="Audio unavailable";btn.disabled=true;loopBtn.disabled=true;muteBtn.disabled=true;seek.disabled=true;p.querySelectorAll(".skip-button").forEach(control=>control.disabled=true)};
a.onerror=fail;a.onplay=a.onpause=sync;a.ontimeupdate=updateProgress;a.ondurationchange=a.onloadedmetadata=updateProgress;
btn.onclick=e=>{e.stopPropagation();if(!ok)return;if(a.paused)a.play().catch(fail);else a.pause()};
seek.oninput=()=>{if(Number.isFinite(a.duration))a.currentTime=Number(seek.value)};
p.querySelectorAll(".skip-button").forEach(control=>control.onclick=()=>{if(Number.isFinite(a.duration))a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+Number(control.dataset.seek)))});
loopBtn.onclick=()=>{a.loop=!a.loop;sync()};muteBtn.onclick=()=>{a.muted=!a.muted;sync()};
if(matchMedia("(hover: none), (pointer: coarse)").matches){let collapseTimer;const expandBriefly=()=>{clearTimeout(collapseTimer);p.classList.add("expanded");collapseTimer=setTimeout(()=>p.classList.remove("expanded"),4000)};p.addEventListener("click",e=>{if(e.target.closest("button,input")){expandBriefly();return}if(p.classList.contains("expanded")){clearTimeout(collapseTimer);p.classList.remove("expanded")}else expandBriefly()});p.addEventListener("input",expandBriefly);p.addEventListener("focusin",expandBriefly);document.addEventListener("pointerdown",e=>{if(!p.contains(e.target)){clearTimeout(collapseTimer);p.classList.remove("expanded")}})}
let first=true;addEventListener("pointerdown",e=>{if(first&&ok&&!p.contains(e.target)){first=false;a.play().catch(()=>{})}},{once:false});
})();
