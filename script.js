/* ===== 1) ตั้งค่า (แก้ตรงนี้) ===== */
const CONFIG = { GOOGLE_FORM_URL: '' }; // ใส่ลิงก์ Google Form แล้วปุ่มสมัครจะเปิดลิงก์ทันที
const K = ['DGA', 'DGD', 'IGD', 'AFX', 'DEN']; // ลำดับตัวเลือกในข้อมูลทุกฉาก

/* ===== 2) ข้อมูลสาขา / มาสคอต / อาชีพ ===== */
const D = {
  DGA: {
    n: 'Digital Arts', m: 'raccoon', nick: 'PIX', tag: 'The Little Art Soul', say: 'Every Color Tells A Story', t: 'นักรังสรรค์จินตนาการ',
    q: 'ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า "นี่แหละโลกที่เราเคยฝันถึง"',
    dist: 'ย่านศิลป์: ตรอกจินตนาการ', ask: 'ศิลปินสูงวัยยื่นขวดสีวิเศษให้ แล้วถามว่า "เธออยากเป็นคนแบบไหนในเมืองนี้"',
    c: 'Illustrator,Concept Artist,Character Designer,Webtoon / Comic Artist,Storyboard Artist,Background Artist,Art Toy Designer,Sticker / LINE Creator,Children\'s Book Illustrator,Visual Development Artist'.split(','),
    p: [['สร้างตัวละครให้ทั้งโลกจำได้', 'Character Designer'], ['วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต', 'Concept Artist'], ['เล่าเรื่องด้วยภาพหลายช่อง', 'Webtoon / Comic Artist'], ['ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม', 'Illustrator']]
  },
  DGD: {
    n: 'Digital Graphic Design', m: 'fox', nick: 'GRAPH', tag: 'The Visual Thinker', say: 'Design is Everywhere', t: 'นักสร้างอัตลักษณ์แห่งธานี',
    q: 'ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน',
    dist: 'ย่านดีไซน์: ถนนเอกลักษณ์', ask: 'นักออกแบบยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า แล้วถามว่า "ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน"',
    c: 'Graphic Designer,Brand Identity Designer,Art Director,UI Designer,Packaging Designer,Editorial Designer,Social Media Designer,Motion Graphic Designer,Poster / Key Visual Designer,Creative Director'.split(','),
    p: [['ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน', 'Brand Identity Designer'], ['หน้าจอแอปและเว็บไซต์ของเมือง', 'UI Designer'], ['กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บ', 'Packaging Designer'], ['โปสเตอร์ใหญ่กลางเมืองที่คนต้องหันมอง', 'Art Director']]
  },
  IGD: {
    n: 'Interactive and Game Design', m: 'monkey', nick: 'JONH', tag: 'The Playful Creator', say: 'Create Worlds, Make Memories', t: 'นักสร้างเป้าหมายแห่งเกม',
    q: 'ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ',
    dist: 'ย่านเกม: สนามแห่งการเล่น', ask: 'หัวหน้าสนามเกมเดินมาหา แล้วถามว่า "เกมของเธอจะเริ่มจากอะไร"',
    c: 'Game Designer,Level Designer,Game Artist,UI/UX Designer for Games,VR / AR Designer,Game Producer,Narrative Designer,Technical Artist,Playtest Designer,Esports Content Producer'.split(','),
    p: [['คิดกติกาและระบบให้คนเล่นติดใจ', 'Game Designer'], ['ออกแบบฉากและตัวละครในเกม', 'Game Artist'], ['สร้างโลกเสมือนที่เดินเข้าไปได้จริง', 'VR / AR Designer'], ['ดูแลทีมให้เกมไปถึงมือผู้เล่น', 'Game Producer']]
  },
  AFX: {
    n: 'Computer Animation and Visual Effects', m: 'rabbit', nick: 'FLIP', tag: 'The Motion Maker', say: 'Every Frame Tells a Story', t: 'ผู้มอบชีวิตแด่ภาพ',
    q: 'ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว',
    dist: 'ย่านภาพยนตร์: กำแพงแห่งเรื่องราว', ask: 'ผู้กำกับลึกลับยื่นสคริปต์มาให้ แล้วถามว่า "เธออยากคุมฉากไหนของหนังเรื่องนี้"',
    c: '3D Animator,3D Modeler,VFX Artist,Compositor,Rigging Artist,Lighting Artist,Texture Artist,Motion Capture Artist,Layout / Previs Artist,Visual Effects Supervisor'.split(','),
    p: [['ตัวละครที่ขยับเหมือนมีชีวิตจริง', '3D Animator'], ['ของและตัวละครที่ปั้นจากความว่างเปล่า', '3D Modeler'], ['ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนตกใจ', 'VFX Artist'], ['รวมทุกชั้นภาพให้เหมือนถ่ายจริงชิ้นเดียว', 'Compositor']]
  },
  DEN: {
    n: 'Digital Entertainment', m: 'capy', nick: 'KAPI', tag: 'The Chill Creator', say: 'Create Entertainment that Connects People', t: 'ผู้รวมใจให้เป็นหนึ่ง',
    q: 'เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน',
    dist: 'ย่านบันเทิง: เวทีแห่งตัวตน', ask: 'พิธีกรประจำเมืองยื่นไมค์มาให้ แล้วถามว่า "บทบาทไหนทำให้เธอใจเต้นแรงที่สุด"',
    c: 'Content Creator,Event / Show Producer,Streaming Producer,VTuber / Virtual Talent Producer,Entertainment Marketer,Social Media Manager,Video Producer,Community Manager,Scriptwriter,Brand Experience Designer'.split(','),
    p: [['คิดรายการและคอนเทนต์ที่ทุกคนรอดู', 'Content Creator'], ['จัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน', 'Event / Show Producer'], ['เบื้องหลังตัวตนเสมือนและสตรีมเมอร์', 'Streaming Producer'], ['ทำให้ชุมชนแฟนคลับเติบโต', 'Community Manager']]
  }
};
// ชื่อผลลัพธ์ผสม (ปรับได้)
const HY = {
  'DGD+DGA': 'นักออกแบบที่เล่าเรื่องด้วยภาพวาด', 'DGD+AFX': 'นักออกแบบที่ทำให้ภาพขยับ', 'DGD+IGD': 'นักออกแบบประสบการณ์', 'DGD+DEN': 'นักออกแบบที่เล่าเรื่องเก่ง',
  'DGA+AFX': 'นักวาดที่ทำให้ภาพมีชีวิต', 'DGA+IGD': 'นักวาดโลกของเกม', 'DGA+DEN': 'ครีเอเตอร์สายวาด', 'AFX+IGD': 'นักสร้างโลกเสมือนจริง', 'AFX+DEN': 'นักเล่าเรื่องด้วยภาพยนตร์', 'IGD+DEN': 'นักสร้างสนามเล่นให้คนมารวมกัน'
};

