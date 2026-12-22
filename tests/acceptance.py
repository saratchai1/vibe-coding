"""ชุดตรวจรับเว็บ Vibe Coding ตามเกณฑ์ใน CLAUDE.md และ HANDOVER.md

ใช้:  python tests/acceptance.py                    ตรวจโฟลเดอร์ docs ในเครื่อง
      python tests/acceptance.py <html_url>         ตรวจเว็บจริงแบบไม่ล็อกอิน
      เพิ่ม --shots <โฟลเดอร์> เพื่อเก็บภาพหน้าจอ
ต้องมี: pip install playwright pypdf และ Google Chrome ในเครื่อง
"""
import argparse, csv, functools, http.server, io, json, pathlib, sys, tempfile, threading
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding='utf-8')
ROOT = pathlib.Path(__file__).resolve().parent.parent
args = argparse.ArgumentParser()
args.add_argument('url', nargs='?')
args.add_argument('--shots')
args = args.parse_args()
if args.shots:
    pathlib.Path(args.shots).mkdir(parents=True, exist_ok=True)
failures = []


def check(name, ok, detail=''):
    print(('PASS  ' if ok else 'FAIL  ') + name + ('' if ok else f'   [{detail}]'))
    if not ok:
        failures.append(name)


class Handler(http.server.SimpleHTTPRequestHandler):
    """เสิร์ฟ docs ใต้ /vibe-coding/ เหมือน GitHub Pages เพื่อจับลิงก์ที่ไม่เป็นสัมพัทธ์"""
    def translate_path(self, path):
        if not path.startswith('/vibe-coding/'):
            return str(ROOT / 'missing')
        return super().translate_path(path[len('/vibe-coding'):])

    def log_message(self, *_):
        pass


if args.url:
    BASE = args.url.rstrip('/') + '/'
else:
    server = http.server.ThreadingHTTPServer(
        ('127.0.0.1', 0), functools.partial(Handler, directory=str(ROOT / 'docs')))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    BASE = f'http://127.0.0.1:{server.server_port}/vibe-coding/'
print('ตรวจ', BASE)
SIZES = {'320': (320, 640), '360': (360, 740), '1280': (1280, 720)}
PAGES = ['index.html#home', 'index.html#lab', 'index.html#quiz', 'index.html#prompt', 'index.html#project',
         'slides.html', 'starter.html', 'solution.html']


def shot(page, name):
    if args.shots:
        page.screenshot(path=str(pathlib.Path(args.shots) / f'{name}.png'), full_page=True)


def overflow(page):
    return page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')


def files_and_links(page):
    for path in ['', 'learn.js', 'slides.html', 'starter.html', 'solution.html', 'cases.csv']:
        r = page.request.get(BASE + path)
        check(f'/{path} ตอบ 200', r.status == 200, r.status)
        local = ROOT / 'docs' / (path or 'index.html')
        same = r.text().replace('\r\n', '\n') == local.read_text(encoding='utf-8').replace('\r\n', '\n')
        check(f'/{path} ตรงกับไฟล์ใน docs', same, 'เนื้อหาไม่ตรงกับไฟล์ในเครื่อง อาจยัง deploy ไม่เสร็จ')
    page.goto(BASE)
    check('ชื่อคอร์สภาษาไทย', page.title() == 'Vibe Coding สำหรับวิศวกร'
          and 'สำหรับวิศวกร' in page.locator('h1').inner_text())
    seen = {}
    for path in PAGES:
        page.goto(BASE + path)
        for link in page.eval_on_selector_all('a[href]', 'els=>els.map(a=>[a.getAttribute("href"),a.href])'):
            seen[link[1]] = link[0]
    for url, raw in seen.items():
        ok = url.startswith(BASE) and page.request.get(url.split('#')[0]).status == 200
        if ok and '#' in raw and 'slides' not in raw:
            page.goto(url)
            ok = page.locator(f'section[id="{url.split("#")[1]}"]').is_visible()
        check(f'ลิงก์ {raw}', ok, url)


