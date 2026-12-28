const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
document.title = profile.name + " · Portfolio";
all("[data-name]").forEach(el => el.textContent = profile.name);
$(".greeting").textContent = profile.greeting;
$(".intro").textContent = profile.intro;
$("#full-name").textContent = profile.fullName;
all("[data-nickname]").forEach(el => el.textContent = profile.nickname);
$("#portrait").src = profile.portrait;
$("#portrait").alt = profile.nickname + " กับแมวส้มพิกเซลบนไหล่";
$("#year").textContent = new Date().getFullYear();
for(const project of profile.projects){
  if(project.role){
    const row=document.createElement("li");
    row.innerHTML='<div class="job"><strong></strong><span></span></div><div class="company"></div><p></p><button type="button" class="more-work" aria-haspopup="dialog"><span></span><svg aria-hidden="true"><use href="#out"/></svg></button>';
    row.querySelector("strong").textContent=project.role;
    row.querySelector(".job span").textContent=project.period;
    row.querySelector(".company").textContent=project.company;
    row.querySelector("p").textContent=project.summary;
    row.querySelector("button span").textContent=project.linkLabel;
    row.querySelector("button").onclick=()=>showWork(project);
    $("#experience").append(row);
  }
  if(project.sections)$("#hobby-link").onclick=()=>showWork(project);
}
if (profile.github || profile.email) {
  $("#contact").hidden = false;
  $('a[href="#contact"]').hidden = false;
}
if (profile.github) {
  const link = $("[data-git]");
  link.hidden = false;
  link.href = "https://github.com/" + encodeURIComponent(profile.github);
  link.querySelector("span").textContent = "@" + profile.github;
}
if (profile.email) {
  $("#email").hidden = false;
  $("#email").href = "mailto:" + profile.email;
  $("#email span").textContent = profile.email;
}
for (const skill of profile.skills) {
  const li = document.createElement("li");
  const icon = new Image(52,52);
  icon.src = skill.icon;
  icon.alt = "";
  const title = document.createElement("strong");
  title.textContent = skill.task;
  const task = document.createElement("span");
  task.textContent = skill.program;
  li.append(icon,title,task);
  $("#skills").append(li);
}
profile.inspiration.photos.forEach((photo,index)=>{
  const button=document.createElement("button");
  button.type="button";
  button.setAttribute("aria-haspopup","dialog");
  const img=new Image();
  img.alt=photo.alt;
  img.draggable=false;
  img.loading="lazy";
  img.src=preview(profile.inspiration,photo);
  button.append(img);
  button.onclick=()=>showWork(profile.inspiration,index);
  $("#"+photo.strip+"-refs").append(button);
});
for (const game of profile.games) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = game.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = game.name + " ↗";
  link.style.setProperty("--light",game.colors[0]);
  link.style.setProperty("--dark",game.colors[1]);
  const logo = new Image();
  logo.src = "assets/games/" + game.logo + ".png";
  logo.alt = game.name;
  link.append(logo);
  item.append(link);
  $("#game-list").append(item);
}
const theme = $(".theme");
const moon = theme.innerHTML;
function setTheme(night) {
  document.documentElement.classList.toggle("night", night);
  theme.setAttribute("aria-pressed", night);
  theme.innerHTML = night ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zm20 0h4v2h-4zM3 3h3v3H3zm15 0h3v3h-3zM3 18h3v3H3zm15 0h3v3h-3zM9 6h6v2h2v2h1v5h-2v2H8v-2H6V9h3z"/></svg>' : moon;
  $('meta[name="theme-color"]').content = night ? "#251b3b" : "#fffbf6";
}
try {setTheme(localStorage.getItem("portfolio.theme") === "night")} catch {}
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains("night");
  setTheme(dark);
  try { localStorage.setItem("portfolio.theme", dark ? "night" : "light"); } catch {}
};