/* ===== 3) ฉากทั้งหมด [id, รูป, บท, คำถาม, ตัวเลือกตามลำดับ DGA,DGD,IGD,AFX,DEN, บทนำ] ===== */
const CH = ['บทที่ 1 ตื่นขึ้นในเมืองไร้สี', 'บทที่ 2 ปัญหาของชาวเมือง', 'บทที่ 3 ย่านของเธอ', 'ด่านประตูหินผา', 'บทที่ 4 เพื่อนร่วมทาง', 'บทที่ 5 คืนเทศกาล'];
const NAR = ['ทุกอย่างรอบตัวเธอเป็นสีเทา แต่มือของเธอยังขยับได้ และยังมีอะไรให้ทำอีกเยอะ', 'เดินไปได้ไม่กี่ก้าว เธอก็เจอคนที่ต้องการความช่วยเหลือทุกมุมถนน', 'ดวงไฟพาเธอเดินเข้าไปในย่านที่ใกล้ตัวเธอที่สุด เมืองกำลังเริ่มมีสีแล้ว...', '', 'ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว', 'ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่'];
const S = [
  ['1.1', 1, 0, 'ดวงไฟลอยมากระซิบว่า "เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย" สิ่งแรกที่เธอทำคือ…', ['หยิบชอล์กลงสีกำแพง', 'จัดป้ายที่ซีดให้อ่านง่ายขึ้น', 'ถามดวงไฟว่าเมืองนี้มีกติกาอะไร', 'ลองดันของรอบตัวให้ขยับ', 'ตะโกนเรียกคนมารวมที่จัตุรัส'], 1],
  ['1.2', 2, 0, 'ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว เธอเลือกหยิบ…', ['สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า', 'ชุดสีกับตัวอักษรวิเศษ', 'ตลับเกมเก่าที่ยังไม่มีใครรู้วิธีเล่น', 'กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้', 'ไมโครโฟนที่เสียงดังไปทั่วเมือง']],
  ['1.3', 3, 0, 'ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน เธอเดินเข้าสายไหนก่อน', ['สายที่เต็มไปด้วยภาพวาด', 'สายป้ายร้านและโลโก้', 'สายเสียงเกมกับแสงไฟหลากสี', 'สายเครื่องฉายหนังกับควันเอฟเฟกต์', 'สายเสียงเพลงและผู้คนมายืนรวมกัน']],
  ['2.1', 4, 1, 'สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่ เธอจะข้ามไปยังไง', ['วาดสะพานใหม่ด้วยเส้นและสี', 'ทำป้ายเตือนและทางอ้อมให้เดินตามได้', 'ไขกลไกสะพานให้กลับมาทำงาน', 'ทำภาพสะพานที่ประกอบตัวเองให้ทุกคนเห็น', 'ชวนชาวเมืองมาซ่อมแล้วจัดงานฉลองเล็ก ๆ'], 1],
  ['2.2', 5, 1, 'เด็กคนหนึ่งนั่งร้องไห้ เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง', ['วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่', 'ทำสติกเกอร์ โปสเตอร์ และของที่ระลึก', 'สร้างเกมเล็ก ๆ ให้เล่นกับตัวการ์ตูน', 'ทำให้ตัวการ์ตูนมีชีวิต เดินและพูดได้', 'ชวนเด็ก ๆ มานั่งล้อมวงฟังเรื่องของตัวการ์ตูน']],
  ['2.3', 6, 1, 'เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว เธอตอบเขาว่า…', ['"หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์"', '"หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ถึงป้ายหน้าร้าน"', '"หนูจะทำให้การเดินเข้าร้านเหมือนเล่นเกม"', '"หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก"', '"หนูจะจัดงานแล้วช่วยโปรโมตให้คนแห่กันมา"']],
  ['G', 8, 3, 'ประตูหินบานใหญ่ถามว่า "เธอพร้อมฝึกอะไรทุกวัน"', ['วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น', 'จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว', 'คิดเป็นระบบ เป็นขั้นเป็นตอน', 'ทำให้ภาพเคลื่อนไหวและดูสมจริง', 'พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน']],
  ['4.1', 9, 4, 'ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่…', ['ช่วยวาดภาพให้ทุกคนเห็นตรงกัน', 'ทำไกด์ให้ทุกอย่างลงตัวและเป็นระเบียบ', 'คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก', 'ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนออกมาเป็นยังไง', 'เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน'], 1],
  ['4.2', 10, 4, 'กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร', ['วาดแผนที่ให้เห็นว่าแต่ละทางไปไหน', 'ทำตารางเปรียบเทียบให้ตัดสินใจง่าย', 'เสนอให้ลองไปทั้งสองทางแล้วดูผล', 'ทำภาพจำลองให้เห็นปลายทางของแต่ละทาง', 'ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้']],
  ['5.1', 11, 5, 'เวทีว่างเปล่ากำลังรอเธออยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…', ['ภาพวาดขนาดยักษ์ที่ทั้งเมืองเงยหน้ามอง', 'ภาพลักษณ์ใหม่ที่ทำให้ทุกมุมเมืองมีสไตล์เดียวกัน', 'เกมที่คนทั้งเมืองเล่นพร้อมกัน', 'โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ตะลึง', 'การแสดงสดที่ทุกคนมีส่วนร่วมได้'], 1],
  ['5.2', 12, 5, 'เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เธออยากให้พวกเขาจำเธอว่าเป็นใคร', ['คนที่ให้กำเนิดตัวละครที่ทุกคนรัก', 'คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์', 'คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น', 'คนที่ทำให้สิ่งที่เป็นไปไม่ได้กลายเป็นจริง', 'คนที่ทำให้ทุกคนมารวมกันได้']]
];
// บัตรผ่านนักเดินทาง: [key, คำถาม, ชนิด, ตัวเลือก, จำกัดจำนวน]
const FM = [['nick', 'ชื่อเล่นของเธอ', 'text'], ['grade', 'ตอนนี้เรียนอยู่ชั้นไหน', 'sel', ['ม.4', 'ม.5', 'ม.6', 'ปวช.', 'ปวส.', 'อื่น ๆ']],
['track', 'เรียนสายอะไรอยู่', 'sel', ['ศิลป์-คำนวณ', 'ศิลป์-ภาษา', 'วิทย์-คณิต', 'สายอาชีพ', 'อื่น ๆ']], ['prov', 'อยู่จังหวัดอะไร', 'text'],
['src', 'รู้จักคณะนี้จากที่ไหน', 'sel', ['Facebook', 'Instagram', 'TikTok', 'เพื่อนหรือรุ่นพี่', 'ครูแนะแนว', 'งานกิจกรรม', 'อื่น ๆ']],
['why', 'เลือกคณะโดยดูจากอะไรมากที่สุด (เลือกได้ 2 ข้อ)', 'chk', ['ค่าเทอม', 'ทุนการศึกษา', 'ชื่อเสียงมหาวิทยาลัย', 'อาชีพหลังเรียนจบ', 'ผลงานของรุ่นพี่', 'การเดินทาง', 'ความชอบของตัวเอง', 'ผู้ปกครองสนับสนุน'], 2],
['stage', 'ตอนนี้อยู่ขั้นไหนของการเลือกคณะ', 'sel', ['เพิ่งเริ่มหาข้อมูล', 'กำลังเปรียบเทียบหลายที่', 'ตั้งใจสมัครแล้ว', 'รอผลสอบที่อื่นก่อน']],
['exp', 'เคยทำงานสร้างสรรค์อะไรมาบ้าง', 'chk', ['วาดรูป', 'ออกแบบ', 'ตัดต่อวิดีโอ', 'ทำเกม', 'จัดกิจกรรม', 'ถ่ายคอนเทนต์', 'ยังไม่เคยเลย']],
['news', 'อยากรับข่าวสารของคณะทางไหน', 'chk', ['LINE', 'อีเมล', 'Facebook', 'Instagram', 'โทรศัพท์']]];

