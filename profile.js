// แก้ข้อมูลที่แสดงในเว็บได้ที่นี่ แล้วบันทึกไฟล์และรีเฟรชหน้าเว็บ
const profile = {
  name: "Wanwisa",
  github: "",
  email: "", // เว้นว่างไว้ถ้ายังไม่ต้องการเผยแพร่อีเมล
  greeting: "หวัดดี เราดรีม!",
  intro: "เห็นรูปบนจอใต้เจ้าแมวส้มไหม? ฝีมือคุณเลยนะ!",
  fullName: "นางสาววรรณวิสา ระย้าย้อย",
  nickname: "ดรีม",
  portrait: "assets/portrait.png",
  inspiration: {
    title: "สไตล์งานที่ชอบ",
    category: "ภาพอ้างอิง",
    folder: "assets/inspiration/",
    photos: [
      {file:"pastel-castle.jpg",strip:"color",alt:"ปราสาทพาสเทลบนท้องฟ้าสีม่วง"},
      {file:"duel.jpg",strip:"color",alt:"แสงสีทองกลางการปะทะของคู่ต่อสู้"},
      {file:"escape.jpg",strip:"story",alt:"คุกกี้วิ่งหนีพร้อมเพชรสีฟ้า"},
      {file:"pixel-heroes.jpg",strip:"story",alt:"ตัวละครพิกเซลล้อมรอบผู้เล่น"},
      {file:"journey.jpg",strip:"story",alt:"บอลลูนกระต่ายพาผจญภัยข้ามฉาก"},
      {file:"battle.jpg",strip:"layout",alt:"คู่ต่อสู้พุ่งออกจากจอมือถือ"},
      {file:"pinball.jpg",strip:"layout",alt:"แนวดาบโค้งรับกับจอเกมที่วางเอียง"},
      {file:"wizard.jpg",strip:"layout",alt:"นักเวทกับกระดานเกมในกรอบเฉียง"}
    ]
  },
  games: [
    {name: "Northgard", logo: "northgard", url: "https://store.steampowered.com/app/466560/", colors: ["#375773","#16263f"]},
    {name: "Valheim", logo: "valheim", url: "https://store.steampowered.com/app/892970/", colors: ["#394257","#151927"]},
    {name: "Dressmaker", logo: "dressmaker", url: "https://store.steampowered.com/app/4019220/", colors: ["#ffdac7","#ee96ac"]},
    {name: "Coral Island", logo: "coral-island", url: "https://store.steampowered.com/app/1158160/", colors: ["#38bfc9","#286395"]},
    {name: "Yes, Your Grace", logo: "yes-your-grace", url: "https://store.steampowered.com/app/1115690/", colors: ["#478176","#102733"]},
    {name: "Project Zomboid", logo: "project-zomboid", url: "https://store.steampowered.com/app/108600/", colors: ["#535365","#191826"]},
    {name: "Counter-Strike 2 (CS2)", logo: "cs2", url: "https://store.steampowered.com/app/730/", colors: ["#ffc255","#ed810b"]},
    {name: "Ready or Not", logo: "ready-or-not", url: "https://store.steampowered.com/app/1144200/", colors: ["#592337","#1e1825"]},
    {name: "Apex Legends", logo: "apex-legends", url: "https://store.steampowered.com/app/1172470/", colors: ["#d34746","#7b1f36"]},
    {name: "Overwatch 2", logo: "overwatch-2", url: "https://store.steampowered.com/app/2357570/", colors: ["#647692","#28314a"]},
    {name: "Mobile Legends: Bang Bang (MLBB)", logo: "mlbb", url: "https://www.mobilelegends.com/", colors: ["#243d75","#111427"]},
  ],
  skills: [
    {program: "CLIP STUDIO PAINT", icon: "assets/clipstudio.png", task: "วาดภาพประกอบและออกแบบตัวละคร 2D"},
    {program: "Live2D Cubism", icon: "assets/cubism.png", task: "ทำให้ตัวละครและมาสคอตขยับได้"},
    {program: "Adobe Photoshop", icon: "assets/photoshop.png", task: "ออกแบบแบนเนอร์และรีทัชภาพ"}
  ],
  // เมื่อเพิ่มผลงานจริง ตัวอย่างในหมวดเดียวกันจะถูกซ่อน
  projects: [
    {
      category: "งานปัจจุบัน",
      role: "Junior Marketing Artist",
      company: "บริษัท GAMEINDY จำกัด",
      period: "ปัจจุบัน",
      linkLabel: "ดูผลงานที่ GAMEINDY",
      summary: "ออกแบบแบนเนอร์เกม สื่อโปรโมตนิยายและเทศกาล รวมถึงป้ายบริษัท",
      title: "แบนเนอร์และป้าย · 2025–ปัจจุบัน",
      folder: "assets/banners/",
      photos: [
        {file:"2026/mothers-day.png", alt:"สลาฟ · กิจกรรมแจกคุกกี้วันแม่"},
        {file:"2026/buzzde-songkran.full.webp", alt:"BuzzDe · ภาพโปรโมตเทศกาลสงกรานต์"},
        {file:"2026/buzzde.png", alt:"เปิดรับสมัคร BuzzDe Creator Contest"},
        {file:"2026/vryse.png", alt:"VRYSE · ห้ามเผลอใจ"},
        {file:"2026/the-last-debut.jpg", alt:"The Last Debut · บัตรเชิญร่วมงาน"},
        {file:"2026/wishlist.jpg", alt:"MRO × The Last Debut · Wishlist แจกโชค"},
        {file:"2026/chess.jpg", alt:"หมากรุกสากลบนมือถือ"},
        {file:"2026/battle-pass.png", alt:"สลาฟ · Battle Pass งานเลี้ยงมื้อค่ำ"},
        {file:"2026/dummy-store.png", alt:"ดัมมี่ · โปรพิเศษสำหรับผู้ติดตามเพจ"},
        {file:"2025/buzzde-christmas.full.webp", alt:"BuzzDe · ภาพโปรโมตวันคริสต์มาส"},
        {file:"2025/buzzde-teaser.full.webp", alt:"BuzzDe · ทีเซอร์นางร้ายหลงยุคมาพบจิตแพทย์"},
        {file:"2025/buzzde-announcement.full.webp", alt:"BuzzDe · แบนเนอร์ประกาศสำคัญ"},
        {file:"2025/company-sign.full.webp", alt:"GAMEINDY และ Debuz · ออกแบบป้ายบริษัท"}
      ]
    },
    {
      category: "งานที่เคยทำ",
      role: "Junior Illustrator",
      company: "ANIMAGIC Studio",
      period: "1 ปี",
      linkLabel: "ดูภาพประกอบ",
      summary: "วาดภาพประกอบสำหรับแอนิเมติกโฆษณาสินค้า",
      title: "ภาพประกอบ · 2024–2025",
      folder: "assets/illustrator/",
      photos: [
        {file:"2024/0108_D02.jpg", alt:"แต่งหน้าขนมด้วยราสป์เบอร์รีในครัว"},
        {file:"2024/0109_D03.jpg", alt:"แม่ลูกไลฟ์โชว์เค้กที่ตกแต่งด้วยกัน"},
        {file:"2024/0110_D03.jpg", alt:"สามนักปั่นกลางแดด"},
        {file:"2024/0111_D03.jpg", alt:"หญิงสาวมองเส้นผมที่ร่วงบนฝ่ามือ"},
        {file:"2024/0112_D03.jpg", alt:"หญิงสาวสวมหมวกกันน็อกสีมิ้นต์ริมทะเล"},
        {file:"2024/0122_D01b.jpg", alt:"หญิงสาวผมยาวยกมือทักทาย"},
        {file:"2024/0227_D01.jpg", alt:"ภาพวาดเทียบภาพอ้างอิงของชายหนุ่มในเสื้อฮู้ดสีแดง"},
        {file:"2024/0329_D.png", alt:"ภาพวาดเทียบภาพอ้างอิงของหญิงสาวผมมวยคู่"},
        {file:"2024/1206_D.jpg", alt:"การวางนิ้วและฝ่ามือในท่าต่าง ๆ"},
        {file:"2025/0107_D.jpg", alt:"ตัวละครในชุดขาวดำจากสามมุม"},
        {file:"2025/0108_D.jpg", alt:"ท่าวิ่งของตัวละครในชุดกีฬาสีน้ำเงิน"},
        {file:"2025/0225_D.jpg", alt:"ท่าเท้าเอวและท่าวางมือ"}
      ]
    },
    {
      category: "งานอดิเรก",
      sections: [
        {
          category: "ภาพวาด",
          image: "assets/drawings/28.png",
          title: "ออกแบบตัวละครและภาพประกอบ",
          folder: "assets/drawings/",
          photos: [
            {file:"28.png", group:"Adoptable", alt:"สาวเขาสีเพลิงกับคทา"},
            {file:"29.png", group:"Adoptable", alt:"หนุ่มหูกระต่ายในชุดแดงทอง"},
            {file:"30.png", group:"Adoptable", alt:"ชายผมแดงกับปีกสามสี"},
            {file:"31.png", group:"Adoptable", alt:"หนุ่มผมฟ้าสวมแว่นข้างเดียว"},
            {file:"32.png", group:"Adoptable", alt:"ผ้าคลุมโปร่งกับรัศมีสีทอง"},
            {file:"33.png", group:"Adoptable", alt:"หนุ่มผมทองกับไอศกรีม"},
            {file:"34.png", group:"Adoptable", alt:"Genesis · First Day Light"},
            {file:"37.png", group:"Adoptable", alt:"แวมไพร์ในชุดกระโปรงสีชมพู"},
            {file:"05.jpg", group:"Adoptable", alt:"สาวผมดำกับยันต์กระดาษ"},
            {file:"13.jpg", group:"Adoptable", alt:"ชุดลูกไม้สีขาวกับผีเสื้อสีชมพู"},
            {file:"15.jpg", group:"Adoptable", alt:"สาวผมขาวกับผีเสื้อสีทอง"},
            {file:"chaya.jpg", group:"ภาพประกอบ", alt:"ชายา"},
            {file:"commission.jpg", group:"ภาพประกอบ", alt:"งานคอมมิชชัน · ใต้แสงจันทร์"},
            {file:"bus.webp", group:"พิกเซลอาร์ต", alt:"บัส · ที่ป้ายรถเมล์", still:"bus-still.webp"}
          ]
        },
        {
          category: "Live2D",
          title: "Rayayoi และตัวละครอื่น ๆ",
          folder: "assets/live2d/",
          image: "assets/live2d/expressions.png",
          photos: [
            {file:"intro.png", alt:"Live2D Design · ค้างคาวตาสีชมพู"},
            {file:"concepts.png", alt:"จากแบบร่าง 9 แบบสู่ตัวละครปีกค้างคาว"},
            {file:"rayayoi.png", alt:"Rayayoi · ชุดและปีกค้างคาว"},
            {file:"profile.png", alt:"Rayayoi · แวมไพร์ไทยที่แปลงร่างเป็นค้างคาวได้"},
            {file:"expressions.png", alt:"สีหน้าและท่าทางของ Rayayoi"},
            {file:"characters.png", alt:"ตัวละครชายสามแบบ"},
            {file:"stream.png", alt:"Rayayoi ตอนสตรีม CS2"}
          ]
        },
        {
          category: "นิยาย",
          title: "ชายาขององค์ชายหน้าดำ",
          image: "assets/drawings/chaya.jpg",
          writing: "novel",
          screenshot: "assets/writing/readawrite.png",
          alt: "ปกนิยายชายาขององค์ชายหน้าดำ",
          credit: "ผู้เขียนนิยาย · readAwrite",
          reads: "2.27K",
          tags: ["โรแมนซ์ 18+", "26 ตอน", "จบแล้ว"],
          description: "ศรีมา บุตรสาวของเจ้าพระยามหาเสนาบดี ต้องอภิเษกกับองค์รัชทายาทเพื่อผลประโยชน์ทางการเมือง แต่เมื่อถึงวันพิธี เจ้าบ่าวกลับกลายเป็นองค์ชายนอกสมรสที่ใคร ๆ ต่างรังเกียจ"
        },
        {
          category: "ละคร AI",
          title: "ช่อง MTD.Studio",
          image: "assets/writing/mtd-studio.png",
          writing: "drama",
          screenshot: "assets/writing/mtd-studio.png",
          alt: "หน้าช่อง MTD.Studio และตัวอย่างคลิป Shorts บน YouTube",
          credit: "เขียนเนื้อเรื่องละคร AI ให้ช่อง MTD.Studio บน YouTube"
        }
      ]
    }
  ]
};
