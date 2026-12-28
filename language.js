// Thai is the source copy in index.html, profile.js and the drawing tools.
const translations = {
  "พอร์ตของดรีม วรรณวิสา รวมงานออกแบบแบนเนอร์เกม ภาพประกอบโฆษณา ตัวละคร Live2D และงานเขียน": "Dream’s portfolio of game banners, advertising illustrations, Live2D characters and writing.",
  "วาดสักรูป": "Draw something!",
  "วาดอะไรก็ได้ แล้วมาดูกันว่ารูปของคุณจะไปอยู่ตรงไหน": "Draw anything, then see where it ends up.",
  "ลองขีดเขียนตรงนี้": "Doodle here",
  "กระดานวาดรูป ใช้เมาส์หรือนิ้วลาก หรือกด Space เพื่อเริ่มและหยุดวาดด้วยปุ่มลูกศร": "Drawing canvas. Drag with a mouse or finger, or press Space to start and stop drawing with the arrow keys.",
  "สีปากกา": "Pen colors", "เครื่องมือวาดรูป": "Drawing tools",
  "ม่วงเข้ม": "Deep purple", "ม่วง": "Purple", "ชมพู": "Pink", "ส้ม": "Orange",
  "เหลือง": "Yellow", "เขียว": "Green", "ฟ้า": "Sky blue", "น้ำเงิน": "Blue",
  "ยางลบ": "Eraser", "ย้อนกลับ": "Undo", "ล้างภาพ": "Clear drawing",
  "ดาวน์โหลดภาพ PNG": "Download as PNG", "เก็บรูปไว้": "Save drawing", "ไปเจอกัน": "Meet me",
  "ถ้าวาดเสร็จแล้ว กด “ไปเจอกัน” ได้เลย": "All done? Select “Meet me” to see your drawing.",
  "ขอแค่จุดเดียวก็ได้ ลองแตะบนกระดานก่อนนะ": "Even a dot will do! Tap the canvas to begin.",
  "ข้ามไปยังเนื้อหา": "Skip to content", "เมนูหลัก": "Main menu", "หน้าแรก": "Home",
  "รู้จัก": "Meet ", "ดรีม": "Dream", "ผลงาน": "Gallery", "โหมดกลางคืน": "Dark mode",
  "ติดต่อฉัน": "Contact", "แวะมาทักทายกันได้ที่": "Say hello",
  "ภาพที่คุณวาดบนจอคอมพิวเตอร์": "Your drawing on the computer screen",
  "ขอบคุณที่วาดรูปให้นะ": "Thanks for the drawing!",
  "หวัดดี เราดรีม!": "Hi, I’m Dream!",
  "เห็นรูปบนจอใต้เจ้าแมวส้มไหม? ฝีมือคุณเลยนะ!": "See the picture on the screen under the orange cat? You drew that!",
  "มารู้จักกัน": "About me", "วาดอีกครั้ง": "Draw again",
  "นางสาววรรณวิสา ระย้าย้อย": "Wanwisa",
  "ประสบการณ์ทำงาน": "Work experience",
  "บริษัท GAMEINDY จำกัด": "GAMEINDY Co., Ltd.",
  "ปัจจุบัน": "Present", "1 ปี": "1 year",
  "ออกแบบแบนเนอร์เกม สื่อโปรโมตนิยายและเทศกาล รวมถึงป้ายบริษัท": "I design game banners, promotional graphics for novels and seasonal events, and company signage.",
  "วาดภาพประกอบสำหรับแอนิเมติกโฆษณาสินค้า": "I illustrated animatics for product commercials.",
  "ดูผลงานที่ GAMEINDY": "View my work at GAMEINDY", "ดูภาพประกอบ": "View illustrations",
  "ดูงานอดิเรก": "Explore my hobbies",
  "เราชอบออกแบบตัวละครและทำโมเดล Live2D ส่วนงานเขียนมีทั้งนิยายเรื่อง “ชายาขององค์ชายหน้าดำ” บน readAwrite และเนื้อเรื่องละคร AI ให้ช่อง MTD.Studio": "I design characters and create Live2D models. I also wrote The Dark-Faced Prince’s Consort on readAwrite and write stories for AI dramas on MTD.Studio.",
  "ดรีม กับแมวส้มพิกเซลบนไหล่": "Dream with a pixel art orange cat on her shoulder",
  "เวลาว่างเราชอบ...": "In my free time, I love…",
  "เล่นเกม": "Gaming", "วาดรูป": "Drawing", "เขียนนิยาย": "Writing novels",
  "สิ่งที่เราถนัด": "What I do",
  "วาดภาพประกอบและออกแบบตัวละคร 2D": "Illustration and 2D character design",
  "ทำให้ตัวละครและมาสคอตขยับได้": "Character and mascot animation",
  "ออกแบบแบนเนอร์และรีทัชภาพ": "Banner design and photo retouching",
  "สไตล์งานที่ชอบ": "Visual inspiration",
  "ภาพอ้างอิงจากโฆษณาเกมของผู้สร้างรายอื่น": "Reference images from game ads by other creators",
  "ภาพอ้างอิง": "References",
  "สีสันสดใส": "Vibrant colors",
  "เราชอบสีสดที่ตัดกัน อย่างสีชมพูตัดกับฟ้า หรือแสงสีทองที่ทำให้ฉากต่อสู้ดูร้อนแรง": "I love a splash of pink against blue, or a flash of gold that brings the heat of a battle to life.",
  "การเล่าเรื่องในภาพ": "Visual storytelling",
  "แค่เห็นคุกกี้กอดเพชรวิ่งหนีออกจากเตา ก็อยากรู้แล้วว่าเกิดอะไรขึ้นก่อนหน้านั้น": "One look at a cookie racing out of an oven with a diamond makes me wonder what happened just before that moment.",
  "การจัดองค์ประกอบใหม่ ๆ": "Unexpected compositions",
  "เราชอบเวลาเส้นทแยงพาสายตาจากตัวละครไปสู่ฉากเกม หรือเมื่อตัวละครดูเหมือนพุ่งออกมานอกจอ": "I love how a diagonal can lead my eye from a character into the game, or make a hero leap off the screen.",
  "ปราสาทพาสเทลบนท้องฟ้าสีม่วง": "A pastel castle against a violet sky",
  "แสงสีทองกลางการปะทะของคู่ต่อสู้": "A golden flash as two rivals clash",
  "คุกกี้วิ่งหนีพร้อมเพชรสีฟ้า": "A cookie escapes with a blue gem",
  "ตัวละครพิกเซลล้อมรอบผู้เล่น": "Pixel heroes surround the player",
  "บอลลูนกระต่ายพาผจญภัยข้ามฉาก": "A rabbit balloon crosses new worlds",
  "คู่ต่อสู้พุ่งออกจากจอมือถือ": "Rivals leap out of a phone screen",
  "แนวดาบโค้งรับกับจอเกมที่วางเอียง": "A sword arc frames a tilted screen",
  "นักเวทกับกระดานเกมในกรอบเฉียง": "A mage beside a tilted game board",
  "เกมที่ชอบเล่น": "My favorite games", "กดโลโก้เพื่อดูหน้าเกม": "Select a logo to visit the game page",
  "เลือกหมวดเพื่อดูผลงาน": "Choose a collection to explore", "กลับด้านบน": "Back to top",
  "ปิดหน้าต่าง": "Close gallery", "เลือกงานอดิเรก": "Explore hobbies",
  "เปิดภาพหน้าจอขนาดจริงในแท็บใหม่": "Open full screenshot in a new tab",
  "ดูภาพหน้าจอเต็ม": "View full screenshot",
  "เลือกประเภทผลงาน": "Filter by type", "เลือกปี": "Filter by year",
  "ข้อมูลอัลบั้ม": "Album details", "ทั้งหมด": "All", "ดูภาพเต็ม": "Full size",
  "เปิดผลงานเต็ม ↗": "View full project ↗",
  "เปิดภาพขนาดจริงในแท็บใหม่": "Open full image in a new tab",
  "ภาพก่อนหน้า": "Previous image", "ภาพถัดไป": "Next image", "เลือกภาพ": "Choose an image",
  "หยุดภาพ": "Pause", "เล่นภาพเคลื่อนไหว": "Play animation",
  "งานปัจจุบัน": "Current Work", "แบนเนอร์และป้าย · 2025–ปัจจุบัน": "Banners & Signage · 2025–Present",
  "BuzzDe · ภาพโปรโมตเทศกาลสงกรานต์": "BuzzDe · Songkran festival campaign",
  "BuzzDe · ภาพโปรโมตวันคริสต์มาส": "BuzzDe · Christmas campaign",
  "BuzzDe · ทีเซอร์นางร้ายหลงยุคมาพบจิตแพทย์": "BuzzDe · Time-travel novel teaser",
  "BuzzDe · แบนเนอร์ประกาศสำคัญ": "BuzzDe · Important announcement",
  "GAMEINDY และ Debuz · ออกแบบป้ายบริษัท": "GAMEINDY & Debuz · Office signage",
  "ภาพประกอบ · 2024–2025": "Illustrations · 2024–2025",
  "งานที่เคยทำ": "Previous Work", "งานอดิเรก": "Hobbies",
  "ภาพวาด": "Artwork", "นิยาย": "Novel", "ละคร AI": "AI Drama",
  "ภาพประกอบ": "Illustration", "พิกเซลอาร์ต": "Pixel Art",
  "ออกแบบตัวละครและภาพประกอบ": "Character Design & Illustration",
  "สลาฟ · กิจกรรมแจกคุกกี้วันแม่": "Slave · Mother’s Day cookie giveaway",
  "เปิดรับสมัคร BuzzDe Creator Contest": "BuzzDe Creator Contest · Call for entries",
  "VRYSE · ห้ามเผลอใจ": "VRYSE · Don’t Fall in Love",
  "The Last Debut · บัตรเชิญร่วมงาน": "The Last Debut · Event invitation",
  "MRO × The Last Debut · Wishlist แจกโชค": "MRO × The Last Debut · Wishlist giveaway",
  "หมากรุกสากลบนมือถือ": "Mobile chess",
  "สลาฟ · Battle Pass งานเลี้ยงมื้อค่ำ": "Slave · Dinner Party Battle Pass",
  "ดัมมี่ · โปรพิเศษสำหรับผู้ติดตามเพจ": "Dummy · Special offer for followers",
  "แต่งหน้าขนมด้วยราสป์เบอร์รีในครัว": "Decorating a dessert with raspberries",
  "แม่ลูกไลฟ์โชว์เค้กที่ตกแต่งด้วยกัน": "Mother and child showing their cake on a livestream",
  "สามนักปั่นกลางแดด": "Three cyclists in the sun",
  "หญิงสาวมองเส้นผมที่ร่วงบนฝ่ามือ": "A woman examining strands of hair in her palm",
  "หญิงสาวสวมหมวกกันน็อกสีมิ้นต์ริมทะเล": "A woman in a mint helmet by the sea",
  "หญิงสาวผมยาวยกมือทักทาย": "A woman with long hair waving hello",
  "ภาพวาดเทียบภาพอ้างอิงของชายหนุ่มในเสื้อฮู้ดสีแดง": "Red hoodie · Drawing and reference",
  "ภาพวาดเทียบภาพอ้างอิงของหญิงสาวผมมวยคู่": "Twin buns · Drawing and reference",
  "การวางนิ้วและฝ่ามือในท่าต่าง ๆ": "Hand and finger studies",
  "ตัวละครในชุดขาวดำจากสามมุม": "Black and white outfit · Three views",
  "ท่าวิ่งของตัวละครในชุดกีฬาสีน้ำเงิน": "Running pose in blue sportswear",
  "ท่าเท้าเอวและท่าวางมือ": "Hands on hips and other hand poses",
  "สาวเขาสีเพลิงกับคทา": "A girl with fiery horns and a staff",
  "หนุ่มหูกระต่ายในชุดแดงทอง": "Rabbit ears and robes of red and gold",
  "ชายผมแดงกับปีกสามสี": "A redhead with tricolored wings",
  "หนุ่มผมฟ้าสวมแว่นข้างเดียว": "A young man with blue hair and a monocle",
  "ผ้าคลุมโปร่งกับรัศมีสีทอง": "A sheer veil and a golden halo",
  "หนุ่มผมทองกับไอศกรีม": "A blond boy with an ice cream cone",
  "แวมไพร์ในชุดกระโปรงสีชมพู": "A vampire in a pink dress",
  "สาวผมดำกับยันต์กระดาษ": "A girl with black hair and paper talismans",
  "ชุดลูกไม้สีขาวกับผีเสื้อสีชมพู": "White lace and pink butterflies",
  "สาวผมขาวกับผีเสื้อสีทอง": "A girl with white hair and golden butterflies",
  "ชายา": "The Consort", "งานคอมมิชชัน · ใต้แสงจันทร์": "Commission · Under the Moonlight",
  "บัส · ที่ป้ายรถเมล์": "Bus · At the Bus Stop",
  "Rayayoi และตัวละครอื่น ๆ": "Rayayoi & Friends",
  "Live2D Design · ค้างคาวตาสีชมพู": "Live2D Design · A bat with pink eyes",
  "จากแบบร่าง 9 แบบสู่ตัวละครปีกค้างคาว": "From nine concepts to a bat-winged character",
  "Rayayoi · ชุดและปีกค้างคาว": "Rayayoi · Outfit and bat wings",
  "Rayayoi · แวมไพร์ไทยที่แปลงร่างเป็นค้างคาวได้": "Rayayoi · A Thai vampire who can turn into a bat",
  "สีหน้าและท่าทางของ Rayayoi": "Rayayoi’s expressions and gestures",
  "ตัวละครชายสามแบบ": "Three male character designs",
  "Rayayoi ตอนสตรีม CS2": "Rayayoi streaming CS2",
  "ชายาขององค์ชายหน้าดำ": "The Dark-Faced Prince’s Consort",
  "ปกนิยายชายาขององค์ชายหน้าดำ": "Book cover for The Dark-Faced Prince’s Consort",
  "ผู้เขียนนิยาย · readAwrite": "Novelist · readAwrite",
  "โรแมนซ์ 18+": "Romance 18+", "26 ตอน": "26 chapters", "จบแล้ว": "Complete",
  "ศรีมา บุตรสาวของเจ้าพระยามหาเสนาบดี ต้องอภิเษกกับองค์รัชทายาทเพื่อผลประโยชน์ทางการเมือง แต่เมื่อถึงวันพิธี เจ้าบ่าวกลับกลายเป็นองค์ชายนอกสมรสที่ใคร ๆ ต่างรังเกียจ": "To secure a political alliance, the chief minister’s daughter, Srima, must marry the crown prince. But on her wedding day, the groom turns out to be the king’s illegitimate son, a prince shunned by the entire court.",
  "ช่อง MTD.Studio": "MTD.Studio",
  "หน้าช่อง MTD.Studio และตัวอย่างคลิป Shorts บน YouTube": "MTD.Studio’s YouTube channel and featured Shorts",
  "เขียนเนื้อเรื่องละคร AI ให้ช่อง MTD.Studio บน YouTube": "Story writer for AI dramas on MTD.Studio’s YouTube channel",
  "แบนเนอร์โปรโมตกิจกรรมล็อกอินของเกมแฟนตาซีสมมติ": "Login event banner for a fictional fantasy game"
};