/* ===== 4) สถานะ + ตรรกะ ===== */
const $ = id => document.getElementById(id);
const shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let st, i, sc, a52, picks, profile;

function build() {
  st = [{ k: 's', img: 0, h: 'IMAGINE CITY', t: 'คืนสุดท้ายก่อนสีจะหายไป', b: 'เริ่มเดินทาง' },
  { k: 's', img: 1, h: 'เมืองเป็นสีเทา', t: 'Imagine City เคยเต็มไปด้วยภาพวาด ป้ายไฟ เสียงเพลง และเกมที่ใครก็เล่นได้ แต่ตอนนี้ทุกอย่างซีดเป็นสีเทา ถ้ามีใครขึ้นเวที Imagine Design Event แล้วทำให้คนทั้งเมืองยิ้มได้ สีทั้งหมดจะกลับมา ไม่มีคำตอบถูกหรือผิด เลือกข้อที่ใกล้ใจเธอที่สุด', b: 'ยินดีต้อนรับสู่ Imagine City!' }];
  S.forEach(([id, img, ch, t, o, nar]) => {
    if (nar) st.push({ k: 's', img, ch, t: NAR[ch], b: 'ไปต่อ' });
    st.push({ k: 'q', id, img, ch, t, o });
  });
  st.push({ k: 'form', img: 'form', ch: null }, { k: 'res', img: 'form' }, { k: 'end', img: 12 });
  i = 0; sc = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 }; a52 = null; picks = []; profile = {};
}