def layout(page, size):
    for path in PAGES:
        page.goto(BASE + path)
        check(f'[{size}] {path} ไม่ล้นแนวนอน', overflow(page) <= 0, overflow(page))
        shot(page, f'{size}-' + path.replace('.html', '').replace('#', '-'))


def navigation(page, size):
    page.goto(BASE)
    for text, target in [('แบบฝึกหัด', '#lab'), ('แบบทดสอบ', '#quiz'), ('บทเรียน', '#home')]:
        page.locator('header nav').get_by_role('link', name=text, exact=True).click()
        page.wait_for_timeout(100)
        visible = page.eval_on_selector_all('main section', 's=>s.filter(x=>!x.hidden).map(x=>"#"+x.id)')
        check(f'[{size}] เมนู {text}', visible == [target] and page.url.endswith(target), visible)
    page.go_back()
    check(f'[{size}] ปุ่มย้อนกลับของเบราว์เซอร์', page.locator('#quiz').is_visible())
    page.locator('header nav').get_by_role('link', name='สไลด์', exact=True).click()
    page.get_by_role('link', name='บทเรียน', exact=True).click()
    check(f'[{size}] กลับจากสไลด์', page.locator('#home').is_visible())
    for name in ['solution.html', 'starter.html']:
        page.goto(BASE + name)
        page.get_by_role('link', name='← บทเรียน').click()
        check(f'[{size}] กลับจาก {name}', page.locator('#home').is_visible())


def slides(page, size):
    page.goto(BASE + 'slides.html')
    counter = page.locator('nav span')
    total = page.locator('section').count()
    check(f'[{size}] สไลด์ 14 หน้า', total == 14, total)
    bad = []
    for n in range(1, total + 1):
        box = page.evaluate('''()=>{const s=[...document.querySelectorAll('section')].find(x=>!x.hidden)
            const last=[...s.children].at(-1).getBoundingClientRect(), nav=document.querySelector('nav').getBoundingClientRect()
            scrollTo(0,document.body.scrollHeight); const end=[...s.children].at(-1).getBoundingClientRect().bottom
            const h=document.documentElement; const w=h.scrollWidth-h.clientWidth; scrollTo(0,0)
            return {hidden:end>nav.top+1,wide:w>0,text:s.querySelector('small').textContent}}''')
        if counter.inner_text() != f'{n} / {total}' or box['hidden'] or box['wide'] or not box['text'].startswith(f'{n:02}'):
            bad.append((n, counter.inner_text(), box))
        if n in (1, 9, 14):
            shot(page, f'{size}-slide{n:02}')
        page.locator('#next').click()
    check(f'[{size}] ไปครบทุกหน้า เนื้อหาไม่ถูกแถบเมนูบัง', not bad, bad)
    for _ in range(4):
        page.locator('#prev').click()
    page.reload()
    check(f'[{size}] รีเฟรชแล้วอยู่หน้าเดิม', counter.inner_text() == '10 / 14', counter.inner_text())
    page.keyboard.press('ArrowLeft')
    check(f'[{size}] ลูกศรซ้าย', counter.inner_text() == '9 / 14', counter.inner_text())
    page.keyboard.press('ArrowRight')
    check(f'[{size}] ลูกศรขวา', counter.inner_text() == '10 / 14', counter.inner_text())
    page.keyboard.press('PageDown')
    check(f'[{size}] รีโมตนำเสนอ (PageDown)', counter.inner_text() == '11 / 14', counter.inner_text())


def slides_pdf(page):
    from pypdf import PdfReader
    page.goto(BASE + 'slides.html')
    data = page.pdf(prefer_css_page_size=True)
    if args.shots:
        (pathlib.Path(args.shots) / 'slides.pdf').write_bytes(data)
    n = len(PdfReader(io.BytesIO(data)).pages)
    check('พิมพ์ PDF ครบ 14 หน้าพอดี', n == 14, n)


