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
// The Christmas message is opened as a native, accessible video dialog.
const christmasDialog=$("#christmas-video-dialog"),christmasVideo=$("#christmas-reach-out");
let resumeMusicAfterVideo=false;
$("#christmas-video-open").addEventListener("click",()=>{resumeMusicAfterVideo=!a.paused;if(resumeMusicAfterVideo)a.pause();christmasDialog.showModal();christmasVideo.play().catch(()=>{})});
$("#christmas-video-close").addEventListener("click",()=>christmasDialog.close());
const stopChristmasVideo=()=>{christmasVideo.pause();christmasVideo.currentTime=0;if(resumeMusicAfterVideo){resumeMusicAfterVideo=false;a.play().catch(()=>{})}};
christmasDialog.addEventListener("close",stopChristmasVideo);christmasDialog.addEventListener("cancel",stopChristmasVideo);
christmasDialog.addEventListener("click",e=>{if(e.target===christmasDialog)christmasDialog.close()});// stats (auto from start date, local time)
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