const menu = $("#menu"), nav = $("#nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", e => {
  if (!menu.contains(e.target) && !e.target.closest(".languages")) toggleMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { toggleMenu(false); menu.focus() }
});
function updateNav(){
  const top = $("header").getBoundingClientRect().bottom;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const aboutTop = $("#about").getBoundingClientRect().top;
  const marker = top + Math.min(120, innerHeight * .16);
  let current = "#home";
  if (scrollY > 1 && aboutTop <= marker) current = "#about";
  if ($("#projects").getBoundingClientRect().top <= marker || atEnd) {
    current = location.hash === "#about" && aboutTop >= top - 3 ? "#about" : "#projects";
  }
  if (scrollY <= 1 && !location.hash) current = "#home";
  for (const a of all("nav a")) {
    if(a.hash === current) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll",updateNav,{passive:true});
window.addEventListener("resize",updateNav);
window.addEventListener("hashchange",updateNav);
window.addEventListener("load",updateNav);

const items = [...profile.projects];
const gallery=$("dialog");
let relabelWork;
$(".close").onclick=()=>gallery.close();
gallery.addEventListener("click",e=>{
  if(e.target!==gallery)return;
  const r=gallery.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gallery.close();
});
function preview(item,photo){
  return item.folder + (photo.still || photo.file.replace(/(?:\.full)?\.\w+$/, ".webp"));
}
function viewUrl(full){
  if(full.startsWith(profile.inspiration.folder))return full;
  return full.replace(/^assets\//,"assets/view/").replace(/(?:\.full)?\.\w+$/,".view.webp");
}
// Keep just the current view and its neighbors warm. Each click supersedes
// earlier decodes, including when the visitor changes albums mid-download.
const views=new Map();
let activeView=null;
function resetViews(){
  activeView=null;
  views.clear();
}
gallery.addEventListener("close",resetViews);
function loadView(url,priority){
  let image=views.get(url);
  if(!image){
    image=new Image();
    image.fetchPriority=priority;
    image.src=url;
    views.set(url,image);
  }else if(priority==="high")image.fetchPriority=priority;
  return image;
}
function displayView(artwork,full,thumb,neighbors){
  const url=viewUrl(full);
  for(const key of views.keys()){
    if(key!==url && !neighbors.includes(key))views.delete(key);
  }
  const image=loadView(url,"high");
  const request=activeView={};
  // A single density candidate overrides src, which stays as the original fallback.
  artwork.srcset=image.complete && image.naturalWidth ? url : thumb;
  artwork.src=full;
  image.decode().then(()=>{
    if(activeView!==request)return;
    artwork.srcset=url;
    if(navigator.connection?.saveData)return;
    for(const next of neighbors)loadView(next,"low");
  },()=>{
    if(activeView!==request)return;
    views.delete(url);
    artwork.removeAttribute("srcset");
  });
}
function setCover(img,full){
  img.onerror=()=>{img.onerror=null;img.removeAttribute("srcset")};
  img.srcset=viewUrl(full);
  img.src=full;
}
function albumCount(item){
  const mixed=item.photos.some(photo=>photo.still);
  return item.photos.length+choose(mixed?" ชิ้น":" ภาพ",mixed?" works":" images");
}
function showAlbum(item,section,initial){
  const filters=$("#years"), thumbs=$("#thumbs"), artwork=$("#artwork"), motion=$("#motion");
  const groupOf=photo=>photo.group || photo.file.match(/^(\d{4})\//)?.[1] || item.category;
  const byType=Boolean(item.photos[0].group);
  gallery.classList.toggle("by-type",byType);
  let photos, current, playing;
  function labelMotion(){
    motion.textContent=t(playing?"หยุดภาพ":"เล่นภาพเคลื่อนไหว");
  }
  function labelPhoto(){
    const photo=photos[current];
    artwork.alt=t(photo.alt);
    $("#photo-title").textContent=t(photo.alt);
    $("#position").textContent=t(groupOf(photo))+"  ·  "+(current+1)+" / "+photos.length;
    $("#prev").setAttribute("aria-label",section && current===0?choose("ย้อนกลับไป","Back to ")+t(section.prev):t("ภาพก่อนหน้า"));
    $("#next").setAttribute("aria-label",section && current===photos.length-1?choose("ไปยัง","Go to ")+t(section.next):t("ภาพถัดไป"));
  }
  function select(index){
    current=(index+photos.length)%photos.length;
    const photo=photos[current];
    const full=item.folder+photo.file;
    motion.hidden=!photo.still;
    if(photo.still){
      resetViews();
      playing=!matchMedia("(prefers-reduced-motion: reduce)").matches;
      function renderMotion(){
        artwork.src=playing?full:preview(item,photo);
        artwork.removeAttribute("srcset");
        labelMotion();
      }
      motion.onclick=()=>{playing=!playing;renderMotion()};
      renderMotion();
    }else{
      const neighbors=[current+1,current-1]
        .map(i=>photos[section?i:(i+photos.length)%photos.length])
        .filter(p=>p && p!==photo && !p.still)
        .map(p=>viewUrl(item.folder+p.file));
      displayView(artwork,full,preview(item,photo),neighbors);
    }
    $("#full-image").href=full;
    labelPhoto();
    const active=thumbs.children[current];
    for(const button of thumbs.children) button.setAttribute("aria-pressed",button===active);
    // Keep visible thumbnails still so a second tap lands on the same photo.
    const left=active.offsetLeft-4, right=active.offsetLeft+active.offsetWidth+4;
    if(left<thumbs.scrollLeft)thumbs.scrollLeft=left;
    else if(right>thumbs.scrollLeft+thumbs.clientWidth)thumbs.scrollLeft=right-thumbs.clientWidth;
    if (thumbs.contains(document.activeElement)) active.focus({preventScroll:true});
  }
  function display(choices,filter,last=false){
    for(const button of filters.children) button.setAttribute("aria-pressed",button===filter);
    photos=choices;
    thumbs.replaceChildren();
    photos.forEach((photo,i)=>{
      const button=document.createElement("button");
      if(photo.still) button.className="animated-thumb";
      const img=new Image();
      img.draggable=false;
      img.src=preview(item,photo);
      img.alt=t(photo.alt);
      button.append(img);
      button.onclick=()=>select(i);
      thumbs.append(button);
    });
    select(last?photos.length-1:initial);
  }
  filters.replaceChildren();
  const groups=[...new Set(item.photos.map(groupOf))];
  if(groups.length>1){
    for(const group of ["ทั้งหมด",...groups]){
      const choices=item.photos.filter(photo=>group==="ทั้งหมด" || groupOf(photo)===group);
      const filter=document.createElement("button");
      filter.dataset.group=group;
      filter.dataset.count=choices.length;
      filter.onclick=()=>{
        if(section)section.state.filter=group;
        display(choices,filter);
      };
      filters.append(filter);
    }
  }
  const group=section?.state.filter;
  const filtered=groups.includes(group);
  display(filtered?item.photos.filter(photo=>groupOf(photo)===group):item.photos,
    filters.children[filtered?groups.indexOf(group)+1:0],section?.last);
  bindNavigation(artwork,step=>{
    const target=current+step;
    if(section && (target<0 || target>=photos.length))section.move(step);
    else select(target);
  });
  return function labelAlbum(){
    filters.setAttribute("aria-label",t(groups.length===1?"ข้อมูลอัลบั้ม":byType?"เลือกประเภทผลงาน":"เลือกปี"));
    if(groups.length===1)filters.textContent=t(item.category)+" · "+albumCount(item);
    for(const btn of filters.children)btn.textContent=t(btn.dataset.group)+" ("+btn.dataset.count+")";
    photos.forEach((photo,i)=>thumbs.children[i].firstElementChild.alt=t(photo.alt));
    if(photos[current].still)labelMotion();
    labelPhoto();
  };
}
function bindNavigation(surface,move){
  $("#prev").onclick=()=>move(-1);
  $("#next").onclick=()=>move(1);
  gallery.onkeydown=e=>{
    if(e.key!=="ArrowRight" && e.key!=="ArrowLeft" || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    move(e.key==="ArrowRight"?1:-1);
  };
  let start;
  surface.ontouchstart=e=>{start=e.touches.length===1 ? e.touches[0] : null};
  surface.ontouchcancel=()=>{start=null};
  surface.ontouchend=e=>{
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.5)) move(dx<0?1:-1);
    start=null;
  };
}
function readBadge(reads){
  const badge=document.createElement("span");
  badge.className="read-count";
  badge.innerHTML='<svg aria-hidden="true"><use href="#eye"/></svg>';
  badge.append(choose("ยอดอ่าน "+reads+" ครั้ง",reads+" reads"));
  return badge;
}
function showWriting(item){
  const panel=$("#writing");
  panel.className=item.writing;
  const image=panel.querySelector("img");
  if(image.getAttribute("src")!==item.screenshot)setCover(image,item.screenshot);
  image.alt=t(item.alt);
  panel.querySelector("a").href=item.screenshot;
  panel.querySelector("h3").textContent=t(item.credit);
  panel.querySelector(".read-count")?.remove();
  if(item.reads)panel.querySelector("h3").after(readBadge(item.reads));
  panel.querySelector("p").textContent=t(item.description||"");
  const tags=panel.querySelector("ul");
  tags.replaceChildren();
  for(const label of item.tags||[]){
    const tag=document.createElement("li");
    tag.textContent=t(label);
    tags.append(tag);
  }
}
function showWork(item,initial=0){
  const sections=$("#sections");
  sections.replaceChildren();
  sections.hidden=!item.sections;
  gallery.classList.toggle("collection",!!item.sections);
  if(item.sections){
    const parts=item.sections, states=parts.map(()=>({}));
    function openPart(index,last=false){
      const adjacent=step=>(index+step+parts.length)%parts.length;
      const active=sections.children[index];
      for(const tab of sections.children)tab.setAttribute("aria-pressed",tab===active);
      renderWork(parts[index],{
        parts,state:states[index],last,
        prev:parts[adjacent(-1)].category,next:parts[adjacent(1)].category,
        move(step){
          const inside=gallery.contains(document.activeElement);
          const onTab=sections.contains(document.activeElement);
          openPart(adjacent(step),step<0);
          if(inside){
            const target=onTab?sections.children[adjacent(step)]:$(step<0?"#prev":"#next");
            target.focus({preventScroll:true});
          }
        }
      });
    }
    for(const index of parts.keys()){
      const button=document.createElement("button");
      button.onclick=()=>{states[index]={};openPart(index)};
      sections.append(button);
    }
    openPart(0);
  }else renderWork(item,null,initial);
  gallery.showModal();
  if(initial){
    const thumbs=$("#thumbs"), active=thumbs.children[initial];
    thumbs.scrollLeft=active.offsetLeft-(thumbs.clientWidth-active.offsetWidth)/2;
  }
  gallery.scrollTop=0;
}
function samplePrefix(item){
  return item.sample?choose("ตัวอย่างจาก AI · ","AI sample · "):"";
}
function renderWork(item,section,initial=0){
  resetViews();
  gallery.scrollTop=0;
  gallery.classList.remove("by-type");
  let labelContent;
  relabelWork=()=>{
    $("#demo-title").textContent=samplePrefix(item)+t(item.title);
    section?.parts.forEach((part,i)=>$("#sections").children[i].textContent=t(part.category));
    labelContent();
  };
  const detail=$("#demo");
  detail.replaceChildren();
  const album=Boolean(item.photos?.length);
  const controls=$(".album-controls");
  if(controls.parentElement!==$("#album"))$("#thumbs").before(controls);
  gallery.classList.toggle("album-open",album);
  detail.hidden=album||!!item.writing;
  $("#writing").hidden=!item.writing;
  $("#album").hidden=!album;
  gallery.onkeydown=null;
  if(item.writing){
    labelContent=()=>{
      showWriting(item);
      if(!section)return;
      for(const [id,name] of [["#prev",section.prev],["#next",section.next]]){
        $(id).dataset.target=t(name);
        $(id).setAttribute("aria-label",choose("ไปยัง","Go to ")+t(name));
      }
    };
    if(section){
      gallery.append(controls);
      bindNavigation($("#writing"),section.move);
    }
    relabelWork();
    return;
  }
  if(album){
    labelContent=showAlbum(item,section,initial);
    relabelWork();
    if(!section?.last)$("#thumbs").scrollLeft=0;
    return;
  }
  const img=new Image();
  img.src=item.image;
  detail.append(img);
  if(item.description){
    const p=document.createElement("p");
    detail.append(p);
  }
  if(item.url && /^https?:\/\//i.test(item.url)){
    const link=document.createElement("a");
    link.className="btn primary";link.href=item.url;
    link.target="_blank";link.rel="noopener";
    detail.append(link);
  }
  labelContent=()=>{
    img.alt=t(item.title);
    if(item.description)detail.querySelector("p").textContent=t(item.description);
    if(detail.querySelector("a"))detail.querySelector("a").textContent=t("เปิดผลงานเต็ม ↗");
  };
  relabelWork();
}
for(const item of items){
  const card=document.createElement("button");
  card.className="card";
  card.setAttribute("aria-haspopup","dialog");
  card.innerHTML='<div class="cover"><img alt="" loading="lazy"></div><div class="caption"><div class="row"><strong></strong><svg aria-hidden="true"><use href="#out"/></svg></div><span></span></div>';
  if(item.sections){
    const cover=card.querySelector(".cover");
    cover.classList.add("montage");
    cover.replaceChildren();
    for(const part of item.sections){
      const frame=document.createElement("span");
      const img=new Image();
      img.loading="lazy";
      img.alt="";
      setCover(img,part.image);
      frame.append(img);
      cover.append(frame);
    }
  }else card.querySelector("img").src=item.image || preview(item,item.photos[0]);
  if(item.photos?.length){
    const count=document.createElement("span");
    count.className="photo-count";
    count.innerHTML='<svg aria-hidden="true"><use href="#folder"/></svg>';
    count.append(albumCount(item));
    card.querySelector(".cover").append(count);
  }
  for(const img of card.querySelectorAll("img"))img.draggable=false;
  card.onclick=()=>showWork(item);
  $(".cards").append(card);
}
function labelCards(){
  items.forEach((item,i)=>{
    const card=$(".cards").children[i];
    if(item.photos?.length)card.querySelector(".photo-count").lastChild.textContent=albumCount(item);
    card.querySelector("strong").textContent=t(item.category||item.title);
    card.querySelector(".caption span").textContent=item.sections
      ?item.sections.map(part=>t(part.category)).join(" · ")
      :samplePrefix(item)+(item.company?t(item.company)+"\n":"")+t(item.category?item.title:item.description||"");
  });
}