def lab(page, size):
    page.goto(BASE + '#lab')
    fields = page.locator('#math input')

    def answer(values):
        for i, v in enumerate(values):
            fields.nth(i).fill(v)
        page.get_by_role('button', name='ตรวจคำตอบ').click()
        return page.locator('#math > output').last.inner_text()
    check(f'[{size}] แบบฝึกหัด 4/4', '4 / 4' in answer(['0.75', '150', '600', '150']))
    result = answer(['0.75', '150', '600', '450'])
    hint = page.locator('#math output.wrong')
    check(f'[{size}] ตอบผิดหนึ่งข้อได้ 3/4 พร้อมคำใบ้', '3 / 4' in result and hint.count() == 1
          and 'ลองอีกครั้ง' in hint.inner_text() and '2 ชั่วโมง' in hint.inner_text(), result)
    shot(page, f'{size}-lab-wrong')
    fields.nth(3).fill('15')
    check(f'[{size}] แก้คำตอบแล้วผลเก่าหาย', hint.count() == 0 or hint.inner_text() == '')


def quiz(page, size):
    page.goto(BASE + '#quiz')
    check(f'[{size}] ยังไม่มีคะแนน ปุ่มล้างต้องซ่อน', page.locator('#clear').is_hidden())
    outline = page.locator('#quiz').evaluate('e=>getComputedStyle(e).outlineStyle')
    check(f'[{size}] ไม่มีกรอบโฟกัสรอบทั้งหน้า', outline == 'none', outline)

    def answer(choices):
        for i, c in enumerate(choices):
            page.locator(f'input[name=q{i}][value="{"กขค".index(c)}"]').check()
        page.get_by_role('button', name='ตรวจคะแนน').click()
        return page.locator('#test > output').inner_text()
    r = answer('ขกคขกค')
    check(f'[{size}] แบบทดสอบ 6/6', r.startswith('6 / 6') and 'ผ่านเกณฑ์' in r, r)
    page.get_by_role('button', name='เริ่มใหม่').click()
    check(f'[{size}] เริ่มใหม่ล้างคำตอบ', page.locator('#test :checked').count() == 0)
    r = answer('กกกกกก')
    check(f'[{size}] แบบทดสอบ 2/6', r.startswith('2 / 6'), r)
    shot(page, f'{size}-quiz-result')
    text = 'ครั้งแรก 6/6 • ล่าสุด 2/6'
    check(f'[{size}] คะแนนครั้งแรกและล่าสุด', page.locator('#scores').inner_text() == text)
    page.reload()
    check(f'[{size}] รีเฟรชแล้วคะแนนยังอยู่', page.locator('#scores').inner_text() == text)
    page.get_by_role('button', name='ล้างประวัติคะแนน').click()
    page.reload()
    check(f'[{size}] ล้างคะแนนได้', page.locator('#scores').inner_text() == '' and page.locator('#clear').is_hidden())


def prompts(page, size):
    page.goto(BASE + '#prompt')
    items = page.locator('#library details')
    source = (ROOT / 'prompts.md').read_text(encoding='utf-8')
    ok = items.count() == 6
    for i in range(items.count()):
        item = items.nth(i)
        if item.get_attribute('open') is None:
            item.locator('summary').click()
        item.locator('button').click()
        page.wait_for_function('b=>b.textContent==="คัดลอกแล้ว"', arg=item.locator('button').element_handle())
        copied = page.evaluate('navigator.clipboard.readText()').replace('\r\n', '\n')
        ok = ok and copied == item.locator('p').text_content() and '> ' + copied in source
    check(f'[{size}] คัดลอกคำสั่ง AI ครบ 6 ข้อ ตรงกับ prompts.md', ok)


