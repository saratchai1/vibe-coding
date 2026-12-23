const questions = [
  [
    "ข้อใดเป็นโจทย์เริ่มต้นที่ตรวจรับได้ง่ายที่สุด",
    [
      "ก. ทำระบบบริหารงานก่อสร้างอัจฉริยะ",
      "ข. ทำแอปที่คนหน้างานชอบที่สุด",
      "ค. คำนวณเที่ยวรถขนดินจากปริมาตรและความจุรถ"
    ]
  ],
  [
    "ฐานรากกว้าง 2 m ยาว 2 m หนา 400 mm จำนวน 5 ฐาน ใช้คอนกรีตสุทธิเท่าใด",
    [
      "ก. 8 m³",
      "ข. 8,000 m³",
      "ค. 1.6 m³"
    ]
  ],
  [
    "กรณีใดควรให้แอปคอนกรีตแจ้งข้อผิดพลาด",
    [
      "ก. เผื่อสูญเสีย 0%",
      "ข. เว้นช่องความหนาว่าง",
      "ค. ราคา 0 บาท เพราะผู้ว่าจ้างจัดหาคอนกรีตให้"
    ]
  ],
  [
    "ต้องสั่งคอนกรีต 25.2 m³ รถขนได้เที่ยวละ 6 m³ แอปควรแสดงกี่เที่ยว",
    [
      "ก. 4.2 เที่ยว ตามที่หารได้",
      "ข. 4 เที่ยว ปัดตามหลักปัดเศษทั่วไป",
      "ค. 5 เที่ยว ปัดขึ้นเพราะรถต้องมาเป็นเที่ยวเต็ม"
    ]
  ],
  [
    "จะเปลี่ยนเครื่องและต้องใช้ประวัติเดิม ทำอะไรก่อน",
    [
      "ก. คัดลอก HTML อย่างเดียว",
      "ข. ดาวน์โหลดสำเนาและทดลองกู้คืน",
      "ค. ล้างข้อมูลเบราว์เซอร์"
    ]
  ],
  [
    "AI แก้โค้ดแล้วบอกว่าถูกต้อง ขั้นต่อไปคืออะไร",
    [
      "ก. ตรวจด้วยตัวอย่างที่คิดมือเองและรันกรณีเดิมซ้ำ",
      "ข. ขอให้ AI ยืนยันอีกครั้ง",
      "ค. ส่งให้หน้างานใช้ทันที"
    ]
  ]
]
const prompts = [
  [
    "1 ถามให้ครบก่อนเขียน",
    "ฉันเป็นวิศวกรโยธา ต้องประมาณยอดสั่งคอนกรีตของแผ่นพื้นสี่เหลี่ยมก่อนเทแต่ละครั้ง มีกว้าง ยาว ความหนา จำนวนแผง เปอร์เซ็นต์เผื่อสูญเสีย ความจุรถ และราคาต่อ m³ ช่วยถามกลับไม่เกิน 5 ข้อที่ถ้าตอบต่างกันจะเปลี่ยนผลลัพธ์ รอคำตอบก่อน แล้วสรุปเป็นตารางชื่อช่อง หน่วย ช่วงค่า สูตร สมมติฐาน และกรณีทดสอบ ห้ามเดาค่าที่ขาด ยังไม่ต้องเขียนโค้ด"
  ],
  [
    "2 สร้างรุ่นแรก",
    "เขียนเว็บภาษาไทยไฟล์ HTML เดียว รวม CSS และ JavaScript ใช้งานออฟไลน์ ไม่มีไลบรารีหรือการเรียกเครือข่าย ใช้บนมือถือได้ คำนวณคอนกรีตแผ่นพื้นตันสี่เหลี่ยมทีละรายการ รับกว้างและยาวต่อแผง 0.1–50 m ความหนาเลือกหน่วย mm, cm หรือ m แปลงแล้วต้องอยู่ระหว่าง 50–500 mm จำนวนแผงเป็นจำนวนเต็ม 1–200 เผื่อสูญเสีย 0–20% ความจุรถ 1–12 m³ ต่อเที่ยว และราคาไม่ติดลบ บังคับกรอกครบ แยกฟังก์ชันคำนวณออกจากส่วนแสดงผล แปลงความหนาเป็นเมตรก่อนคูณ ปริมาตรสุทธิ = กว้าง × ยาว × หนา × จำนวนแผง ปริมาตรสั่ง = สุทธิ × (1 + เผื่อ ÷ 100) ค่าคอนกรีต = ปริมาตรสั่ง × ราคา จำนวนเที่ยว = ปริมาตรสั่ง ÷ ความจุรถ แล้วปัดขึ้น โดยกันเศษทศนิยมจิ๋วของคอมพิวเตอร์ไม่ให้เกินมาหนึ่งเที่ยว ปัด m³ และบาทเป็นสองตำแหน่งเฉพาะตอนแสดงผล ล้างผลเก่าเมื่อแก้ค่า แสดงสาเหตุเมื่อผิด ตั้งต้น 4 m, 5 m, 120 mm, 10 แผง, 5%, 6 m³, 2,500 บาท ต้องได้สุทธิ 24 m³ สั่ง 25.2 m³ 5 เที่ยว และ 63,000 บาท แสดงสมมติฐานว่าไม่หักช่องเปิด ไม่รวมคาน แบบหล่อ เหล็กเสริม และค่าปั๊ม ส่งโค้ดเต็มและอธิบายจุดที่ต้องตรวจ 3 จุด"
  ],
  [
    "3 แก้เฉพาะบั๊ก",
    "ขั้นตอนทำซ้ำ [ระบุ] ค่าที่กรอกพร้อมหน่วย [ระบุ] คาดว่า [ผลจากการคิดมือ] แต่พบ [ผลจริงและข้อความผิดพลาด] โค้ดที่เกี่ยวข้อง [วาง] ช่วยอธิบายสาเหตุที่ตรวจได้ เสนอวิธีพิสูจน์ แล้วแสดงบรรทัดก่อนและหลังแก้ ห้ามเปลี่ยนสูตรส่วนอื่นหรือหน้าตา เพิ่มกรณีทดสอบที่จะจับบั๊กนี้ได้"
  ],
  [
    "4 เพิ่มประวัติ",
    "คงสูตรและหน้าตาเดิม เพิ่มปุ่มบันทึกเฉพาะผลล่าสุดที่ถูกต้อง ปิดปุ่มเมื่อเปลี่ยนค่า เก็บขนาด ความหนาพร้อมหน่วย จำนวนแผง เผื่อ ความจุรถ และราคาที่กรอกไว้ใน localStorage ล่าสุด 20 รายการ ยืนยันก่อนตัดของเก่า แจ้งเมื่อเก็บไม่ได้ ส่งออก JSON และนำเข้าแบบเพิ่ม ตรวจทั้งไฟล์ก่อนเปลี่ยนข้อมูล คำนวณผลใหม่จากค่าที่ตรวจแล้ว แสดงด้วย textContent อธิบายวิธีทดสอบกรณีไฟล์เสียและปิดเบราว์เซอร์"
  ],
  [
    "5 เปลี่ยนเป็นงานของคุณ",
    "ผู้ใช้คือ […] ทำงานโยธาส่วน […] วันนี้เสียเวลาเพราะ […] ต้องการผลเดียวคือ […] รับค่าและหน่วย […] กฎและที่มาที่ฉันยืนยันแล้ว เช่น มาตรฐานหรือข้อกำหนดงาน […] กรณีปกติ […] ขอบเขต […] ค่าที่ต้องปฏิเสธ […] ผลที่ต้องปัดขึ้นเป็นจำนวนเต็ม […] สิ่งที่ไม่ทำ […] สร้างข้อกำหนดก่อน รอฉันตรวจ แล้วเขียน HTML ไฟล์เดียวเปิดในเครื่อง ระบุข้อจำกัดและขั้นตอนทดสอบด้วยมือ"
  ],
  [
    "6 ตรวจงานรอบสุดท้าย",
    "อ่านโค้ดนี้เทียบกับข้อกำหนดทีละข้อ แสดงหลักฐานเป็นชื่อฟังก์ชันและข้อมูลที่ทำให้ผิด ตรวจการสลับหน่วย mm cm m ช่องว่างกับศูนย์ การปัดเศษของ m³ และบาท การปัดขึ้นของจำนวนเที่ยวหรือจำนวนชิ้น ผลเก่าค้าง และข้อมูลออกนอกเครื่อง แยกข้อที่อ่านโค้ดแล้วพบออกจากข้อที่ต้องเปิดลอง ห้ามอ้างว่ารันทดสอบถ้ายังไม่ได้รัน"
  ]
]
const $ = s => document.querySelector(s)
function route(){
 const sections = [...document.querySelectorAll('main section')]
 const page = sections.find(s=>'#'+s.id===location.hash) || sections[0]
 sections.forEach(s=>s.hidden=s!==page)
 document.querySelectorAll('nav .actions a').forEach(a=>{
   if(a.hash==='#'+page.id) a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 })
 page.tabIndex=-1
 page.focus({preventScroll:true})
 scrollTo(0,0)
}
window.onhashchange=route
route()
const math=$('#math'),test=$('#test')
const expected=[.12,24,25.2,5,63000]
const hints=['แปลง mm เป็น m ด้วยการหาร 1,000','คูณ 4 × 5 m กับความหนาเป็นเมตร แล้วคูณ 10 แผง','คูณปริมาตรสุทธิด้วย 1.05','หารปริมาตรสั่งด้วย 6 m³ แล้วปัดขึ้นเป็นเที่ยวเต็ม','คูณปริมาตรสั่งก่อนปัดเที่ยวรถ ด้วย 2,500 บาท']
function feedback(el,correct,msg){
 el.className=correct?'':'wrong'
 el.textContent=(correct?'ถูกต้อง • ':'ลองอีกครั้ง • ')+msg
}
math.onsubmit=e=>{
 e.preventDefault()
 let score=0
 math.querySelectorAll('input').forEach((input,i)=>{
   const ok=Math.abs(input.valueAsNumber-expected[i])<1e-9
   if(ok)score++
   feedback(input.parentElement.nextElementSibling,ok,hints[i])
 })
 math.lastElementChild.textContent='ตอบถูก '+score+' / 5 ข้อ'
}
const answers=[2,0,1,2,1,0]
const reasons=['งานขนดินระบุทั้งข้อมูลเข้าและผลที่ตรวจได้','400 mm คือ 0.4 m คูณ 2 × 2 m ได้ 1.6 m³ ต่อฐาน รวม 5 ฐานเป็น 8 m³','ช่องว่างหมายถึงยังไม่มีข้อมูล ส่วนศูนย์ในช่องเผื่อและราคาเป็นค่าที่ตั้งใจกำหนดได้','25.2 ÷ 6 = 4.2 ถ้าสั่ง 4 เที่ยวจะขาด 1.2 m³ จึงต้องปัดขึ้น','ข้อมูลในเบราว์เซอร์ไม่ย้ายไปพร้อมไฟล์ HTML ต้องลองกู้จากสำเนา','ใช้คำตอบอ้างอิงที่เป็นอิสระ และตรวจว่าการแก้ไขไม่ทำให้ผลเดิมผิด']
questions.forEach(([q,choices],i)=>{
 const field=document.createElement('fieldset')
 field.innerHTML='<legend>'+(i+1)+'. '+q+'</legend>'+choices.map((c,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" required> '+c+'</label>').join('')+'<output></output>'
 $('#questions').append(field)
})
test.onsubmit=e=>{
 e.preventDefault()
 let score=0
 test.querySelectorAll('fieldset').forEach((field,i)=>{
  const ok=Number(field.querySelector(':checked').value)===answers[i]
  if(ok)score++
  feedback(field.lastElementChild,ok,reasons[i])
 })
 record(score)
 test.lastElementChild.textContent=score+' / 6 คะแนน • '+(score>=5?'ผ่านเกณฑ์':'ทบทวนคำอธิบายแล้วลองใหม่')
}
for(const form of [test,math]){
 form.oninput=e=>{
  form.lastElementChild.textContent=''
  const group=e.target.closest('fieldset')
  const out=group?group.lastElementChild:e.target.parentElement.nextElementSibling
  out.textContent=''
 }
 form.onreset=()=>form.querySelectorAll('output').forEach(o=>o.textContent='')
}
prompts.forEach(([title,body],i)=>{
 const item=document.createElement('details')
 item.open=i===0
 item.innerHTML='<summary>'+title+'</summary><p>'+body+'</p><button>คัดลอกคำสั่ง</button>'
 const button=item.querySelector('button')
 button.onclick=async()=>{
   try{await navigator.clipboard.writeText(body);button.textContent='คัดลอกแล้ว'}
   catch{window.getSelection().selectAllChildren(item.querySelector('p'));button.textContent='เลือกข้อความแล้ว กดคัดลอก'}
 }
 $('#library').append(item)
})
$('#work').onsubmit=e=>{
 e.preventDefault()
 const data=[...e.target.querySelectorAll('textarea')].map(t=>t.parentElement.firstChild.textContent+'\n'+t.value).join('\n\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}))
 a.download='civil-project.txt'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

const scoreKey='vibe.civil.quiz.v1'
let first,latest
function displayScores(){
 $('#scores').textContent=first==null?'':'ครั้งแรก '+first+'/6 • ล่าสุด '+latest+'/6'
 $('#clear').hidden=first==null
}
try{
 const saved=JSON.parse(sessionStorage.getItem(scoreKey))
 if(Array.isArray(saved)) [first,latest]=saved
}catch{}
function record(score){
 first=first??score
 latest=score
 displayScores()
 try{sessionStorage.setItem(scoreKey,JSON.stringify([first,latest]))}
 catch{$('#scores').textContent+=' • รีเฟรชแล้วคะแนนจะหาย'}
}
$('#clear').onclick=()=>{
 first=latest=null
 try{sessionStorage.removeItem(scoreKey)}catch{}
 test.reset()
 displayScores()
}
displayScores()
