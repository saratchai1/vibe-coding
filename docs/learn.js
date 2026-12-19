const questions = [
  [
    "ข้อใดเป็นโจทย์เริ่มต้นที่ตรวจรับได้ง่ายที่สุด",
    [
      "ก. ทำระบบโรงงานอัจฉริยะ",
      "ข. คำนวณเวลาเติมถังจากลิตรและลิตรต่อนาที",
      "ค. ทำแอปที่ใช้ง่ายที่สุด"
    ]
  ],
  [
    "เครื่องใช้กำลังเฉลี่ย 500 W เดิน 6 ชั่วโมง ใช้พลังงานเท่าใด",
    [
      "ก. 3 kWh",
      "ข. 3,000 kWh",
      "ค. 0.5 kWh"
    ]
  ],
  [
    "กรณีใดควรให้แอปค่าไฟแจ้งข้อผิดพลาด",
    [
      "ก. 0 ชั่วโมง",
      "ข. ราคา 0 บาท",
      "ค. เว้นช่องกำลังว่าง"
    ]
  ],
  [
    "เมื่อได้พลังงาน 0.375 kWh ราคา 3.50 บาทต่อหน่วย ควรทำอย่างไร",
    [
      "ก. ปัดพลังงานก่อนคูณ",
      "ข. ใช้ค่าดิบคูณแล้วปัดเฉพาะผลที่แสดง",
      "ค. ปัดขึ้นเป็น 1 หน่วยเสมอ"
    ]
  ],
  [
    "จะเปลี่ยนเครื่องและต้องใช้ประวัติเดิม ทำอะไรก่อน",
    [
      "ก. ดาวน์โหลดสำเนาและทดลองกู้คืน",
      "ข. คัดลอก HTML อย่างเดียว",
      "ค. ล้างข้อมูลเบราว์เซอร์"
    ]
  ],
  [
    "AI แก้โค้ดแล้วบอกว่าถูกต้อง ขั้นต่อไปคืออะไร",
    [
      "ก. ใช้กับงานจริงทันที",
      "ข. ขอให้ AI ยืนยันอีกครั้ง",
      "ค. ตรวจด้วยตัวอย่างที่คิดเองและรันกรณีเดิมซ้ำ"
    ]
  ]
]
const prompts = [
  [
    "1 ถามให้ครบก่อนเขียน",
    "ฉันเป็นวิศวกรต้องการเทียบค่าไฟเครื่องหนึ่งตัวระหว่างสองแผนการเดินเครื่อง เดือนละหนึ่งครั้ง มีค่ากำลังไฟฟ้าเข้าเฉลี่ย เวลาเดินเครื่อง จำนวนวัน และราคา ช่วยถามกลับไม่เกิน 5 ข้อที่ถ้าตอบต่างกันจะเปลี่ยนผลลัพธ์ รอคำตอบก่อน แล้วสรุปเป็นตารางชื่อช่อง หน่วย ช่วงค่า สูตร สมมติฐาน และกรณีทดสอบ ห้ามเดาค่าที่ขาด ยังไม่ต้องเขียนโค้ด"
  ],
  [
    "2 สร้างรุ่นแรก",
    "เขียนเว็บภาษาไทยไฟล์ HTML เดียว รวม CSS และ JavaScript ใช้งานออฟไลน์ ไม่มีไลบรารีหรือการเรียกเครือข่าย ใช้บนมือถือได้ คำนวณทีละแผน รับกำลังเฉลี่ยไม่ติดลบ เลือก W หรือ kW เวลา 0–24 ชั่วโมงต่อวันเป็นทศนิยมได้ จำนวนวันเต็ม 0–31 และบาทต่อ kWh ไม่ติดลบ บังคับกรอกครบ แยกฟังก์ชันคำนวณออกจากส่วนแสดงผล แปลง W เป็น kW ก่อนคูณชั่วโมงและวัน แล้วคูณราคา ปัดเฉพาะตอนแสดง kWh และบาทเป็นสองตำแหน่ง ล้างผลเก่าเมื่อแก้ค่า แสดงสาเหตุเมื่อผิด ตั้งต้น 750 W, 8, 25, 4 ต้องได้ 150 kWh และ 600 บาท แสดงสมมติฐานราคาเดียว ไม่รวมค่าอื่น ส่งโค้ดเต็มและอธิบายจุดที่ต้องตรวจ 3 จุด"
  ],
  [
    "3 แก้เฉพาะบั๊ก",
    "ขั้นตอนทำซ้ำ [ระบุ] ค่าที่กรอกพร้อมหน่วย [ระบุ] คาดว่า [ผลจากการคิดมือ] แต่พบ [ผลจริงและข้อความผิดพลาด] โค้ดที่เกี่ยวข้อง [วาง] ช่วยอธิบายสาเหตุที่ตรวจได้ เสนอวิธีพิสูจน์ แล้วแสดงบรรทัดก่อนและหลังแก้ ห้ามเปลี่ยนสูตรส่วนอื่นหรือหน้าตา เพิ่มกรณีทดสอบที่จะจับบั๊กนี้ได้"
  ],
  [
    "4 เพิ่มประวัติ",
    "คงสูตรและหน้าตาเดิม เพิ่มปุ่มบันทึกเฉพาะผลล่าสุดที่ถูกต้อง ปิดปุ่มเมื่อเปลี่ยนค่า เก็บข้อมูลต้นทางและหน่วยใน localStorage ล่าสุด 20 รายการ ยืนยันก่อนตัดของเก่า แจ้งเมื่อเก็บไม่ได้ ส่งออก JSON และนำเข้าแบบเพิ่ม ตรวจทั้งไฟล์ก่อนเปลี่ยนข้อมูล คำนวณผลใหม่จากค่าที่ตรวจแล้ว แสดงด้วย textContent อธิบายวิธีทดสอบกรณีไฟล์เสียและปิดเบราว์เซอร์"
  ],
  [
    "5 เปลี่ยนเป็นงานของคุณ",
    "ผู้ใช้คือ […] ทำงาน […] วันนี้เสียเวลาเพราะ […] ต้องการผลเดียวคือ […] รับค่าและหน่วย […] กฎและที่มาที่ฉันยืนยันแล้ว […] กรณีปกติ […] ขอบเขต […] ค่าที่ต้องปฏิเสธ […] สิ่งที่ไม่ทำ […] สร้างข้อกำหนดก่อน รอฉันตรวจ แล้วเขียน HTML ไฟล์เดียวเปิดในเครื่อง ระบุข้อจำกัดและขั้นตอนทดสอบด้วยมือ"
  ],
  [
    "6 ตรวจงานรอบสุดท้าย",
    "อ่านโค้ดนี้เทียบกับข้อกำหนดทีละข้อ แสดงหลักฐานเป็นชื่อฟังก์ชันและข้อมูลที่ทำให้ผิด ตรวจการสลับหน่วย ช่องว่างกับศูนย์ การปัดเศษ ผลเก่าค้าง และข้อมูลออกนอกเครื่อง แยกข้อที่อ่านโค้ดแล้วพบออกจากข้อที่ต้องเปิดลอง ห้ามอ้างว่ารันทดสอบถ้ายังไม่ได้รัน"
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
const expected=[.75,150,600,150]
const hints=['แปลง W เป็น kW ด้วยการหาร 1,000','คูณกำลังใน kW ด้วย 8 × 25 ชั่วโมง','คูณพลังงานด้วย 4 บาทต่อหน่วย','คิดเฉพาะเวลาที่ลดลงวันละ 2 ชั่วโมง']
function feedback(el,correct,msg){
 el.className=correct?'':'wrong'
 el.textContent=(correct?'ถูกต้อง • ':'ลองอีกครั้ง • ')+msg
}
math.onsubmit=e=>{
 e.preventDefault()
 let score=0
 math.querySelectorAll('input').forEach((input,i)=>{
   const ok=input.valueAsNumber===expected[i]
   if(ok)score++
   feedback(input.parentElement.nextElementSibling,ok,hints[i])
 })
 math.lastElementChild.textContent='ตอบถูก '+score+' / 4 ข้อ'
}
const answers=[1,0,2,1,0,2]
const reasons=['งานเติมถังระบุทั้งข้อมูลเข้าและผลที่ตรวจได้','500 W คือ 0.5 kW คูณ 6 h ได้ 3 kWh','ช่องว่างหมายถึงยังไม่มีข้อมูล ส่วนศูนย์เป็นค่าที่กำหนดได้','ใช้ 0.375 × 3.50 ก่อนปัดผลเป็น 1.31 บาท','ข้อมูลในเบราว์เซอร์ไม่ย้ายไปพร้อมไฟล์ HTML ต้องลองกู้จากสำเนา','ใช้คำตอบอ้างอิงที่เป็นอิสระ และตรวจว่าการแก้ไขไม่ทำให้ผลเดิมผิด']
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
 a.download='project.txt'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

const scoreKey='vibe.quiz.v1'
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
