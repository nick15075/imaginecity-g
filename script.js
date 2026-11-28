const $=id=>document.getElementById(id), codes=["DGA","DGD","IGD","AFX","DEN"];
const info={
DGA:{name:"นักรังสรรค์จินตนาการ",district:"ย่านศิลป์: ตรอกจินตนาการ",major:"Digital Arts",story:"ภาพวาดของคุณเติมชีวิตให้เมือง สร้างตัวละคร เรื่องราว และโลกที่คนอื่นอยากเข้าไปอยู่",glyph:"",careers:["Illustrator","Concept Artist","Character Designer","Webtoon / Comic Artist","Storyboard Artist","Background Artist","Art Toy Designer","Sticker / LINE Creator","Children’s Book Illustrator","Visual Development Artist"]},
DGD:{name:"นักสร้างอัตลักษณ์แห่งธานี",district:"ย่านดีไซน์: ถนนเอกลักษณ์",major:"Digital Graphic Design",story:"คุณทำให้เมืองมีหน้าตาและตัวตน เปลี่ยนความคิดให้เป็นภาพที่สื่อสารได้อย่างมีพลัง",glyph:"▧",careers:["Graphic Designer","Brand Identity Designer","Art Director","UI Designer","Packaging Designer","Editorial Designer","Social Media Designer","Motion Graphic Designer","Poster / Key Visual Designer","Creative Director"]},
IGD:{name:"นักสร้างสนามเล่น",district:"ย่านเกม: สนามแห่งการเล่น",major:"Interactive and Game Design",story:"คุณเปลี่ยนไอเดียให้เป็นประสบการณ์ที่ผู้คนได้ลงมือเล่น สำรวจ และค้นพบด้วยตัวเอง",glyph:"⌘",careers:["Game Designer","Level Designer","Game Artist","UI/UX Designer for Games","VR / AR Designer","Game Producer","Narrative Designer","Technical Artist","Playtest Designer","Esports Content Producer"]},
AFX:{name:"ผู้มอบชีวิตแด่ภาพ",district:"ย่านภาพยนตร์: กำแพงแห่งเรื่องราว",major:"Computer Animation and Visual Effects",story:"คุณทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง สร้างภาพเคลื่อนไหวที่มีชีวิตและความรู้สึก",glyph:"◉",careers:["3D Animator","3D Modeler","VFX Artist","Compositor","Rigging Artist","Lighting Artist","Texture Artist","Motion Capture Artist","Layout / Previs Artist","Visual Effects Supervisor"]},
DEN:{name:"ผู้รวมใจให้เป็นหนึ่ง",district:"ย่านบันเทิง: เวทีแห่งตัวตน",major:"Digital Entertainment",story:"คุณทำให้ผู้คนมารวมกัน สร้างประสบการณ์และช่วงเวลาที่ทุกคนมีส่วนร่วมและอยากจดจำ",glyph:"♫",careers:["Content Creator","Event / Show Producer","Streaming Producer","VTuber / Virtual Talent Producer","Entertainment Marketer","Social Media Manager","Video Producer","Community Manager","Scriptwriter","Brand Experience Designer"]}};
const scenes=[
["CHAPTER 01 / THE GREY CITY","ตื่นขึ้นในเมืองไร้สี","แสงสีสุดท้ายในเมืองกำลังดับลงทีละพิกเซล ดวงไฟนำทางดวงเล็กปรากฏขึ้นตรงหน้า “แกนสีของเมืองกำลังหลับใหล…ถ้าเราไม่ปลุกมันก่อนรุ่งเช้า ทุกอย่างอาจกลายเป็นสีเทาตลอดไป”","สิ่งแรกที่คุณทำคือ…","",[["หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง","DGA"],["จัดป้ายที่ตัวอักษรซีดให้อ่านง่ายขึ้น","DGD"],["ถามดวงไฟว่าเมืองนี้มีกติกาอะไร","IGD"],["ลองดันของรอบตัวว่าทำไมทุกอย่างนิ่งสนิท","AFX"],["เรียกคนในเมืองให้มารวมกันที่จัตุรัส","DEN"]]],
["CHAPTER 01 / THE GREY CITY","ของติดตัว","ดวงไฟพาคุณไปยังสถานีเก็บความทรงจำ สิ่งของธรรมดาหลายชิ้นยังมีประกายสีจาง ๆ ซ่อนอยู่ “เลือกสิ่งหนึ่งที่คิดว่าจะช่วยจุดประกายเมืองได้”","คุณเลือกหยิบอะไรติดตัวไป?","",[["สมุดสเก็ตช์ที่วาดได้ไม่รู้จบ","DGA"],["ชุดสกรีนตัวอักษรวิเศษ","DGD"],["ตลับเกมเก่าที่ยังไม่มีใครรู้วิธีเล่น","IGD"],["กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้","AFX"],["ไมโครโฟนที่เสียงดังไปทั่วเมือง","DEN"]]],
["CHAPTER 01 / THE GREY CITY","ทางแยกห้าสาย","แผนที่พิกเซลเก่าค่อย ๆ สว่างขึ้น เผยถนนห้าสายที่มุ่งสู่ย่านต่าง ๆ ของเมือง แต่ละสายยังเก็บเศษสีและความทรงจำไว้ไม่เหมือนกัน","คุณเดินเข้าสายไหนก่อน?","⌁",[["สายที่ผนังเต็มไปด้วยภาพวาด","DGA"],["สายที่เต็มไปด้วยป้ายร้านและโลโก้","DGD"],["สายที่มีเสียงเกมกับแสงไฟหลากสี","IGD"],["สายที่มีเสียงเครื่องฉายหนังและควันเอฟเฟกต์","AFX"],["สายที่มีเสียงเพลงและผู้คน","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","สะพานที่พังครึ่งหนึ่ง","สะพานพิกเซลที่เชื่อมสองฝั่งเมืองแตกหายไปหลายช่อง ชาวเมืองอีกฝั่งติดอยู่ท่ามกลางหมอกสีเทา และเศษสีเล็ก ๆ กำลังลอยหายไปตามสายน้ำ","คุณจะช่วยให้ทุกคนข้ามไปได้อย่างไร?","⌗",[["วาดสะพานขึ้นมาใหม่ด้วยเส้นและสี","DGA"],["ทำป้ายเตือนและป้ายบอกทางอ้อม","DGD"],["ไขกลไกของสะพานให้กลับมาทำงาน","IGD"],["ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเอง","AFX"],["ชวนชาวเมืองมาช่วยซ่อมแล้วจัดงานฉลอง","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","เด็กน้อยร้องไห้","ในตรอกเงียบแห่งหนึ่ง เด็กน้อยกำลังตามหาตัวการ์ตูนที่เคยทำให้ย่านนี้สดใส ตั้งแต่สีเริ่มหายไป แม้แต่ภาพบนกำแพงก็เลือนจางลงทุกวัน","คุณจะช่วยหนูน้อยอย่างไร?","♡",[["วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่","DGA"],["ทำสติกเกอร์ โปสเตอร์ และของที่ระลึก","DGD"],["สร้างเกมเล็ก ๆ ให้เล่นกับตัวการ์ตูน","IGD"],["ทำให้ตัวการ์ตูนมีชีวิต เดินและพูดได้","AFX"],["ชวนเด็ก ๆ มาล้อมวงฟังเรื่องของตัวการ์ตูน","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","ร้านเก่าแก่ที่ใกล้ปิด","ร้านเล็ก ๆ ที่เคยสว่างไสวเหลือเพียงป้ายสีเทา เจ้าของร้านบอกว่าเมื่อผู้คนเริ่มลืมเรื่องราวของที่นี่ สีสันของร้านก็หายไปด้วย","คุณจะช่วยร้านนี้อย่างไร?","⌂",[["วาดภาพให้ร้านมีเอกลักษณ์","DGA"],["ทำแบรนด์ใหม่ตั้งแต่โลโก้ถึงป้ายร้าน","DGD"],["ทำให้การเข้าร้านเหมือนเล่นเกม","IGD"],["ทำคลิปแนะนำร้านที่ดูแล้วขนลุก","AFX"],["จัดงานและช่วยโปรโมตให้คนมาร้าน","DEN"]]],
["CHAPTER 03 / THE GATE OF SKILLS","ด่านทดสอบหน้าประตูหิน","หน้าประตูหินสู่แกนกลางเมือง มีอักษรพิกเซลปรากฏขึ้นทีละตัว “สีจะกลับมาได้ เมื่อมีคนลงมือสร้างสิ่งที่เชื่อในทุกวัน เธอพร้อมฝึกฝนอะไร?”","ทักษะไหนที่คุณอยากฝึกฝนมากที่สุด?","⬡",[["วาดรูปและสังเกตโลกรอบตัว","DGA"],["จัดองค์ประกอบ สี และตัวอักษร","DGD"],["คิดเป็นระบบ เป็นขั้นเป็นตอน","IGD"],["ทำให้ภาพเคลื่อนไหวและดูสมจริง","AFX"],["พูด เล่าเรื่อง และประสานคน","DEN"]]],
["CHAPTER 04 / THE CREATIVE CREW","เจอเพื่อนสี่คน","ที่ลานน้ำพุซึ่งหยุดนิ่ง คุณพบผู้เดินทางอีกสี่คน พวกเขาถือเศษสีคนละเฉดและต่างมีวิธีช่วยเมืองในแบบของตัวเอง","คุณเลือกเป็นคนที่…","",[["ช่วยวาดภาพให้ทุกคนเห็นตรงกัน","DGA"],["ทำไกด์ให้ทุกอย่างลงตัวและเป็นระเบียบ","DGD"],["คิดวิธีให้ทุกคนทำงานด้วยกันอย่างสนุก","IGD"],["ทำตัวอย่างสั้น ๆ ให้เห็นภาพแผน","AFX"],["เป็นคนกลางที่ทำให้ทุกคนอยากไปต่อ","DEN"]]],
["CHAPTER 04 / THE CREATIVE CREW","เพื่อนเห็นไม่ตรงกัน","แผนที่ของทีมกะพริบสลับเส้นทาง ความเห็นที่แตกต่างทำให้แผนที่รวน แต่บางทีความต่างเหล่านั้นอาจประกอบเป็นเส้นทางใหม่ได้","คุณจะจัดการสถานการณ์นี้อย่างไร?","⇄",[["วาดแผนที่ให้เห็นว่าแต่ละทางไปไหน","DGA"],["ทำตารางเปรียบเทียบให้ตัดสินใจง่าย","DGD"],["ลองไปทั้งสองทางแล้วดูผลลัพธ์","IGD"],["ทำภาพจำลองปลายทางของแต่ละทาง","AFX"],["ฟังทุกคนแล้วหาจุดที่ยอมรับร่วมกัน","DEN"]]],
["CHAPTER 05 / THE LAST NIGHT","ขึ้นเวที","ค่ำคืนสุดท้ายมาถึง แสงพิกเซลจากทุกย่านไหลมารวมกันที่จัตุรัสกลางเมือง เหลือเพียงเวทีว่างเปล่าที่รอผลงานชิ้นสุดท้ายเพื่อปลุกแกนสี","ไฮไลต์ที่คุณอยากมอบให้ทั้งเมืองคือ…","",[["ภาพวาดขนาดยักษ์ที่คนทั้งเมืองมอง","DGA"],["ภาพลักษณ์ใหม่ของเมืองที่มีสไตล์เดียวกัน","DGD"],["เกมที่คนทั้งเมืองเล่นพร้อมกัน","IGD"],["โชว์ภาพเคลื่อนไหวและเอฟเฟกต์","AFX"],["การแสดงสดที่ทุกคนมีส่วนร่วม","DEN"]]],
["CHAPTER 05 / THE LAST NIGHT","สีกลับมาแล้ว","แสงจากผลงานของทุกคนเริ่มเชื่อมต่อกันเป็นสายพิกเซล แกนสีค่อย ๆ สว่างขึ้นทั่วเมือง และชาวเมืองหันมาถามว่าคุณอยากทิ้งร่องรอยแบบไหนไว้ที่นี่","คุณอยากให้พวกเขาจำคุณว่าเป็นใคร?","☼",[["คนที่ให้กำเนิดตัวละครที่ทุกคนรัก","DGA"],["คนที่ทำให้เมืองดูดีและมีเอกลักษณ์","DGD"],["คนที่สร้างโลกให้ทุกคนเข้ามาเล่น","IGD"],["คนที่ทำให้สิ่งที่เป็นไปไม่ได้เป็นจริง","AFX"],["คนที่ทำให้ทุกคนมารวมกันได้","DEN"]]]];
const districtJobs={DGA:[["สร้างตัวละครให้โลกจำได้","Character Designer"],["วาดโลกและฉากหลัง","Concept Artist / Background Artist"],["เล่าเรื่องด้วยภาพหลายช่อง","Webtoon / Comic / Storyboard Artist"],["ทำภาพวาดเป็นสินค้าหรือของสะสม","Illustrator / Art Toy / Sticker Creator"]],DGD:[["ป้ายและโลโก้","Brand Identity Designer"],["หน้าจอแอปและเว็บไซต์","UI Designer"],["กล่องและแพ็กเกจ","Packaging Designer"],["โปสเตอร์ใหญ่กลางเมือง","Art Director / Key Visual Designer"]],IGD:[["คิดกติกาและระบบเกม","Game Designer / Level Designer"],["ออกแบบฉากและตัวละคร","Game Artist"],["สร้างโลกเสมือน","VR / AR Designer"],["ดูแลทีมสร้างเกม","Game Producer"]],AFX:[["ตัวละครขยับเหมือนมีชีวิต","3D Animator / Rigging Artist"],["ปั้นโมเดลและตัวละคร","3D Modeler / Texture Artist"],["ฉากระเบิด ไฟ น้ำ ควัน","VFX Artist"],["รวมชั้นภาพให้เหมือนถ่ายจริง","Compositor"]],DEN:[["คิดรายการและคอนเทนต์","Content Creator / Scriptwriter"],["จัดงานและประสบการณ์","Event / Show Producer"],["ดูแลตัวตนเสมือนและสตรีมเมอร์","Virtual Talent / Streaming Producer"],["สร้างชุมชนแฟนคลับ","Entertainment Marketer / Community Manager"]]};
const mixed={"DGA-DGD":"นักออกแบบที่เล่าเรื่องด้วยภาพวาด","AFX-DGD":"นักออกแบบที่ทำให้ภาพขยับ","DGD-IGD":"นักออกแบบประสบการณ์","DEN-DGD":"นักออกแบบที่เล่าเรื่องเก่ง","AFX-DGA":"นักวาดที่ทำให้ภาพมีชีวิต","DGA-IGD":"นักวาดโลกของเกม","DGA-DEN":"ครีเอเตอร์สายวาด","AFX-IGD":"นักสร้างโลกเสมือนจริง","AFX-DEN":"นักเล่าเรื่องด้วยภาพยนตร์","DEN-IGD":"นักสร้างสนามเล่นให้คนมารวมกัน"};
let answers=[],answerColors=[],idx=0,scores={},district=[],districtCareer={},selectedDistrictCode=null; const coolPalette=["#b9e3e8","#a9d2e8","#b9c9ee","#c9c4ec","#b7d9d2","#9fc8d8","#d0dff0","#b5d5e2","#c3d7ed","#b6c7df"];
function resetScores(){scores=Object.fromEntries(codes.map(c=>[c,0]));answers.forEach(c=>{if(c)scores[c]++})}
function rank(){return [...codes].sort((a,b)=>scores[b]-scores[a]||codes.indexOf(a)-codes.indexOf(b))}
function show(id){
 const pages=[...document.querySelectorAll(".page")],next=$(id),current=pages.find(p=>p.classList.contains("active"));
 if(current===next){scrollTo({top:0,behavior:"smooth"});return}
 const curtain=document.getElementById("pixelCurtain");
 if(curtain){const styles=["wipe","wipe-left","wipe-right","wipe-grid"];curtain.classList.remove(...styles);curtain.dataset.mode=styles[Math.floor(Math.random()*styles.length)];void curtain.offsetWidth;curtain.classList.add(curtain.dataset.mode)}
 if(current){current.classList.remove("active");current.classList.add("page-out");setTimeout(()=>current.classList.remove("page-out"),300)}
 next.classList.remove("active");void next.offsetWidth;next.classList.add("active","page-in");setTimeout(()=>next.classList.remove("page-in"),520);
 const flash=document.getElementById("sceneFlash");if(flash){flash.classList.remove("flash");void flash.offsetWidth;flash.classList.add("flash");setTimeout(()=>flash.classList.remove("flash"),220)}
 scrollTo({top:0,behavior:"smooth"});
}
const chapterCards={
  1:{title:"ตื่นขึ้นในเมืองไร้สี",copy:"เมืองทั้งเมืองเหลือเพียงเฉดสีเทา มีเพียงคุณ—ผู้หลุดเข้ามาจากโลกภายนอก—ที่ยังมีสี ดวงไฟนำทางจึงขอให้คุณช่วยเริ่มแต้มสีคืนให้เมือง",button:"เริ่มบทที่ 1 ↗"},
  2:{title:"ปัญหาของชาวเมือง",copy:"ยิ่งเดินลึกเข้าไป คุณยิ่งเห็นว่าความทรงจำและเรื่องราวของผู้คนกำลังเลือนหาย ทดลองช่วยพวกเขาด้วยสีและความคิดสร้างสรรค์ของคุณ",button:"เข้าสู่บทที่ 2 ↗"},
  3:{title:"ย่านของเธอ",copy:"แผนที่พิกเซลเผยห้าย่านที่รอรับสีจากผู้มาเยือน เลือกพื้นที่ที่ดึงดูดคุณและค้นหาว่าคุณอยากสร้างสรรค์ในรูปแบบใด",button:"สำรวจย่านของฉัน ↗"},
  4:{title:"เพื่อนร่วมทาง",copy:"เมื่อประตูเปิด คุณพบชาวเมืองที่เริ่มกลับมามีความหวัง พวกเขาอยากรู้ว่าสีและวิธีคิดของคุณจะช่วยสร้างสิ่งใดได้บ้าง",button:"พบเพื่อนร่วมทาง ↗"},
  5:{title:"คืนเทศกาล",copy:"แสงจากทุกย่านกำลังมุ่งสู่จัตุรัส ผลงานสุดท้ายจากตัวคุณจะเป็นประกายที่เชื่อมสีให้เมืองทั้งเมือง",button:"ก้าวสู่คืนเทศกาล ↗"},
  6:{title:"เมืองกลับมามีสีสัน",copy:"สีที่คุณแต้มไว้เชื่อมต่อกันจนเมืองกลับมาสว่าง ก่อนเดินทางกลับโลกเดิม มาดูกันว่าสีสันและการตัดสินใจของคุณเผยเส้นทางสร้างสรรค์แบบไหน",button:"ดูผลลัพธ์ของฉัน ↗"}
};
let gateAction=null;
function showChapterGate(chapter,action){
  updateCityProgress(answers.filter(Boolean).length);
  const data=chapterCards[chapter];
  $("gateKicker").textContent=chapter===6?"IMAGINE CITY / THE REVEAL":"IMAGINE CITY / CHAPTER TRANSITION";
  $("gateNumber").textContent=chapter===6?"JOURNEY COMPLETE":`CHAPTER ${String(chapter).padStart(2,"0")} / 05`;
  $("gateTitle").textContent=data.title;
  $("gateCopy").textContent=data.copy;
  $("gateContinue").textContent=data.button;
  $("gateProgress").innerHTML=[1,2,3,4,5].map(n=>`<i class="${n<=Math.min(chapter,5)?"done":""}"></i>`).join("");
  gateAction=action;
  show("chapterGate");
}
$("gateContinue").onclick=()=>{if(gateAction){const action=gateAction;gateAction=null;action()}};

function cityIllustration(){
 // ใช้ภาพเมืองต้นฉบับโดยตรง ไม่ครอปหรือแก้ไขพิกเซลของไฟล์ภาพ
 return `<div class="city-art" role="img" aria-label="เมือง Imagine City ค่อย ๆ กลับมามีสีสัน"><img class="city-gray" src="city-background.png" alt="" draggable="false"><img class="city-color" src="city-background.png" alt="" draggable="false"></div>`;
}
function updateCityProgress(progress){
 const completed=Math.max(0,Math.min(11,Number(progress)||0));
 const raw=completed/11;
 // Color restoration deliberately starts slowly and reaches full saturation only on the final answer.
 const amount=raw===1?1:(0.18*raw+0.82*raw*raw);
 const reveal=completed===0?0:Math.min(155,Math.round(amount*155));
 document.body.style.setProperty("--restore",`${reveal}%`);
 document.body.setAttribute("aria-label",`Imagine City คืนสีสันแล้ว ${Math.round(amount*100)} เปอร์เซ็นต์`);
 const quiz=$("quiz");
 if(quiz){
   quiz.style.setProperty("--restore",`${reveal}%`);
   quiz.setAttribute("aria-label",`เมือง Imagine City ฟื้นคืนสีสันแล้ว ${Math.round(amount*100)} เปอร์เซ็นต์`);
 }
 const gate=$("chapterGate");
 if(gate)gate.style.setProperty("--restore",`${reveal}%`);
 document.body.style.setProperty("--restore-opacity",amount.toFixed(3));
 document.body.style.setProperty("--glitch-strength",(1-amount).toFixed(3));
 document.body.style.setProperty("--glitch-progress",`${Math.round((1-amount)*100)}%`);
 const colorLayer=$("colorRestoreBg");
 if(colorLayer) colorLayer.style.setProperty("--reveal",`${Math.max(0,Math.min(100,amount*100))}%`);
 const art=$("symbol")?.querySelector(".city-art");
 if(art){
   art.style.setProperty("--color-opacity",amount.toFixed(3));
   art.classList.toggle("is-restored",completed>=11);
 }
}
// Ending visuals are symbolic creative objects, not characters.
const endingVisuals={
 DGA:`<svg viewBox="0 0 320 320" role="img" aria-label="ไอคอนงานวาด"><circle cx="160" cy="160" r="112" fill="#f5d9a5" stroke="#243449" stroke-width="8"/><path d="M105 205l18-55 94-94 42 42-94 94-60 18z" fill="#91d8cd" stroke="#243449" stroke-width="8" stroke-linejoin="round"/><path d="M123 150l42 42M217 56l42 42" stroke="#243449" stroke-width="8"/><path d="M105 205l-8 30 30-8" fill="#f4f2ed" stroke="#243449" stroke-width="7"/></svg>`,
 DGD:`<svg viewBox="0 0 320 320" role="img" aria-label="ไอคอนกราฟิก"><circle cx="160" cy="160" r="112" fill="#c6dce8" stroke="#243449" stroke-width="8"/><rect x="90" y="90" width="85" height="85" rx="8" fill="#f2b36f" stroke="#243449" stroke-width="7"/><circle cx="205" cy="125" r="42" fill="#91d8cd" stroke="#243449" stroke-width="7"/><path d="M90 205h140M90 230h100" stroke="#243449" stroke-width="12" stroke-linecap="round"/><path d="M205 180l30 30-30 30-30-30z" fill="#a8a7e7" stroke="#243449" stroke-width="6"/></svg>`,
 IGD:`<svg viewBox="0 0 320 320" role="img" aria-label="ไอคอนเกม"><circle cx="160" cy="160" r="112" fill="#b8d8ef" stroke="#243449" stroke-width="8"/><path d="M90 145c-25 0-38 24-42 50-5 34 15 48 34 38l36-28h76l36 28c19 10 39-4 34-38-4-26-17-50-42-50z" fill="#f4f2ed" stroke="#243449" stroke-width="8"/><path d="M105 170v38m-19-19h38" stroke="#243449" stroke-width="10" stroke-linecap="round"/><circle cx="208" cy="178" r="9" fill="#f2b36f"/><circle cx="228" cy="196" r="9" fill="#a8a7e7"/></svg>`,
 AFX:`<svg viewBox="0 0 320 320" role="img" aria-label="ไอคอนแอนิเมชันและเอฟเฟกต์"><circle cx="160" cy="160" r="112" fill="#d2c8ed" stroke="#243449" stroke-width="8"/><path d="M160 75l72 42v86l-72 42-72-42v-86z" fill="#91d8cd" stroke="#243449" stroke-width="8"/><path d="M160 75v85l72-43M160 160l-72-43M160 160v85" stroke="#243449" stroke-width="7"/><path d="M55 70l25 25m185-25l-25 25M55 250l25-25m185 25l-25-25" stroke="#f2b36f" stroke-width="12" stroke-linecap="round"/></svg>`,
 DEN:`<svg viewBox="0 0 320 320" role="img" aria-label="ไอคอนความบันเทิง"><circle cx="160" cy="160" r="112" fill="#f5c36d" stroke="#243449" stroke-width="8"/><path d="M105 125a55 55 0 0 1 110 0v30a55 55 0 0 1-110 0z" fill="#a8a7e7" stroke="#243449" stroke-width="8"/><path d="M160 180v65m-35 0h70" stroke="#243449" stroke-width="10" stroke-linecap="round"/><path d="M75 95l20 15m150-15l-20 15M75 225l20-15m150 15l-20-15" stroke="#91d8cd" stroke-width="10" stroke-linecap="round"/></svg>`
};
function renderEndingArt(codesToShow){
 const unique=[...new Set(codesToShow)];
 const html=unique.map(c=>`<div class="ending-visual ending-${c.toLowerCase()}" aria-label="ภาพสัญลักษณ์ตอนจบ ${info[c].name}"><img src="ending-${c.toLowerCase()}.png" alt="ไอคอน ${c}"/><span>${c}</span></div>`).join("");
 $("rsymbol").innerHTML=html;
 $("finaleArt").innerHTML=html;
 $("finaleArt").setAttribute("aria-label","ภาพสัญลักษณ์บทสรุป Imagine City");
}

function ensureColorBackground(){
 let layer=$("colorRestoreBg");
 if(!layer){
   layer=document.createElement("div");
   layer.id="colorRestoreBg";
   layer.setAttribute("aria-hidden","true");
   const img=document.createElement("img");
   img.src="city-background-colorized.png";
   img.alt="";
   layer.append(img);
   document.body.prepend(layer);
 }
 return layer;
}
function addBackgroundColor(){
 const layer=ensureColorBackground();
 layer.style.setProperty("--reveal",`${Math.max(0,Math.min(100,Math.pow((answers.filter(Boolean).length+1)/11,1.65)*100))}%`);
}
function resetBackgroundColors(){
 const layer=ensureColorBackground();
 layer.style.setProperty("--reveal","0%");
}
function render(){document.body.style.setProperty("--answer-color-progress",`${Math.round(answers.filter(Boolean).length/11*100)}%`);let s=scenes[idx];$("chapter").textContent=s[0];$("title").textContent=s[1];$("desc").textContent=s[2];$("question").textContent=s[3];if(!$("symbol").querySelector(".city-art"))$("symbol").innerHTML=cityIllustration();updateCityProgress(answers.filter(Boolean).length);$("num").textContent=String(idx+1).padStart(2,"0");$("bar").style.width=(idx+1)/11*100+"%";$("back").disabled=idx===0;$("options").innerHTML="";[...s[5]].sort(()=>Math.random()-.5).forEach((o,i)=>{let b=document.createElement("button");b.className="option";b.innerHTML=`<span class="letter">${"ABCDE"[i]}</span>${o[0]}`;b.onclick=()=>{if(b.disabled)return;document.querySelectorAll("#options .option").forEach(x=>x.disabled=true);const color=coolPalette[Math.floor(Math.random()*coolPalette.length)];b.classList.add("picked");setTimeout(()=>answer(o[1],color),220)};$("options").append(b)});show("quiz");updateCityProgress(answers.filter(Boolean).length)}
function advanceAfterAnswer(){
 resetScores();
 if(idx===2){idx++;showChapterGate(2,()=>render());return;}
 if(idx===5){idx++;showChapterGate(3,()=>renderDistrict());return;}
 if(idx===6){idx++;showChapterGate(4,()=>render());return;}
 if(idx===8){idx++;showChapterGate(5,()=>render());return;}
 if(idx===10){showChapterGate(6,()=>result());return;}
 idx++;render();
}
function answer(code,color){
 answers[idx]=code;
 answerColors[idx]=color||answerColors[idx]||coolPalette[Math.floor(Math.random()*coolPalette.length)];
 addBackgroundColor(answerColors[idx]);
 advanceAfterAnswer();
}
function renderDistrict(){
 updateCityProgress(answers.filter(Boolean).length);
 resetScores();
 const r=rank();
 district=[r[0]];
 if(scores[r[0]]-scores[r[1]]<=1)district.push(r[1]);
 districtCareer={};
 selectedDistrictCode=null;
 $("districts").innerHTML=district.map((c,i)=>`<button type="button" class="district-option ${i===0?"primary":""}" data-code="${c}"><span class="district-kicker">${i===0?"ตัวเลือกที่ 1":"ตัวเลือกที่ 2"}</span><strong>${i===0?"เลือกกลุ่มตัวเลือก A":"เลือกกลุ่มตัวเลือก B"}</strong><span class="district-hint">กดเพื่อดูตัวเลือกด้านใน 4 แบบ</span></button>`).join("");
 $("jobpanel").hidden=true;
 $("jobpanel").innerHTML="";
 document.querySelectorAll(".district-option").forEach(b=>b.onclick=()=>{
   selectedDistrictCode=b.dataset.code;
   districtCareer={};
   document.querySelectorAll(".district-option").forEach(x=>x.classList.toggle("selected",x===b));
   const jobs=districtJobs[selectedDistrictCode];
   $("jobpanel").hidden=false;
   $("jobpanel").innerHTML=`<p class="eyebrow">CHOOSE ONE OPTION</p><h3>เลือกสิ่งที่คุณสนใจมากที่สุด</h3><div class="jobchoices">${jobs.map((job,j)=>`<button type="button" class="jobpick" data-job="${j}"><span>${"ABCD"[j]}</span>${job[0]}</button>`).join("")}</div>`;
   document.querySelectorAll(".jobpick").forEach(x=>x.onclick=()=>{
     districtCareer[selectedDistrictCode]=Number(x.dataset.job);
     document.querySelectorAll(".jobpick").forEach(y=>y.classList.toggle("selected",y===x));
     $("continue").disabled=false;
   });
   $("continue").disabled=true;
 });
 $("continue").disabled=true;
 show("district");
}
function result(){resetScores();let r=rank(),top=r[0],second=r[1];if(scores[top]===scores[second]){top=answers[10]||top;second=r.find(c=>c!==top)}let pair=[top,second].sort(),isMixed=scores[r[0]]-scores[r[1]]<=1,chosen=isMixed?pair:[top];let primary=info[top];renderEndingArt(chosen);$("rname").textContent=isMixed?(mixed[pair.join("-")]||primary.name):primary.name;$("story").textContent=isMixed?`คุณมีความโดดเด่นจากสองโลกสร้างสรรค์ ทั้ง ${info[pair[0]].name} และ ${info[pair[1]].name} เป็นการผสมผสานทักษะที่ต่อยอดได้หลากหลาย`:primary.story;$("major").textContent=chosen.map(c=>info[c].major).join(" + ");let chosenDistrict=selectedDistrictCode||district[0]||top;let job=(districtJobs[chosenDistrict]||districtJobs[top])[districtCareer[chosenDistrict]??0][1];$("careers").innerHTML=[job,...chosen.flatMap(c=>info[c].careers)].filter((x,i,a)=>a.indexOf(x)===i).slice(0,9).map(x=>`<span>${x}</span>`).join("");$("scorebars").innerHTML=codes.map(c=>`<div class="scoreline"><b>${c}</b><div class="track"><i style="width:${scores[c]/11*100}%;background:${({DGA:"#9fc6df",DGD:"#80c9c4",IGD:"#a9bce0",AFX:"#8eb8ca",DEN:"#a8a9d1"})[c]}"></i></div><span>${scores[c]}</span></div>`).join("");show("result")}
$("start").onclick=()=>show("welcome");$("welcomeNext").onclick=()=>{answers=[];answerColors=[];idx=0;resetBackgroundColors();updateCityProgress(0);showChapterGate(1,()=>render())};$("back").onclick=()=>{if(idx>0){idx--;render()}};$("skip").onclick=()=>{answers[idx]=null;advanceAfterAnswer()};$("continue").onclick=()=>{if(!selectedDistrictCode||districtCareer[selectedDistrictCode]===undefined){alert("เลือกหนึ่งใน 4 ตัวเลือกก่อนเดินทางต่อ");return}render()};$("toform").onclick=()=>show("formpage");$("formback").onclick=()=>show("result");
const factorList=["ค่าเทอม","ทุนการศึกษา","ชื่อเสียงมหาวิทยาลัย","อาชีพหลังเรียนจบ","ผลงานของรุ่นพี่","การเดินทาง","ความชอบของตัวเอง","ผู้ปกครองสนับสนุน"],expList=["วาดรูป","ออกแบบ","ตัดต่อวิดีโอ","ทำเกม","จัดกิจกรรม","ถ่ายคอนเทนต์","ยังไม่เคยเลย"];
function checks(id,arr,name,max=99){$(id).innerHTML=arr.map(x=>`<label><input type="checkbox" name="${name}" value="${x}">${x}</label>`).join("");$(id).querySelectorAll("input").forEach(el=>el.onchange=()=>{if($(id).querySelectorAll("input:checked").length>max)el.checked=false})}
checks("factors",factorList,"factor",2);checks("experiences",expList,"experience");
$("profile").onsubmit=e=>{e.preventDefault();$("ticketname").textContent=$("rname").textContent;$("ticketmajor").textContent=$("major").textContent;show("finale")};$("restart").onclick=()=>{answers=[];answerColors=[];idx=0;resetBackgroundColors();district=[];districtCareer={};selectedDistrictCode=null;resetScores();updateCityProgress(0);show("intro")};
// Pixel arcade interaction layer: tap particles, button press feedback and progress pulses
(()=>{const curtain=document.createElement('div');curtain.id='pixelCurtain';curtain.setAttribute('aria-hidden','true');document.body.append(curtain);
const colors=['#4ce7ff','#59f0d0','#ff77c8','#ffe66d','#a8baff'];
function burst(x,y){for(let i=0;i<8;i++){const p=document.createElement('i');p.className='pixel-pop';p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--dx',(Math.round(Math.random()*100-50))+'px');p.style.setProperty('--dy',(Math.round(Math.random()*-90-10))+'px');p.style.background=colors[Math.floor(Math.random()*colors.length)];document.body.append(p);setTimeout(()=>p.remove(),650)}}
document.addEventListener('pointerdown',e=>{if(e.target.closest('button,.jobpick,.district-option,.checks label')&&!e.target.closest('.option'))burst(e.clientX,e.clientY)});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled){b.classList.remove('pixel-press');void b.offsetWidth;b.classList.add('pixel-press');setTimeout(()=>b.classList.remove('pixel-press'),180)}});})();

// Enhanced arcade effects: varied wipes, scene flash, option pulse and hover pixel sparks
(()=>{const flash=document.createElement('div');flash.id='sceneFlash';flash.setAttribute('aria-hidden','true');document.body.append(flash);
const colors=['#4ce7ff','#59f0d0','#ff77c8','#ffe66d','#a8baff','#ffffff'];
function burst(x,y,count=12){for(let i=0;i<count;i++){const p=document.createElement('i');p.className='pixel-pop pixel-pop-extra';p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--dx',(Math.round(Math.random()*150-75))+'px');p.style.setProperty('--dy',(Math.round(Math.random()*-125-15))+'px');p.style.setProperty('--rot',(Math.round(Math.random()*360))+'deg');p.style.background=colors[Math.floor(Math.random()*colors.length)];document.body.append(p);setTimeout(()=>p.remove(),850)}}
function paintSplash(x,y,count=30){for(let i=0;i<count;i++){const p=document.createElement('i');p.className='paint-pixel';p.style.left=x+'px';p.style.top=y+'px';const a=Math.random()*Math.PI*2,dist=35+Math.random()*115;p.style.setProperty('--dx',Math.round(Math.cos(a)*dist)+'px');p.style.setProperty('--dy',Math.round(Math.sin(a)*dist)+'px');p.style.setProperty('--rot',(Math.random()*360|0)+'deg');p.style.setProperty('--scale',(0.65+Math.random()*1.1).toFixed(2));p.style.background=colors[Math.floor(Math.random()*colors.length)];document.body.append(p);setTimeout(()=>p.remove(),900)}}
document.addEventListener('click',e=>{const opt=e.target.closest('.option,.jobpick,.district-option,.checks label');if(opt){opt.classList.remove('arcade-hit');void opt.offsetWidth;opt.classList.add('arcade-hit');setTimeout(()=>opt.classList.remove('arcade-hit'),400);const r=opt.getBoundingClientRect();paintSplash(r.left+r.width/2,r.top+r.height/2,30)}});
document.addEventListener('pointerover',e=>{const el=e.target.closest('button,.option,.jobpick,.district-option');if(el&&!el.dataset.hovered){el.dataset.hovered='1';const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+6,3)}});})();

// Outsider glitch residue: artifacts fade as the player synchronizes with Imagine City.
(()=>{if(document.getElementById("outsiderGlitch"))return;const g=document.createElement("div");g.id="outsiderGlitch";g.setAttribute("aria-hidden","true");document.body.append(g);})();
