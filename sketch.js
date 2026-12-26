// ภาพอยู่ในหน่วยความจำของแท็บนี้เท่านั้น
const pad = $("#pad"), ctx = pad.getContext("2d", {willReadFrequently:true});
const palette = [
  ["ม่วงเข้ม","#302142"],["ม่วง","#9253eb"],["ชมพู","#ff6ca4"],["ส้ม","#ff8e4c"],
  ["เหลือง","#ffce42"],["เขียว","#36bc87"],["ฟ้า","#42adff"],["น้ำเงิน","#4e60d8"]
];
const widths = [5,11,21,36];
const strokes = [];
let color = palette[0][1], widthIndex = 1, erasing = false, active = null, pointer = null;
let position, marked = false, keyDown = false;
const hint = $("#hint").textContent;
history.scrollRestoration = "manual";
function resizeEmpty(){
  if(strokes.length || active) return;
  pad.width = 1200;
  pad.height = Math.round(1200 * (innerWidth<=590 ? (innerHeight<=740 ? .61 : .76) : .47));
  position = {x:pad.width/2,y:pad.height/2};
}
resizeEmpty();
window.addEventListener("resize",resizeEmpty);

function selectPen(){
  $("#rub").setAttribute("aria-pressed",erasing);
  all("#inks button").forEach((b,i)=>b.setAttribute("aria-pressed",!erasing && palette[i][1]===color));
  $("#pad").style.cursor=erasing?"cell":"crosshair";
}
for (const [name,value] of palette) {
  const b=document.createElement("button");
  b.setAttribute("aria-label",name);
  b.title=name;
  b.style.setProperty("--color",value);
  b.onclick=()=>{erasing=false;color=value;selectPen()};
  $("#inks").append(b);
}
selectPen();
$("#rub").onclick=()=>{ erasing=!erasing;selectPen() };
function labelSize(){
  const label=choose("ขนาดเส้น "+(widthIndex+1)+" จาก 4 กดเพื่อเปลี่ยน",
    "Brush size "+(widthIndex+1)+" of 4. Click to change.");
  $("#size").title=label;
  $("#size").setAttribute("aria-label",label);
  $("#size b").style.width=[5,9,14,20][widthIndex]+"px";
}
$("#size").onclick=()=>{widthIndex=(widthIndex+1)%4;labelSize()};
labelSize();

function renderSegment(stroke,p,from){
  ctx.globalCompositeOperation=stroke.erase?"destination-out":"source-over";
  ctx.fillStyle=ctx.strokeStyle=stroke.color;
  ctx.lineWidth=stroke.width;
  ctx.lineCap=ctx.lineJoin="round";
  ctx.beginPath();
  if(from){
    ctx.moveTo(from.x,from.y);ctx.lineTo(p.x,p.y);ctx.stroke();
  } else {
    ctx.arc(p.x,p.y,stroke.width/2,0,Math.PI*2);ctx.fill();
  }
}
function labelHint(){
  const status=$("#hint");
  status.textContent=t(status.classList.contains("alert")?"ขอแค่จุดเดียวก็ได้ ลองแตะบนกระดานก่อนนะ":
    marked?"ถ้าวาดเสร็จแล้ว กด “ไปเจอกัน” ได้เลย":hint);
}
function refresh(){
  const data=new Uint32Array(ctx.getImageData(0,0,pad.width,pad.height).data.buffer);
  marked=data.some(pixel=>pixel!==0);
  $(".guide").hidden=marked;
  $("#clear").disabled=$("#save").disabled=!marked;
  $("#undo").disabled=strokes.length===0;
  $("#hint").classList.remove("alert");
  labelHint();
}
function replay(){
  ctx.clearRect(0,0,pad.width,pad.height);
  for(const s of strokes){
    if(s.clear)ctx.clearRect(0,0,pad.width,pad.height);
    else s.points.forEach((p,i)=>renderSegment(s,p,s.points[i-1]));
  }
  refresh();
}
function begin(p){
  if(active)return;
  active={color,width:widths[widthIndex]*(erasing?3:1),erase:erasing,points:[]};
  $(".guide").hidden=true;
  extend(p);
}
function extend(p){
  renderSegment(active,p,active.points.at(-1));
  active.points.push(p);
}
function finish(){
  if(!active)return;
  strokes.push(active);
  active=null;pointer=null;keyDown=false;
  refresh();
}
function coords(e){
  const r=pad.getBoundingClientRect();
  return {x:(e.clientX-r.left)*pad.width/r.width,y:(e.clientY-r.top)*pad.height/r.height};
}
pad.onpointerdown=e=>{
  if(active || e.button!==0)return;
  $("#aim").hidden=true;
  pad.setPointerCapture(e.pointerId);
  pointer=e.pointerId;
  begin(coords(e));
};
pad.onpointermove=e=>{
  if(pointer!==e.pointerId)return;
  const samples=e.getCoalescedEvents?.();
  for(const event of samples?.length?samples:[e])extend(coords(event));
};
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
  if(e.pointerId===pointer)finish();
};
pad.onkeydown=e=>{
  if(pointer!==null)return;
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(e.key===" "){
    if(!e.repeat){if(keyDown)finish();else{keyDown=true;begin(position)}}
  }else if(dir){
    position={x:Math.max(0,Math.min(pad.width,position.x+dir[0]*18)),
      y:Math.max(0,Math.min(pad.height,position.y+dir[1]*18))};
    if(keyDown)extend(position);
  }else return;
  e.preventDefault();
  const aim=$("#aim");
  aim.hidden=false;aim.classList.toggle("on",keyDown);
  aim.style.left=position.x/pad.width*100+"%";
  aim.style.top=position.y/pad.height*100+"%";
};
pad.onblur=()=>{if(keyDown)finish();$("#aim").hidden=true};
$("#undo").onclick=()=>{if(!active){strokes.pop();replay()}};
$("#clear").onclick=()=>{if(!active){strokes.push({clear:true});replay()}};
$("#entry").onkeydown=e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();$("#undo").click()}
};
function snapshot(){
  const page=document.createElement("canvas");
  page.width=pad.width;page.height=pad.height;
  const context=page.getContext("2d");
  context.fillStyle="white";context.fillRect(0,0,page.width,page.height);
  context.drawImage(pad,0,0);
  return page.toDataURL();
}
$("#save").onclick=()=>{
  const link=document.createElement("a");
  link.download="sketchbook.png";link.href=snapshot();link.click();
};
$("#enter").onclick=()=>{
  finish();
  if(!marked){
    $("#hint").classList.add("alert");
    labelHint();
    pad.focus({preventScroll:true});
    return;
  }
  $("#screen").setAttribute("href",snapshot());
  $("#entry").hidden=true;
  $("#site").hidden=false;
  document.body.classList.remove("drawing");
  window.scrollTo({top:0,behavior:"instant"});
  $(".brand").focus({preventScroll:true});updateNav();
};
$("#edit").onclick=()=>{
  $("#entry").hidden=false;$("#site").hidden=true;
  document.body.classList.add("drawing");
  window.scrollTo({top:0,behavior:"instant"});
  pad.focus({preventScroll:true});
};
