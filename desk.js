// Local animated details, layered behind the visitor's drawing on the monitor.
(() => {
  const canvas=document.getElementById("desk-motion");
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const scene=new Image();
  ctx.translate(-1040,0);
  ctx.imageSmoothingEnabled=false;
  const {sin,cos,PI,round}=Math;
  const wave=(t,period)=>sin(2*PI*t/period);
  function clipped(path,draw){
    ctx.save();
    ctx.clip(path);
    draw();
    ctx.restore();
  }
  function pivot(x,y,angle){
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.translate(-x,-y);
  }
  // Keep the outline steps of the original leaf blades. The last pair of
  // coordinates on each blade is the joint where its stalk meets the plant.
  const leaves=[
    [new Path2D("M1867 319V308H1845V303H1811V300H1807V291H1812V287H1819V283H1830V279H1835V275H1842V270H1851V267H1855V264H1882V268H1887V273H1892V288H1888V292H1884V296H1880V307L1875 319Z"),1872,319,-.091],
    [new Path2D("M1894 318L1900 308V304H1896V291H1898V287H1902V283H1907V279H1915V274H1925V271H1935V266H1963V268H1968V271H1972V274H1974V280H1956V284H1952V287H1948V291H1944V295H1940V300H1936V304H1929V308H1909L1902 318Z"),1899,318,.093],
    [new Path2D("M1925 326L1932 312H1944V318H1948V308H1954V303H1980V307H1989V311H1993V315H1997V322H2002V335H2007V377H2004V381H1998V377H1994V373H1989V369H1983V365H1976V360H1950V356H1942V352H1938V348H1931V344H1927Z"),1926,334,.1],
    [new Path2D("M1951 403H1968V394H1974V390H1992V393H1996V396H2000V401H2004V405H2008V416H2013V456H2009V469H2000V464H1996V458H1991V454L1965 444V440H1959L1951 428Z"),1953,416,.078]
  ];
  const leafSky=new Path2D("M1802 251H2016V382H1986L1967 365H1943L1921 340V320L1906 312H1891V307H1865V314H1802Z M1963 385H2016V475H1986L1963 449Z");
  function garden(t){
    clipped(leafSky,()=>ctx.drawImage(scene,2018,250,4,230,1800,250,220,230));
    const gust=.68*wave(t,5.6)+.22*wave(t,2.8)+.1*wave(t,8.4);
    for(const [i,[blade,x,y,amount]] of leaves.entries()){
      const phase=t-i*.27;
      const bend=amount*(gust*.47+.47*wave(phase,5.6)+.17*wave(phase,2.4));
      ctx.save();
      pivot(x,y,bend);
      clipped(blade,()=>ctx.drawImage(scene,1800,252,224,220,1800,252,224,220));
      ctx.restore();
    }
  }
  // The rib cage expands above the sleeping cat's resting paws.
  const back=new Path2D("M1532 94L1540 48H1726L1762 150V198L1717 206L1681 217H1633L1604 195L1573 185L1565 157L1553 136L1539 118Z");
  const ear=new Path2D("M1470 100V97H1474V88H1477V81H1482V72H1486V68H1490V64H1494V59H1510V65H1514V69H1519V77H1522V81H1526V85H1530V92H1534L1538 116L1523 120L1485 111L1470 109Z");
  const earSky=new Path2D("M1468 99V49H1535V93L1524 103L1474 105Z");
  const twitch=(t,start,duration)=>{
    const u=(t-start)/duration;
    return u<0||u>1?0:sin(PI*u)**2;
  };
  function nap(t){
    const breath=.5-.5*cos(2*PI*t/4.2);
    ctx.save();
    ctx.translate(1719,211);
    ctx.scale(1+breath*.012,1+breath*.05);
    ctx.translate(-1719,-211);
    clipped(back,()=>ctx.drawImage(scene,1530,46,236,176,1530,46,236,176));
    ctx.restore();
    const beat=t%16.8;
    const angle=-.19*twitch(beat,2.1,.42)+.06*twitch(beat,2.52,.32)
      -.11*twitch(beat,2.88,.36)-.16*twitch(beat,11.6,.54);
    if(Math.abs(angle)<.006)return;
    clipped(earSky,()=>{
      ctx.drawImage(scene,1440,48,25,55,1468,48,69,55);
      ctx.fillStyle="#40164e";
      ctx.fillRect(1468,97,70,10);
      ctx.fillStyle="#ffb376";
      ctx.fillRect(1468,102,70,6);
    });
    ctx.save();
    pivot(1504,109,angle);
    clipped(ear,()=>ctx.drawImage(scene,1466,55,78,70,1466,55,78,70));
    ctx.restore();
  }
  // The base stays fixed. Short linked sections trail the movement at the root.
  const tail=new Path2D("M1704 248L1708 255L1700 261L1695 266L1690 275L1686 282V296H1681V336H1687V348H1691V352H1696V357H1700V360H1704V363H1726V359H1731V355H1735V348H1741V323H1747V307H1754V296H1756V290H1760V283H1765V267H1770V228H1707Z");
  const tailBed=new Path2D("M1704 247L1715 252L1760 248V286L1771 291L1765 334L1747 365L1732 381H1702L1683 359L1677 315L1683 276Z");
  function tailFlick(t){
    const beat=t%16.8;
    const sway=.016*wave(t,4.2)+.092*twitch(beat,4.4,2.5)-.049*twitch(beat,6.9,1.7)
      +.075*twitch(beat,12.4,2.4);
    const lag=wave(t-.28,2.8)*.018+.14*twitch(beat,4.95,2.3)-.065*twitch(beat,7.25,1.7)+.11*twitch(beat,13,2.3);
    clipped(tailBed,()=>{
      ctx.drawImage(scene,1786,245,10,51,1676,245,100,51);
      ctx.fillStyle="#351457";
      ctx.fill(new Path2D("M1672 224L1780 296V386H1672Z"));
      ctx.drawImage(scene,1684,383,74,16,1672,300,105,86);
      ctx.fillStyle="#bb72c6";
      ctx.fill(new Path2D("M1672 233L1780 301V319H1672Z"));
    });
    const tip=round(106*sway+47*lag);
    ctx.save();
    ctx.translate(tip,0);
    ctx.fillStyle="#662c9266";
    ctx.shadowColor="#65268880";
    ctx.shadowBlur=6;
    ctx.fill(new Path2D("M1690 302H1746V344H1740V364H1734V373H1727V379H1701V374H1694V369H1689V355H1684V326H1690Z"));
    ctx.restore();
    ctx.save();
    pivot(1733,226,-sway);
    clipped(tail,()=>ctx.drawImage(scene,1675,227,100,77,1675,227,100,77));
    pivot(1712,298,-lag);
    clipped(tail,()=>ctx.drawImage(scene,1675,297,100,70,1675,297,100,70));
    ctx.restore();
  }
  function steam(t){
    ctx.drawImage(scene,1080,362,18,139,1100,362,74,139);
    const size=4;
    for(let strand=0;strand<2;strand++){
      for(let row=0;row<34;row++){
        const h=row/34,age=t-h*2.5;
        const wisp=wave(age+strand*1.1,2.1);
        const x=1125+h*(13+16*wisp+9*wave(age+.4,4.2))+strand*h*12;
        const fade=Math.min(1,(1-h)*3.6)*(strand ? .71 : 1);
        const density=.59+.37*wave(age+.75*strand,1.4);
        ctx.fillStyle="rgba(255,249,226,"+fade*density+")";
        ctx.fillRect(round(x/size)*size,501-row*size,size*(density>.5?2:1),size);
      }
    }
  }
  let timer;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false;
  function frame(){
    const t=performance.now()/1000;
    ctx.clearRect(1040,0,984,540);
    steam(t);nap(t);tailFlick(t);garden(t);
  }
  function update(){
    clearInterval(timer);
    canvas.hidden=reduced.matches || !visible || document.hidden || !scene.naturalWidth;
    if(canvas.hidden)return;
    frame();
    timer=setInterval(frame,1000/15);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
    .observe(document.getElementById("home"));
  reduced.addEventListener("change",update);
  document.addEventListener("visibilitychange",update);
  scene.onload=update;
  scene.src="assets/sunset.png";
})();