def worksheet(page, size):
    page.goto(BASE + '#project')
    areas = page.locator('#work textarea')
    texts = [f'คำตอบช่องที่ {i + 1} กำลังไฟฟ้า ๗๕๐ W × ชั่วโมง\nบรรทัดสอง' for i in range(areas.count())]
    for i, t in enumerate(texts):
        areas.nth(i).fill(t)
    with page.expect_download() as d:
        page.locator('#work button').click()
    saved = pathlib.Path(d.value.path()).read_bytes().decode('utf-8-sig').replace('\r\n', '\n')
    labels = page.eval_on_selector_all('#work label', 'l=>l.map(x=>x.firstChild.textContent)')
    check(f'[{size}] ใบงาน TXT ครบ 5 ช่อง', len(texts) == 5 and d.value.suggested_filename.endswith('.txt')
          and all(t in saved for t in texts + labels), saved[:80])


def starter(page):
    page.goto(BASE + 'starter.html')
    page.get_by_role('button', name='คำนวณ').click()
    text = page.locator('#result').inner_text()
    check('starter.html คงบั๊ก 1,000 เท่า (600000 บาท)', text == '600000 บาท', text)


def solution(page, tmp):
    url = BASE + 'solution.html'
    out, save, rows, status = (page.locator(s) for s in ['output', '#save', 'ol li', '#status'])

    def calc(power, unit, hours, days, rate):
        for name, v in dict(power=power, hours=hours, days=days, rate=rate).items():
            page.locator(f'[name={name}]').fill(v)
        page.locator('[name=unit]').select_option(unit)
        page.get_by_role('button', name='คำนวณ', exact=True).click()
        return out.inner_text()
    page.goto(url)
    check('ปุ่มบันทึกที่ปิดอยู่เห็นต่างจากปุ่มที่กดได้', save.is_disabled()
          and float(save.evaluate('e=>getComputedStyle(e).opacity')) < 1)
    with (ROOT / 'docs/cases.csv').open(encoding='utf-8-sig', newline='') as f:
        cases = list(csv.DictReader(f))
    check('ชุดทดสอบมี 13 กรณี', len(cases) == 13, len(cases))
    for c in cases:
        calc('750', 'W', '8', '25', '4')
        text = calc(c['power'], c['unit'], c['hours_per_day'], c['days'], c['THB_per_kWh'])
        if c['kWh'] == 'error':
            ok = out.get_attribute('class') == 'bad' and save.is_disabled() and 'kWh' not in text
        else:
            want = f"{float(c['kWh']):,.2f} kWh · {float(c['THB']):,.2f} บาท/เดือน"
            ok = text == want and save.is_enabled()
        check(f"เฉลยกรณี {c['id']}", ok, text)
    check('750 W เท่ากับ 0.75 kW', calc('750', 'W', '8', '25', '4') == calc('0.75', 'kW', '8', '25', '4'))
    save.click()
    check('ลดเหลือ 6 ชม. ได้ 450 บาท', '450.00 บาท' in calc('750', 'W', '6', '25', '4'))
    page.locator('[name=hours]').fill('7')
    check('แก้ค่าแล้วผลเก่าหายและปุ่มบันทึกปิด', save.is_disabled() and 'กดคำนวณ' in out.inner_text())
    calc('750', 'W', '6', '25', '4')
    save.click()
    page.reload()
    saved = rows.all_inner_texts()
    check('บันทึกแล้วรีเฟรชยังอยู่ 2 แผน', len(saved) == 2 and '450.00' in saved[0] and '600.00' in saved[1], saved)
    with page.expect_download() as d:
        page.locator('#backup').click()
    backup = tmp / 'energy.json'
    d.value.save_as(backup)
    data = json.loads(backup.read_text(encoding='utf-8'))
    check('ส่งออก JSON เก็บค่าต้นทางและหน่วย', [r['hours'] for r in data] == [6, 8] and data[0]['unit'] == 'W', data)

    def restore(content):
        p = tmp / 'restore.json'
        p.write_bytes(content)
        status.evaluate('e=>e.textContent=""')
        page.locator('#restore').set_input_files(p)
        page.wait_for_function('document.querySelector("#status").textContent!==""')
        return status.inner_text()
    bad = {'[{}]': b'[{}]', 'ไม่ใช่ JSON': b'{oops', 'null': b'null', '[null]': b'[null]',
           'ค่าเป็นข้อความ': b'[{"power":"750","unit":"W","hours":8,"days":25,"rate":4}]',
           'ค่าผิดช่วง': b'[{"power":750,"unit":"W","hours":25,"days":25,"rate":4}]',
           'ดีปนเสีย': json.dumps(data + [{}]).encode(), 'เกิน 50,000 ไบต์': b'[' + b' ' * 50001 + b']',
           'เกิน 20 รายการ': json.dumps(data * 11).encode()}
    for name, content in bad.items():
        text = restore(content)
        kept = page.evaluate('JSON.parse(localStorage.getItem("training.energy.v1"))')
        check(f'ปฏิเสธไฟล์เสีย: {name}', 'ไฟล์ไม่ถูกต้อง' in text and rows.all_inner_texts() == saved and kept == data, text)
    page.evaluate('localStorage.clear()')
    page.reload()
    check('ล้างข้อมูลแล้วประวัติว่าง', rows.count() == 0)
    restore(backup.read_bytes())
    check('นำเข้ากลับได้ 2 แผน', rows.all_inner_texts() == saved)
    page.reload()
    check('นำเข้าแล้วรีเฟรชยังอยู่', rows.all_inner_texts() == saved)
    full = [dict(data[0], hours=h) for h in range(1, 19)]
    restore(json.dumps(full).encode())
    check('เก็บได้ 20 รายการ', rows.count() == 20, rows.count())
    before = rows.all_inner_texts()
    calc('750', 'W', '10', '25', '4')
    page.once('dialog', lambda d: d.dismiss())
    save.click()
    check('ยกเลิกการตัดรายการเก่า ประวัติไม่เปลี่ยน', rows.all_inner_texts() == before and 'ยกเลิก' in status.inner_text())
    page.once('dialog', lambda d: d.accept())
    save.click()
    after = rows.all_inner_texts()
    check('ยืนยันแล้วตัดรายการเก่าสุด', len(after) == 20 and after[1:] == before[:19] and '10 ชม.' in after[0])
    page.evaluate('localStorage.clear()')