function addDistricts() { // หลังฉาก 2.3: พาไปย่านที่นำ (และอันดับ 2 ถ้าห่าง ≤ 1)
  const r = shuf(K).sort((a, b) => sc[b] - sc[a]);
  const l = sc[r[0]] - sc[r[1]] <= 1 ? [r[0], r[1]] : [r[0]];
  st.splice(i + 1, 0, { k: 's', img: 7, ch: 2, t: NAR[2], b: 'ไปต่อ' }, ...l.map(c => ({ k: 'd', c, img: 7, ch: 2 })));
}

function next() { if (st[i].id === '2.3') addDistricts(); i++; show(); }

function outcome() {
  const r = [...K].sort((a, b) => sc[b] - sc[a] || (b === a52) - (a === a52));
  const mix = sc[r[0]] - sc[r[1]] <= 1;
  const act = mix ? [r[0], r[1]] : [r[0]];
  const key = act.join('+'), key2 = act.slice().reverse().join('+');
  return { r, act, mix, title: mix ? (HY[key] || HY[key2]) : D[r[0]].t };
}

/* ===== 5) UI ===== */
const src = s => s === 'form' ? 'images/form.gif' : `story-images/scene-${s}.gif`;
/* ความสดของสีใน 3 หน้าแรก: [พื้นหลัง, ภาพในกรอบ]  (1 = สีต้นฉบับ, 0 = เทาสนิท)
   หน้า 1 เริ่มจาง → หน้า 2 เทาที่สุด (แต่ไม่สนิท) → หน้า 3 สีเริ่มกลับมา → ตอบคำถามเป็นสีสดต้นฉบับ */
