# Vibe Coding สำหรับวิศวกร

## สถานะ

เผยแพร่แล้วที่ https://saratchai1.github.io/vibe-coding/ (คลัง Public, Pages จากสาขา `main` โฟลเดอร์ `/docs`) ผ่านเกณฑ์ตรวจรับด้านล่างบนเว็บจริงแบบไม่ล็อกอินเมื่อ 22 ธันวาคม 2026 **ไม่มีงานค้างจากการส่งต่อเดิม ไม่ต้องตั้งค่าคลังหรือ Pages ซ้ำ**

อ่าน [HANDOVER.md](HANDOVER.md) สำหรับโครงสร้างและวิธีทดสอบ และ [README.md](README.md) สำหรับแผนการสอน ตอบเจ้าของเป็นภาษาไทย

**มีสองฉบับแยกกัน** ฉบับทุกสาขาอยู่ที่ `docs/` และฉบับวิศวกรโยธาอยู่ที่ `docs/civil/` (https://saratchai1.github.io/vibe-coding/civil/ เอกสารสอนใน `civil/`) เจ้าของสั่งว่าห้ามให้ฉบับโยธาทับของเก่า แก้ฉบับใดให้แก้เฉพาะโฟลเดอร์ของฉบับนั้น

## เมื่อเจ้าของให้พัฒนาต่อ

1. ตรวจสถานะด้วยคำสั่งด้านล่าง รักษางานที่ผู้ใช้แก้ไว้
2. แก้แล้วรัน `python tests/acceptance.py` และ `python tests/acceptance_civil.py` ให้ผ่านทั้งหมด ดูภาพหน้าจอมือถือและเดสก์ท็อปด้วย
3. ทุก push ขึ้น `main` จะเผยแพร่ทันทีและเป็นสาธารณะ ห้ามใส่ข้อมูลลับหรือข้อมูลจริงขององค์กร
4. รอ deploy ของ commit ล่าสุดเสร็จ แล้วรันชุดเดิมกับเว็บจริงก่อนแจ้งผล ห้ามรายงานว่าสำเร็จจากผลในเครื่องเพียงอย่างเดียว

## เริ่มตรวจและรันเว็บ

```bash
git status --short
git remote -v
gh auth status
gh api repos/saratchai1/vibe-coding --jq '{full_name,visibility,has_pages,default_branch,permissions}'
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs

# ชุดตรวจรับ ต้องมี Google Chrome และ pip install playwright pypdf
python tests/acceptance.py
gh api repos/saratchai1/vibe-coding/pages/builds/latest --jq '{status,commit}'
python tests/acceptance.py https://saratchai1.github.io/vibe-coding/
python tests/acceptance_civil.py https://saratchai1.github.io/vibe-coding/civil/
```

เปิด http://127.0.0.1:8765/ ใช้ HTML, CSS และ JavaScript โดยตรง ไม่มีขั้นตอน build รักษาลิงก์สัมพัทธ์ให้ใช้ได้ใต้ /vibe-coding/ แก้เว็บที่ docs/index.html และ docs/learn.js ไฟล์ระดับรากเป็นชุดออฟไลน์แยกต่างหาก ให้ตรวจทั้งสองชุดเมื่อแก้เนื้อหาหรือสูตร

## เกณฑ์ตรวจรับเว็บจริง (ฉบับทุกสาขา)

- หน้าแรกและ learn.js ตอบ 200 เมนูและปุ่มกลับใช้งานได้ทั้งหน้าจอเล็กและใหญ่
- เลื่อนสไลด์ได้ครบ 14 หน้า รีเฟรชแล้วยังอยู่หน้าเดิม
- แบบฝึกหัดได้ 4/4 เมื่อกรอก 0.75, 150, 600, 150 และมีคำใบ้เมื่อตอบผิด
- แบบทดสอบ 6 ข้อแสดงคะแนนครั้งแรกและล่าสุด ล้างคะแนนได้
- คัดลอกคำสั่ง AI และดาวน์โหลดใบงานภาษาไทยได้ครบ
- docs/solution.html ผ่านทั้ง 13 กรณีใน docs/cases.csv รวมทดสอบสำรองและกู้คืน JSON แยกต่างหาก
- **คงบั๊กคูณผิด 1,000 เท่าใน starter.html ไว้** เป็นโจทย์ฝึกหาข้อผิดพลาด

## เกณฑ์ตรวจรับฉบับโยธา

- แบบฝึกหัดได้ 5/5 เมื่อกรอก 0.12, 24, 25.2, 5, 63000 แบบทดสอบได้ 6/6 เมื่อตอบ ค ก ข ค ข ก
- docs/civil/solution.html ผ่านทั้ง 16 กรณีใน docs/civil/cases.csv กรณี F ต้องได้ 2 เที่ยว ไม่ใช่ 3
- คะแนนและประวัติไม่ปนกับฉบับทุกสาขา เพราะสองฉบับอยู่บนโดเมนเดียวกัน ห้ามใช้ชื่อ key ซ้ำ
- **คงบั๊กคูณผิด 1,000 เท่าใน docs/civil/starter.html ไว้** ต้องตอบ 63,000,000 บาท