with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
    browser = p.chromium.launch(channel='chrome')
    problems = []

    def session(size):
        w, h = SIZES[size]
        ctx = browser.new_context(viewport={'width': w, 'height': h}, locale='th-TH', accept_downloads=True,
                                  is_mobile=w < 700, has_touch=w < 700,
                                  permissions=['clipboard-read', 'clipboard-write'])
        page = ctx.new_page()
        page.set_default_timeout(10000)
        page.on('pageerror', lambda e: problems.append(str(e)))
        page.on('console', lambda m: problems.append(m.text) if m.type == 'error' else None)
        return page
    jobs = [(files_and_links, '1280', ()), (slides_pdf, '1280', ()), (starter, '360', ()),
            (solution, '360', (pathlib.Path(tmp),))]
    jobs += [(f, s, (s,)) for s in SIZES for f in (layout, navigation, slides, lab, quiz, prompts, worksheet)]
    for job, size, extra in jobs:
        page = session(size)
        try:
            job(page, *extra)
        except Exception as e:
            check(f'[{size}] {job.__name__} ทำงานจนจบ', False, str(e).splitlines()[0])
        page.context.close()
    check('ไม่มีข้อผิดพลาดใน Console', not problems, problems)
    browser.close()

print(f'\nไม่ผ่าน {len(failures)} รายการ' if failures else '\nผ่านทั้งหมด')
sys.exit(bool(failures))