const isEnglish=()=>document.documentElement.lang==="en";
const t=text=>isEnglish() && Object.hasOwn(translations,text)?translations[text]:text;
const choose=(th,en)=>isEnglish()?en:th;

document.addEventListener("DOMContentLoaded",()=>{
  // Bind static text once, preserving inline icons and the original Thai labels.
  const labels=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode,source=node.data,key=source.trim();
    if(Object.hasOwn(translations,key) && !node.parentElement.closest(".cards,#hint")){
      labels.push(()=>{
        node.data=isEnglish()?source.replace(key,t(key)):source;
      });
    }
  }
  for(const el of all("[aria-label],[title],[alt],meta[name=description]")){
    if(el.matches("#size,#years,#prev,#next"))continue;
    for(const attr of ["aria-label","title","alt","content"]){
      const source=el.getAttribute(attr);
      if(source && Object.hasOwn(translations,source))labels.push(()=>el.setAttribute(attr,t(source)));
    }
  }
  for(const selector of [".titlebar",".actions","dialog .bar"]){
    const group=document.createElement("div");
    group.className="languages";
    group.setAttribute("role","group");
    for(const lang of ["th","en"]){
      const button=document.createElement("button");
      button.type="button";
      button.lang=lang;
      button.textContent=lang.toUpperCase();
      button.title=lang==="th"?"ภาษาไทย":"English";
      button.setAttribute("aria-label",button.title);
      button.onclick=()=>{
        setLanguage(lang);
        try{localStorage.setItem("portfolio.language",lang)}catch{}
      };
      group.append(button);
    }
    const host=$(selector);
    host.insertBefore(group,selector===".actions"?host.firstElementChild:host.lastElementChild);
  }
  function setLanguage(lang){
    document.documentElement.lang=lang;
    for(const update of labels)update();
    for(const group of all(".languages")){
      group.setAttribute("aria-label",choose("ภาษา","Language"));
      for(const button of group.children)button.setAttribute("aria-pressed",button.lang===lang);
    }
    labelSize();
    labelHint();
    labelCards();
    if(gallery.open)relabelWork();
    updateNav();
  }
  let preferred;
  try{preferred=localStorage.getItem("portfolio.language")}catch{}
  setLanguage(["th","en"].includes(preferred)?preferred:(navigator.language.toLowerCase().startsWith("th")?"th":"en"));
});