const FADE = [[0.12, 0.25], [0.12, 0.20], [0.12, 0.30]];
function applyFade() {
  const f = FADE[i] || [1, 1], r = document.documentElement.style;
  r.setProperty('--sat', f[0]); r.setProperty('--fsat', f[1]);
}

function show() {
  applyFade();
  const s = st[i], el = $('screen'), done = Object.values(sc).reduce((a, b) => a + b, 0);
  const p = ['form', 'res', 'end'].includes(s.k) ? 1 : done / 11;
  $('chapter').textContent = s.ch != null ? CH[s.ch] : '';
  $('progBar').style.width = Math.round(p * 100) + '%';
  const im = $('sceneImg'); const u = src(s.img);
  if (!im.src.endsWith(u)) { im.src = u; $('bgImg').src = u; }                 // ภาพฉากหลังเบลอใช้รูปเดียวกัน (สีต้นฉบับ)
  const card = ['form', 'res'].includes(s.k);                                  // V2: หน้าเนื้อหาเยอะใช้การ์ดฝ้า นอกนั้นเป็นบทนิทาน
  el.className = 'screen ' + (card ? 'card' : 'story'); $('app').dataset.v = card ? 'card' : 'story';
  el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  el.scrollTop = 0;
  if (s.k === 's') el.innerHTML = `${s.h ? `<h2>${s.h}</h2>` : ''}<p>${s.t}</p><button class="btn gold arrow" data-go>${s.b}</button>`;
  else if (s.k === 'q') el.innerHTML = `<p class="stem">${s.t}</p>` + shuf(s.o.map((t, n) => [t, K[n]])).map(([t, c]) => `<button class="opt" data-c="${c}">${t}</button>`).join('');
  else if (s.k === 'd') el.innerHTML = `<h3>${D[s.c].dist}</h3><p class="stem">${D[s.c].ask}</p>` + shuf(D[s.c].p).map(([t, c]) => `<button class="opt" data-r="${c}">${t}</button>`).join('');
  else if (s.k === 'form') formUI(el);
  else if (s.k === 'res') resUI(el);
  else el.innerHTML = `<h2>ขอบคุณที่ช่วยให้ IMAGINE CITY กลับมาสีสันอีกครั้ง!</h2><p>ไม่ว่าเธอจะเป็นนักเดินทางแบบไหน เมืองนี้ยังมีที่ว่างรออยู่</p>${regBtn()}<button class="btn ghost" data-replay>เล่นใหม่อีกครั้ง ↺</button>`;
  scrollFx(); // V2: อัปเดตลูกศร ⌄ และขอบจางของพื้นที่เลื่อน
}

const regBtn = () => `<a class="btn gold" href="#register-sdm" data-reg>สมัครสมาชิก เพื่อรับข่าวกิจกรรมของ SDM และข้อมูลทุนการศึกษาก่อนใคร 🎓</a>`;

function formUI(el) {
  el.innerHTML = `<h2>บัตรผ่านนักเดินทาง</h2><p>กรอกเท่าที่สะดวก ข้อไหนไม่อยากตอบข้ามได้เลย</p>` + FM.map(([k, q, t, o, mx]) => `<div class="field"><label class="t">${q}</label>` +
    (t === 'text' ? `<input type="text" name="${k}">` : t === 'sel' ? `<select name="${k}"><option value="">— ข้ามได้ —</option>${o.map(v => `<option>${v}</option>`).join('')}</select>` :
      `<div class="chk">${o.map(v => `<label><input type="checkbox" name="${k}" value="${v}" data-max="${mx || 99}">${v}</label>`).join('')}</div>`) + `</div>`).join('') +
    `<button class="btn gold arrow" data-form>ก้าวขึ้นเวทีใหญ่</button>`;
}

