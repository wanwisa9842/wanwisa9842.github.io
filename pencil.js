// A separate pixel sprite keeps both the drawing and its PNG export clean.
(() => {
  const pencil = [
    "             ####",
    "            #hppp#",
    "           #hhppps#",
    "          ##ppppss#",
    "         #h##ppss#",
    "        #hha##ss#",
    "       #H#haab##",
    "      #HCC#aab#",
    "     #HCCCC#b#",
    "    #HCCCCDD#",
    "   #HCCCCDD#",
    "  #HCCCCDD#",
    "  #wCCCDD#",
    "  #wwCCS#",
    " #wwwwS#",
    " #iiSS#",
    " #ii##",
    " ###",
    " #"
  ];
  const rubber = [
    "       ####",
    "      #hhpp#",
    "     #hppppp#",
    "    #hpppppps#",
    "   ##ppppppss#",
    "  #hh#ppppss#",
    " #haaa#ppss#",
    "#haaaaa#ss#",
    "#paaabbb##",
    "#ppabbb#",
    "#pss###",
    " ###"
  ];
  const sprite = document.createElement("canvas");
  sprite.id="pencil";
  sprite.width=sprite.height=26;
  sprite.hidden=true;
  sprite.setAttribute("aria-hidden","true");
  document.body.append(sprite);
  const g=sprite.getContext("2d");
  if(!g)return;
  const root=document.documentElement;
  const still=matchMedia("(prefers-reduced-motion: reduce)");
  const systemPointer=matchMedia("(forced-colors: active)");
  const colors={"#":"#302043",h:"#fff9ff",p:"#ff88b2",s:"#cf477e",a:"#c5e6ff",b:"#8379b3",w:"#ffdfa5",S:"#d59061"};
  const idle=[0,0,-1,-1,-2,-2,-1,-1,0,0,1,1];
  const drawing=[-2,-3,-2,-1];
  let timer,phase=0,pressed=false,overPad=false,interactive=false;

  function paint(){
    clearTimeout(timer);
    if(sprite.hidden)return;
    const erase=overPad && erasing;
    const rows=erase?rubber:pencil;
    const barrel=overPad?color:root.classList.contains("night")?"#ba93ff":"#ffca43";
    const tones={...colors,C:barrel,i:overPad?color:"#463058",
      H:overPad?"#fff1ce":barrel==="#ffca43"?"#fff397":"#eee0ff",
      D:overPad?"#684065":barrel==="#ffca43"?"#ef852d":"#8056c4"};
    const frames=pressed?drawing:idle;
    const tilt=still.matches||erase?0:frames[phase%frames.length];
    g.clearRect(0,0,26,26);
    // Two integer shears turn the pencil around its tip, without smoothing the pixels.
    rows.forEach((row,y)=>{
      for(let x=0;x<row.length;x++){
        if(row[x]===" ")continue;
        const dy=y-rows.length+1;
        const dx=x-1-Math.round(dy*tilt/18);
        g.fillStyle=tones[row[x]];
        g.fillRect(3+dx,21+dy+Math.round(dx*tilt/18),1,1);
      }
    });
    if(interactive && !pressed){
      g.fillStyle="#59345e";
      g.fillRect(6,5,1,7);g.fillRect(3,8,7,1);
      g.fillRect(5,7,3,3);
      g.fillStyle="#ffdf53";
      g.fillRect(6,6,1,5);g.fillRect(4,8,5,1);
      g.fillStyle="white";g.fillRect(6,8,1,1);
    }
    if(!still.matches && !erase){
      timer=setTimeout(()=>{phase++;paint()},pressed?95:145);
    }
  }
  function hide(){
    clearTimeout(timer);
    sprite.hidden=true;
    root.classList.remove("pencil-on");
  }
  function track(e){
    if(e.pointerType!=="mouse" || systemPointer.matches){hide();return}
    const target=e.target;
    const down=!!(e.buttons&1);
    const onPad=target===pad;
    const hover=!!target.closest("a,button:enabled");
    const changed=sprite.hidden||down!==pressed||overPad!==onPad||interactive!==hover;
    // The centre of pixel (3,21) is the click point, including at screen edges.
    const flipX=e.clientX>innerWidth-46?-1:1;
    const flipY=e.clientY<44?-1:1;
    sprite.style.transform="translate3d("+e.clientX+"px,"+e.clientY+"px,0) scale("+flipX+","+flipY+")";
    if(!changed)return;
    pressed=down;overPad=onPad;interactive=hover;phase=0;
    sprite.hidden=false;
    paint();
    root.classList.add("pencil-on");
  }
  for(const event of ["pointermove","pointerover","pointerdown","pointerup"]){
    document.addEventListener(event,track,{capture:true,passive:true});
  }
  root.addEventListener("pointerleave",hide);
  document.addEventListener("pointercancel",hide);
  window.addEventListener("blur",hide);
  document.addEventListener("visibilitychange",hide);
  systemPointer.addEventListener("change",hide);
  still.addEventListener("change",paint);
  // A modal dialog occupies its own top layer above the page.
  new MutationObserver(()=>{
    (gallery.open?gallery:document.body).append(sprite);
  }).observe(gallery,{attributes:true,attributeFilter:["open"]});
})();