function resUI(el) {
  const o = outcome(), p = o.act.map(c => D[c]);
  const chips = o.act.map(c => {
    const hot = picks.filter(x => D[c].p.some(q => q[1] === x));
    return hot.map(h => `<span class="chip hot">${h}</span>`).join('') + D[c].c.filter(x => !hot.some(h => h.includes(x) || x.includes(h))).map(x => `<span class="chip">${x}</span>`).join('');
  }).join('');
  el.innerHTML = `<h3>ผลลัพธ์ของเธอ</h3><div class="res"><div class="mas ${o.mix ? 'two' : ''}">${p.map(d => `<img src="images/mascot-${d.m}.gif" alt="${d.nick}">`).join('')}</div>
    <ul class="tally">${o.r.map(c => `<li>${c} ${'★'.repeat(sc[c]) || '–'}</li>`).join('')}</ul></div>
    <h2>${o.title}${o.mix ? '' : ` [${o.act[0]}]`}</h2><p class="nick">${p.map(d => `${d.nick} · ${d.tag} · “${d.say}”`).join('<br>')}</p>
    <p class="quote">${p.map(d => `"${d.q}"`).join('<br>')}</p><h3>อาชีพที่เกี่ยวข้องกับสายนี้</h3><div class="chips">${chips}</div>
    <p>เรียนได้ที่: ${p.map(d => 'สาขา ' + d.n).join(' และ ')}</p>${regBtn()}
    <button class="btn" data-share>แชร์ผลลัพธ์ ⤴</button><button class="btn ghost arrow" data-go>ดูตอนจบ</button><button class="btn ghost" data-replay>เล่นใหม่อีกครั้ง ↺</button>`;
}

function modal(t) { $('modalText').textContent = t; $('modal').classList.remove('hidden'); }
$('modalOk').onclick = () => $('modal').classList.add('hidden');

$('screen').addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.reg !== undefined) { e.preventDefault(); CONFIG.GOOGLE_FORM_URL ? window.open(CONFIG.GOOGLE_FORM_URL, '_blank', 'noopener') : modal('ระบบพร้อมเชื่อมต่อกับลิงก์รับสมัครสมาชิกและข้อมูลทุนการศึกษาของ SDM!'); }
  else if (b.dataset.go !== undefined) next();
  else if (b.dataset.replay !== undefined) { build(); show(); }
  else if (b.dataset.c || b.dataset.r) {
    if (b.dataset.c) { sc[b.dataset.c]++; if (st[i].id === '5.2') a52 = b.dataset.c; } else picks.push(b.dataset.r);
    b.classList.add('picked'); setTimeout(next, 280);
  } else if (b.dataset.form !== undefined) { // เก็บไว้ในหน้าเว็บเท่านั้น ยังไม่ส่งไปที่ใด
    document.querySelectorAll('#screen [name]').forEach(f => { if (f.type === 'checkbox') { if (f.checked) (profile[f.name] = profile[f.name] || []).push(f.value); } else if (f.value) profile[f.name] = f.value; });
    next();
  } else if (b.dataset.share !== undefined) {
    const t = `ผลของฉันใน Imagine City คือ "${outcome().title}" มาลองเล่นกัน ${location.origin}`;
    navigator.share ? navigator.share({ text: t }).catch(() => { }) : (navigator.clipboard && navigator.clipboard.writeText(t), modal('คัดลอกข้อความผลลัพธ์แล้ว!'));
  }
});
$('screen').addEventListener('change', e => { // จำกัดจำนวนช่องที่เลือกได้
  const c = e.target; if (c.type !== 'checkbox') return;
  if (document.querySelectorAll(`[name="${c.name}"]:checked`).length > c.dataset.max) c.checked = false;
});

/* ===== V2: ลูกศร ⌄ + ขอบบน/ล่างจางของพื้นที่เลื่อน ===== */
function scrollFx() {
  const el = $('screen'), more = el.scrollHeight - el.scrollTop - el.clientHeight > 8;
  el.style.setProperty('--ft', el.scrollTop > 4 ? '26px' : '0px');
  el.style.setProperty('--fb', more ? '34px' : '0px');
  $('hint').classList.toggle('show', more);
}
$('screen').addEventListener('scroll', scrollFx, { passive: true });
addEventListener('resize', scrollFx);

/* ===== 6) โหลดรูปล่วงหน้า แล้วเริ่มเรื่อง ===== */
(function init() {
  const files = [...Array(13).keys()].map(n => src(n)).concat(['images/form.gif', 'images/logo.png'], Object.values(D).map(d => `images/mascot-${d.m}.gif`));
  let n = 0;
  const tick = () => {
    n++; const p = Math.round(n / files.length * 100); $('loadBar').style.width = p + '%'; $('loadPct').textContent = p + '%';
    if (n === files.length) setTimeout(() => { $('loader').classList.add('hidden'); $('app').classList.remove('hidden'); build(); show(); }, 300);
  };
  files.forEach(f => { const m = new Image(); m.onload = m.onerror = tick; m.src = f; });
})();