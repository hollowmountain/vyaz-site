document.documentElement.classList.add('js')
{
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const FONT = '"Sofia Sans Extra Condensed",sans-serif'
// «СТУДИЯ «ВЯЗЬ»» одной рукой: линии [основные, нити поверх, ширина]; высота 160
const VYAZ = {"one":[["M54 34V16Q54 0 38 0H16Q0 0 0 16V144Q0 160 16 160H38Q54 160 54 144V126","M72 0H132M102 0V167.5","M150 -7.5V58Q150 74 166 74H204M204 -7.5V116Q204 132 188 132H170","M236 140V16Q236 0 252 0H266Q282 0 282 16V140M222 167.5V140H296V167.5","M316 -7.5V167.5M370 -7.5V167.5M316 122L370 38","M444 0H414Q398 0 398 16V58Q398 74 414 74H444M444 -7.5V167.5","M508 46L486 80L508 114M534 46L512 80L534 114","M560 -7.5V167.5M560 0H592Q606 0 606 14V56Q606 70 592 70H560M560 70H598Q614 70 614 86V144Q614 160 598 160H560","M688 0H658Q642 0 642 16V58Q642 74 658 74H688M688 -7.5V167.5","M710 32V16Q710 0 726 0H744Q760 0 760 16V58Q760 74 744 74Q766 74 766 96V144Q766 160 750 160H726Q710 160 710 144V128","M792 -7.5V167.5M792 160H820Q836 160 836 144V122Q836 106 820 106H792","M862 46L884 80L862 114M888 46L910 80L888 114"],[["M114 132H90","M190 132H80"],["M384 126H356","M417 74Q417 126 388 126H342"],["M653 86Q650 122 626 126H600","M661 74Q661 126 626 126H584"],["M674 74H702","M658 74H746"],["M752 106H780","M738 106H794"]],910],"top":[["M54 34V16Q54 0 38 0H16Q0 0 0 16V144Q0 160 16 160H38Q54 160 54 144V126","M72 0H132M102 0V167.5","M150 -7.5V58Q150 74 166 74H204M204 -7.5V116Q204 132 188 132H170","M236 140V16Q236 0 252 0H266Q282 0 282 16V140M222 167.5V140H296V167.5","M316 -7.5V167.5M370 -7.5V167.5M316 122L370 38","M444 0H414Q398 0 398 16V58Q398 74 414 74H444M444 -7.5V167.5"],[["M114 132H90","M190 132H80"],["M384 126H356","M417 74Q417 126 388 126H342"]],444],"bot":[["M22 46L0 80L22 114M48 46L26 80L48 114","M74 -7.5V167.5M74 0H106Q120 0 120 14V56Q120 70 106 70H74M74 70H112Q128 70 128 86V144Q128 160 112 160H74","M202 0H172Q156 0 156 16V58Q156 74 172 74H202M202 -7.5V167.5","M224 32V16Q224 0 240 0H258Q274 0 274 16V58Q274 74 258 74Q280 74 280 96V144Q280 160 264 160H240Q224 160 224 144V128","M306 -7.5V167.5M306 160H334Q350 160 350 144V122Q350 106 334 106H306","M376 46L398 80L376 114M402 46L424 80L402 114"],[["M167 86Q164 122 140 126H114","M175 74Q175 126 140 126H98"],["M188 74H216","M172 74H260"],["M266 106H294","M252 106H308"]],424]}

/* ---------- узоры высотой 11 петель: старые и новые ---------- */
const pic = s => { const r = s.split('/'); return [r[0].length, (x, y) => r[y][x] === '#'] }
const M = {
  romb: [11, (x, y) => { const a = Math.abs(x - 5), b = Math.abs(y - 5), d = a + b; return d === 5 || d === 3 || d < 2 || (a === 5 && b > 3) || (b === 5 && a > 3) }],
  star: [11, (x, y) => { const p = Math.abs(x - 5), q = Math.abs(y - 5), a = Math.max(p, q), b = Math.min(p, q); return b > 0 && a !== b && a + b < 8 }],
  code: [21, (x, y) => { const k = Math.abs(y - 5), s = 12 - Math.round(y * .4); return x === k || x === k + 1 || x === s || x === s - 1 || x === 20 - k || x === 19 - k }],
  cursor: pic('#......../##......./###....../####...../#####..../######.../#######../####...../##.##..../#...##.../....##...'),
  chat: pic('.###########./#############/##.........##/##.........##/##.#..#..#.##/##.........##/#############/.###########./...###......./...##......../...#.........'),
  play: pic('#############/#...........#/#...#.......#/#...###.....#/#...#####...#/#...#######.#/#...#####...#/#...###.....#/#...#.......#/#...........#/#############'),
  link: pic('.####......../##..##......./#....#......./#....#......./##..#####..../.####...##.../...##...####./....#####..##/.......#....#/.......##..##/........####.'),
  spark: pic('......#....../......#....../.....###...../.....###...../...#######.../#############/...#######.../.....###...../.....###...../......#....../......#......'),
  card: pic('###########/#.........#/#..#####..#/#..#...#..#/#..#...#..#/#..#####..#/#.........#/#.#######.#/#.........#/#.#####...#/###########')
}

/* ---------- петля ---------- */
const PAL = {
  red: [['#c4161c', '#a50f16', '#d8343a'], ['#ffffff', '#d9d3d3', '#ffffff'], ['#b01219', '#940c12', '#c4262c'], ['#1c4fa0', '#153d80', '#2f66bd']],
  blue: [['#1c4fa0', '#153d80', '#2f66bd'], ['#ffffff', '#cfd8e6', '#ffffff'], ['#184690', '#123672', '#2a5cb0'], ['#c4161c', '#a50f16', '#d8343a']],
  // спокойные фоны частей: узор тон в тон
  tred: [['#c4161c', '#b8141a', '#c81c22'], ['#b3131a', '#a81017', '#b8191f']],
  tblue: [['#1c4fa0', '#184890', '#2053a5'], ['#174389', '#133b7a', '#1b4990']],
  twhite: [['#ffffff', '#f8f2f2', '#ffffff'], ['#f9e4e5', '#f3d8da', '#fbeaea']],
  tgreen: [['#0c5a3b', '#0a4f34', '#0e6141'], ['#0f6b47', '#0c5e3e', '#127550']],
  tice: [['#e3ebf7', '#dce5f4', '#e6edf8'], ['#d7e2f4', '#cedbf0', '#dce6f5']]
}
const sprites = (name, cw, ch, dpr) => PAL[name].map(([a, dark, lite]) => {
  const c = document.createElement('canvas'), w = Math.ceil(cw * dpr), h = Math.ceil(ch * dpr * 1.5); c.width = w; c.height = h
  const q = c.getContext('2d'); q.lineCap = 'round'
  const leg = (s, col, lw, dx) => { q.strokeStyle = col; q.lineWidth = w * lw; q.beginPath(); q.moveTo(w / 2 + s * w * .33 + dx, h * .2); q.lineTo(w / 2 + s * w * .15 + dx, h * .72); q.stroke() }
  for (const s of [-1, 1]) { leg(s, dark, .36, 0); leg(s, a, .27, -w * .02); if (w > 9) leg(s, lite, .07, -w * .06) }
  return c
})

/* ---------- фон части: бесшовный лоскут ---------- */
const TILE = {
  romby: [24, (x, y) => { const d = Math.abs(x - 12) + Math.abs(y - 12), e = Math.min(x, 24 - x) + Math.min(y, 24 - y); return d === 12 || d === 5 || d < 2 || e === 5 || e < 2 }],
  zvezdy: [28, (x, y) => M.star[1](x - 1, y - 1) && x < 12 && y < 12 || M.star[1](x - 15, y - 15) && x > 14 && x < 26 && y > 14 && y < 26 || (x % 14 === 6 && y % 14 === 6)],
  glad: [8, () => false],
  uzor: [136, (x, y) => { // полоса над формой: значки из шапки и синий зигзаг
    if (y === 1 || y === 15 || y === 23) return 1
    if (y > 2 && y < 14) for (const k of ['star', 'cursor', 'romb', 'chat', 'star', 'code', 'play']) { const m = M[k]; if (x < m[0]) return m[1](x, y - 3); x -= m[0]; if (x < 6) return 0; x -= 6 }
    if (y > 16 && y < 22) { const z = Math.abs(x % 8 - 4); return z === y - 17 ? 1 : z > y - 17 ? 3 : 0 }
    return 0
  }, 25, 6, 5],
  kresty: [20, (x, y) => { const f = (a, b) => Math.abs(a) + Math.abs(b) < 2; return f(x - 5, y - 5) || f(x - 15, y - 15) }]
}
const tiles = () => {
  const dpr = Math.min(2, devicePixelRatio || 1), made = {}
  // лоскут вяжем, только когда часть страницы уже близко: иначе на телефоне долгий старт
  const near = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { near.unobserve(e.target); put(e.target) } }, {rootMargin: '900px 0px'})
  const put = el => {
    const key = el.dataset.tile
    if (!made[key]) {
      const [col, pat] = key.split(' '), [n, on, m = n, cw = 9, ch = 8] = TILE[pat], sp = sprites(col, cw, ch, dpr), c = document.createElement('canvas')
      c.width = n * cw * dpr; c.height = m * ch * dpr
      const q = c.getContext('2d'); q.fillStyle = PAL[col][0][1]; q.fillRect(0, 0, c.width, c.height)
      for (let y = -1; y <= m; y++) for (let x = 0; x < n; x++) q.drawImage(sp[+on(x, (y + m) % m)], x * cw * dpr, (y - .25) * ch * dpr)
      made[key] = [`url(${c.toDataURL()})`, `${n * cw}px ${m * ch}px`]
    }
    el.style.backgroundImage = made[key][0]; el.style.backgroundSize = made[key][1]
  }
  for (const el of $$('[data-tile]')) near.observe(el)
}

/* ---------- вязаное полотно ---------- */
class Cloth {
  constructor(cv) {
    this.cv = cv; this.g = cv.getContext('2d'); this.kind = cv.dataset.cloth; this.pal = cv.dataset.pal || 'red'
    this.word = cv.dataset.text || ''; this.heat = new Map(); this.w = 0; this.seen = this.kind === 'hero'
    this.R = this.kind === 'hero' ? 60 : 38
    this.ro = new ResizeObserver(() => { const w = cv.clientWidth; if (w !== this.w) { const first = !this.w; this.w = w; this.setup(first && this.seen) } })
    this.ro.observe(cv)
    if (!this.seen) { this.io = new IntersectionObserver(e => { if (e[0].isIntersecting) { this.io.disconnect(); this.seen = true; this.setup(true) } }, {threshold: .35}); this.io.observe(cv) }
    if (this.kind === 'hero' && !calm && matchMedia('(hover:hover) and (pointer:fine)').matches) cv.addEventListener('pointermove', e => this.touch(e))
  }
  setup(anim) {
    const b = this.cv.getBoundingClientRect(), dpr = this.dpr = Math.min(2, devicePixelRatio || 1)
    if (!b.width || !b.height) { this.w = 0; return } // размеров ещё нет: свяжем, когда появятся
    this.cv.width = b.width * dpr; this.cv.height = b.height * dpr
    // узкий экран: два слова друг под другом одной ширины, и ряды мельче
    if (this.kind === 'hero') { this.two = b.width < 900 && !this.word; this.R = this.two ? 78 : 60 }
    this.ch = b.height / this.R; this.cw = this.ch * 1.12
    const need = this.kind === 'hero' && this.word ? Math.max(this.word.length * 8 + 22, 60) : this.kind === 'hero' ? 60 : this.word.length * 9 + 8
    if (b.width / this.cw < need) this.cw = b.width / need
    this.C = Math.ceil(b.width / this.cw)
    this.g.fillStyle = PAL[this.pal][0][1]; this.g.fillRect(0, 0, this.cv.width, this.cv.height)
    this.spr = sprites(this.pal, this.cw, this.ch, dpr); this.plan()
    cancelAnimationFrame(this.raf); this.heat.clear()
    if (!calm && (anim || !this.seen)) { const m = this.map; this.map = m.map(() => new Uint8Array(this.C)); this.rows(0, this.R); this.map = m; if (anim) this.knit(0, this.R) }
    else this.rows(0, this.R)
  }
  row(y) { const {g, spr, cw, ch, dpr} = this; for (let x = 0; x < this.C; x++) g.drawImage(spr[this.map[y][x]], Math.round(x * cw * dpr), Math.round((y - .25) * ch * dpr)) }
  rows(a, b) { for (let y = a; y < b; y++) this.row(y) }
  // спица идёт туда и обратно: петли появляются по ряду, а не целыми рядами
  knit(from, to) {
    cancelAnimationFrame(this.raf)
    if (calm) return this.rows(from, to)
    const {g, spr, cw, ch, dpr, C} = this, total = (to - from) * C, ms = Math.min(1500, (to - from) * 24), t0 = performance.now(); let done = 0
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / ms), goal = Math.round(total * (1 - (1 - p) ** 2))
      while (done < goal) { const y = from + Math.floor(done / C), k = done % C, x = (y - from) % 2 ? C - 1 - k : k; g.drawImage(spr[this.map[y][x]], Math.round(x * cw * dpr), Math.round((y - .25) * ch * dpr)); done++ }
      if (done < total) this.raf = requestAnimationFrame(step)
    }
    step()
    // вкладка в фоне не рисует кадры: довязываем сразу, чтобы полотно не осталось пустым
    clearTimeout(this.end); this.end = setTimeout(() => { if (done < total) { cancelAnimationFrame(this.raf); done = total; this.rows(from, to) } }, ms + 500)
  }
  // под курсором петли приподнимаются, как если провести рукой по вязаному
  touch(e) {
    const b = this.cv.getBoundingClientRect(), cx = (e.clientX - b.left) / this.cw, cy = (e.clientY - b.top) / this.ch
    for (let y = Math.max(1, Math.floor(cy - 4)); y < Math.min(this.R - 1, cy + 4); y++) for (let x = Math.max(0, Math.floor(cx - 5)); x < Math.min(this.C, cx + 5); x++) {
      const h = 1 - Math.hypot(x - cx, y - cy) / 5; if (h > .05) this.heat.set(y * 1000 + x, Math.max(h, this.heat.get(y * 1000 + x) || 0)) }
    if (!this.hot) { this.hot = true; requestAnimationFrame(() => this.cool()) }
  }
  cool() {
    if (!this.heat.size) { this.hot = false; return } // имя сменили, пока петли были приподняты
    const {g, spr, cw, ch, dpr} = this
    let x0 = 1e4, x1 = 0, y0 = 1e4, y1 = 0
    for (const k of this.heat.keys()) { const y = Math.floor(k / 1000), x = k % 1000; x0 = Math.min(x0, x - 2); x1 = Math.max(x1, x + 2); y0 = Math.min(y0, y - 2); y1 = Math.max(y1, y + 2) }
    const at = (k, s, l) => { const y = Math.floor(k / 1000), x = k % 1000; if (y < 0 || y >= this.R || x >= this.C) return; const i = spr[this.map[y][x]]; g.drawImage(i, x * cw * dpr - i.width * (s - 1) / 2, (y - .25) * ch * dpr - i.height * (s - 1) / 2 - l, i.width * s, i.height * s) }
    this.clean(x0, y0, x1, y1)
    for (const [k, h] of [...this.heat].sort((a, b) => a[0] - b[0])) { if (h < .04) { this.heat.delete(k); continue } at(k, 1 + h * .55, h * ch * dpr * .5); this.heat.set(k, h * .9) }
    if (this.heat.size) requestAnimationFrame(() => this.cool()); else { this.clean(x0, y0, x1, y1); this.hot = false }
  }
  // стереть кусок и связать заново: без этого поверх старых петель остаётся их тень
  clean(x0, y0, x1, y1) {
    const {g, cw, ch, dpr, C, R} = this; x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(C - 1, x1); y1 = Math.min(R - 1, y1)
    g.save(); g.beginPath(); g.rect(Math.round(x0 * cw * dpr), Math.round(y0 * ch * dpr), Math.ceil((x1 - x0 + 1) * cw * dpr), Math.ceil((y1 - y0 + 1) * ch * dpr)); g.clip()
    g.fillStyle = PAL[this.pal][0][1]; g.fillRect(0, 0, this.cv.width, this.cv.height)
    for (let y = Math.max(0, y0 - 1); y <= Math.min(R - 1, y1 + 1); y++) for (let x = Math.max(0, x0 - 1); x <= Math.min(C - 1, x1 + 1); x++) g.drawImage(this.spr[this.map[y][x]], Math.round(x * cw * dpr), Math.round((y - .25) * ch * dpr))
    g.restore()
  }
  raster(C, H, draw) { const c = document.createElement('canvas'); c.width = C; c.height = H; const q = c.getContext('2d', {willReadFrequently: true}); draw(q); const d = q.getImageData(0, 0, C, H).data; return (x, y) => d[(y * C + x) * 4 + 3] > 105 }
  // слово высотой h петель; точки над Ё и дугу над Й вяжем отдельно, чтобы не слипались
  text(q, str, cx, y, h, max, wide = 1.3) {
    q.font = '700 100px ' + FONT
    const base = str.replace(/Ё/g, 'Е').replace(/Й/g, 'И'), top = base === str ? 0 : 4, cap = q.measureText('Н').actualBoundingBoxAscent, full = q.measureText(base).width, k = (h - top) / cap
    const w = Math.min(Math.round(full * k * wide), max), x0 = Math.round(cx - w / 2), sx = w / full
    q.setTransform(sx, 0, 0, k, x0, y + h); q.fillText(base, 0, 0)
    const at = [...str].map((c, i) => [c, q.measureText(base.slice(0, i)).width + q.measureText(base[i]).width / 2]); q.setTransform(1, 0, 0, 1, 0, 0)
    for (const [c, m] of at) { const x = Math.round(x0 + m * sx); if (c === 'Ё') { q.fillRect(x - 3, y, 2, 2); q.fillRect(x + 1, y, 2, 2) } if (c === 'Й') { q.fillRect(x - 3, y, 1, 1); q.fillRect(x + 2, y, 1, 1); q.fillRect(x - 2, y + 1, 4, 1) } }
    return w
  }
  quote(q, x, cy, s, dir) { q.setTransform(1, 0, 0, 1, 0, 0); for (const o of [0, s * .75]) for (let i = -s; i <= s; i++) q.fillRect(Math.round(x + dir * (Math.abs(i) * .8 + o)), Math.round(cy + i), 2, 1) }
  logo(q, part, x, y, w, h) {
    const [W, O, len] = VYAZ[part]
    q.setTransform(w / (len + 16), 0, 0, h / 176, x + 8 * w / (len + 16), y + 8 * h / 176); q.lineJoin = 'round'
    q.lineWidth = 16; for (const d of W) q.stroke(new Path2D(d))
    for (const [a, b] of O) { q.globalCompositeOperation = 'destination-out'; q.lineWidth = 27; q.stroke(new Path2D(a)); q.globalCompositeOperation = 'source-over'; q.lineWidth = 16; q.stroke(new Path2D(b)) }
    q.setTransform(1, 0, 0, 1, 0, 0)
  }
  plan() {
    const {C, R} = this, mid = C / 2; let on, l, r
    if (this.kind === 'hero') {
      const H = R - 30; this.T0 = 18; this.TH = H
      on = this.raster(C, H, q => {
        if (this.word) { const h = Math.min(H, 30), y = Math.round((H - h) / 2), w = this.text(q, this.word, mid, y, h, C - 22); this.quote(q, mid - w / 2 - 9, y + 16, 5, 1); this.quote(q, mid + w / 2 + 8, y + 16, 5, -1); l = mid - w / 2 - 13; r = mid + w / 2 + 13 }
        else if (!this.two) { const w = Math.min(Math.round(H * .893 * 926 / 176), C - 8), x = Math.round(mid - w / 2); this.logo(q, 'one', x, 0, w, H); l = x - 4; r = x + w + 4 }
        else { const h = Math.floor((H - 3) / 2), w = Math.min(C - 8, Math.round(h * 2.9)), x = Math.round(mid - w / 2); this.logo(q, 'top', x, 0, w, h); this.logo(q, 'bot', x, H - h, w, h); l = x - 4; r = x + w + 4 }
      })
    } else { this.T0 = 6; this.TH = 24; on = this.raster(C, 24, q => { const w = this.text(q, this.word, mid, 0, 24, C - 6, 1.45); l = mid - w / 2 - 4; r = mid + w / 2 + 4 }) }
    const seq = ['star', 'cursor', 'romb', 'chat', 'star', 'code', 'romb', 'play'].map(k => M[k]), len = seq.reduce((s, m) => s + m[0] + 5, 0), off = Math.floor(mid - len / 2), strip = []
    for (let x = 0; x < C; x++) { let k = (((x - off) % len) + len) % len; for (const m of seq) { if (k < m[0]) { strip[x] = [m[1], k]; break } k -= m[0]; if (k < 5) break; k -= 5 } }
    const {T0, TH} = this, hero = this.kind === 'hero', line = hero ? [1, 15, R - 10, R - 2] : [1, 3, 32], zz = hero ? R - 8 : 33
    this.map = []
    for (let y = 0; y < R; y++) { const row = new Uint8Array(C); this.map.push(row)
      for (let x = 0; x < C; x++) {
        if (line.includes(y)) row[x] = 1
        else if (hero && y > 2 && y < 14) row[x] = strip[x] && strip[x][0](strip[x][1], y - 3) ? 1 : 0
        else if (y >= T0 && y < T0 + TH) { if (on(x, y - T0)) row[x] = 1; else if ((x < l || x > r) && ((x + y) % 6 === 0 || (x - y + 600) % 6 === 0)) row[x] = 2 }
        else if (y >= zz && y < zz + 5) { const z = Math.abs((((x - Math.floor(mid)) % 8) + 8) % 8 - 4); row[x] = z === y - zz ? 1 : z > y - zz ? 3 : 0 }
      } }
  }
}
const cloths = $$('[data-cloth]').filter(c => c.dataset.cloth === 'hero').map(c => new Cloth(c))
const later = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { later.unobserve(e.target); new Cloth(e.target) } }, {rootMargin: '500px 0px'})
for (const c of $$('[data-cloth="num"]')) later.observe(c)
// маленькие узоры в каталоге
for (const c of $$('canvas[data-motif]')) {
  const [n, on] = M[c.dataset.motif], d = 6; c.width = n * d; c.height = 11 * d
  const q = c.getContext('2d'); q.fillStyle = '#c4161c'; q.lineCap = 'round'; q.strokeStyle = '#c4161c'; q.lineWidth = 2.2
  for (let y = 0; y < 11; y++) for (let x = 0; x < n; x++) if (on(x, y)) { q.beginPath(); q.moveTo(x * d + 1.2, y * d + 1); q.lineTo(x * d + 2.4, y * d + 5.6); q.moveTo(x * d + 4.8, y * d + 1); q.lineTo(x * d + 3.6, y * d + 5.6); q.stroke() }
}
tiles()

/* ---------- вязаный самолётик у формы: летит к форме и тянет за собой нить ---------- */
class Samolet {
  constructor(cv) {
    this.cv = cv; this.g = cv.getContext('2d'); this.box = cv.parentElement; this.p = calm ? 1 : 0
    new ResizeObserver(() => { const w = this.box.clientWidth, o = this.box.getBoundingClientRect().left; if (w && (w !== this.w || o !== this.o)) { this.w = w; this.o = o; this.setup() } }).observe(this.box)
    if (!calm) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); this.fly() } }, {threshold: .5}); io.observe(this.box) }
  }
  // строчка петель вдоль линии
  chain(g, pts, size, col, dark) {
    for (const [c, lw] of [[dark, .62], [col, .44]]) { g.strokeStyle = c; g.lineWidth = size * lw; g.lineCap = 'round'; g.beginPath()
      for (let i = 0; i < pts.length - 1; i++) { const [x, y] = pts[i], [u, v] = pts[i + 1], l = Math.hypot(u - x, v - y) || 1, a = (u - x) / l * size, b = (v - y) / l * size
        for (const k of [-1, 1]) { g.moveTo(x - a * .45 - k * b * .42, y - b * .45 + k * a * .42); g.lineTo(x + a * .3 - k * b * .08, y + b * .3 + k * a * .08) } }
      g.stroke() }
  }
  line(a, b, step) { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); return Array.from({length: n + 1}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]) }
  // узор из петель с центром в точке
  motif(g, name, x, y, c, pal, i) { const [n, on] = M[name], sp = sprites(pal, c, c * .92, this.dpr)[i]; for (let r = 0; r < 11; r++) for (let q = 0; q < n; q++) if (on(q, r)) g.drawImage(sp, x + (q - n / 2) * c, y + (r - 5.7) * c * .92, sp.width / this.dpr, sp.height / this.dpr) }
  setup() {
    const dpr = this.dpr = Math.min(2, devicePixelRatio || 1), W = this.w, H = this.H = this.box.clientHeight, O = this.o, cv = this.cv
    cv.style.cssText = `left:${-O}px;width:${W + O}px;height:${H + 80}px`; cv.width = (W + O) * dpr; cv.height = (H + 80) * dpr // запас снизу, чтобы в полёте не обрезало крыло
    const k = W * .64 / 1113, m = 10, P = ([x, y]) => [m + (x + 1113) * k, m + (y + 182) * k] // чертёж в единицах эскиза, нос в нуле
    const N = P([0, 0]), F = P([-1113, -182]), B = P([-963, 47]), T = P([-1082, 330]), I = P([-850, 236]), G = P([-727, 545])
    const st = Math.max(3.4, W * .0088), b = this.bmp = document.createElement('canvas'), bw = 1113 * k + 2 * m, bh = 727 * k + 2 * m
    b.width = Math.ceil(bw * dpr); b.height = Math.ceil(bh * dpr); const q = b.getContext('2d'); q.scale(dpr, dpr)
    const mid = (a, c, t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t], sp = sprites('red', st, st * .92, dpr)
    const panel = (pts, i, shade, inner) => {
      q.save(); q.beginPath(); pts.forEach(([x, y], j) => j ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.clip()
      q.fillStyle = PAL.red[i][1]; q.fillRect(0, 0, bw, bh)
      for (let y = 0; y < bh; y += st * .92) for (let x = 0; x < bw; x += st) q.drawImage(sp[i], x, y, sp[i].width / dpr, sp[i].height / dpr)
      if (shade) { const s = q.createLinearGradient(B[0], B[1], N[0], N[1]); s.addColorStop(0, 'rgba(60,0,6,.42)'); s.addColorStop(1, 'rgba(60,0,6,.1)'); q.fillStyle = s; q.fillRect(0, 0, bw, bh) }
      if (inner) inner(); q.restore()
    }
    const white = (a, c) => this.chain(q, this.line(a, c, st * 1.02), st, '#fff', '#dcc9ca'), red = (a, c) => this.chain(q, this.line(a, c, st * 1.02), st * 1.15, '#c4161c', '#a50f16')
    panel([N, B, T, I], 2, true)
    panel([N, F, B], 0, false, () => { for (const t of [.2, .42]) { const c = mid(mid(F, B, .6), N, t); this.motif(q, 'star', c[0], c[1], st * (1 - t) * .62, 'red', 1) } })
    panel([N, I, G], 0, false, () => { for (const t of [.19, .45, .62]) { const c = mid(mid(I, G, .42), N, t); this.motif(q, 'star', c[0], c[1], st * (1 - t) * (t > .6 ? .95 : 1.2), 'red', 1) } })
    for (const [a, c] of [[N, F], [F, B], [B, T], [T, I], [I, G], [G, N]]) red(a, c)
    const off = (a, c, d) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]), x = -(c[1] - a[1]) / l * d, y = (c[0] - a[0]) / l * d; return [[a[0] + x, a[1] + y], [c[0] + x, c[1] + y]] }
    const e1 = off(N, F, -st * 2.1), e2 = off(G, N, -st * 2.1)
    white(mid(...e1, .27), mid(...e1, .93)); white(mid(...e2, .07), mid(...e2, .8)); white(mid(B, N, .02), mid(B, N, .9)); white(T, I); white(I, mid(I, N, .87))
    // где самолётик стоит в конце и куда привязана нить
    this.at = [O + W - bw + m, 0]; this.hx = T[0]; this.hy = T[1]
    const X = x => O + x * W, Y = y => y * H, tx = this.at[0] + T[0], ty = this.at[1] + T[1]
    const D = [[0, Y(.97)], [O * .5 + X(0) * .5, Y(.99)], [X(.17), Y(.97)], [X(.24), Y(.82)], [X(.3), Y(.69)], [X(.27), Y(.54)], [X(.18), Y(.54)], [X(.08), Y(.54)], [X(.06), Y(.7)], [X(.14), Y(.8)], [X(.23), Y(.91)], [tx - W * .06, ty + H * .2], [tx, ty]]
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('d', D.map(([x, y], i) => (i === 0 ? 'M' : i === 1 ? 'C' : ' ') + x + ' ' + y).join(''))
    const L = path.getTotalLength(), n = this.n = Math.round(L / (st * 1.12)); this.st = st
    this.pts = Array.from({length: n + 1}, (_, i) => { const p = path.getPointAtLength(L * i / n); return [p.x, p.y] })
    // куда смотрит нос в каждой точке пути; угол копим без скачков, чтобы петля прошла целиком
    let a = 0; this.ang = this.pts.map(([x, y], i) => { const [u, v] = this.pts[Math.min(n, i + 3)], [w, z] = this.pts[Math.max(0, i - 3)], t = Math.atan2(v - z, u - w); a += Math.atan2(Math.sin(t - a), Math.cos(t - a)); return a })
    // снежинки вокруг не двигаются: рисуем один раз
    const f = this.fon = document.createElement('canvas'); f.width = cv.width; f.height = cv.height; const z = f.getContext('2d'); z.scale(dpr, dpr)
    this.motif(z, 'star', X(.13), Y(.16), st * .95, 'blue', 0); this.motif(z, 'star', X(.92), Y(.8), st * .8, 'blue', 0); this.motif(z, 'star', X(.55), Y(.93), st * .62, 'red', 0)
    this.draw(this.p)
  }
  draw(p) {
    const {g, dpr, pts, n, bmp: b} = this, last = Math.max(1, Math.round(n * p))
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.fon, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.chain(g, pts.slice(0, last + 1), this.st * .95, '#c4161c', '#a50f16')
    if (p >= 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(b, Math.round(this.at[0] * dpr), Math.round(this.at[1] * dpr)); return }
    const [x, y] = pts[last], z = Math.max(0, (p - .72) / .28), e = z * z * (3 - 2 * z), turn = Math.round(this.ang[n] / 6.283) * 6.283, a = (this.ang[last] + .3) * (1 - e) + turn * e, k = .36 + .64 * p ** 3
    g.translate(x, y); g.rotate(a); g.scale(k, k); g.drawImage(b, -this.hx, -this.hy, b.width / dpr, b.height / dpr)
  }
  fly() {
    const t0 = performance.now(), ms = 2800, done = () => { this.p = 1; this.draw(1) }
    const step = () => { if (this.p >= 1) return; const t = Math.min(1, (performance.now() - t0) / ms); if (t >= 1) return done(); this.p = 1 - (1 - t) ** 2; this.draw(this.p); requestAnimationFrame(step) }
    step(); setTimeout(done, ms + 400) // вкладка в фоне не рисует кадры: сразу ставим на место
  }
}
for (const c of $$('[data-samolet]')) new Samolet(c)

/* ---------- каталог: нажатая строка остаётся на месте, даже если выше неё закрылся длинный список ---------- */
for (const s of $$('.cat summary')) s.addEventListener('click', e => {
  e.preventDefault(); const d = s.parentElement, y = s.getBoundingClientRect().top, open = !d.open
  for (const o of $$('.cat details')) o.open = false
  d.open = open; const top = s.getBoundingClientRect().top
  if (Math.abs(top - y) > 1) scrollTo({top: scrollY + top - y, behavior: 'instant'})
})

/* ---------- новогодняя версия: цены примерно на 30% выше, до ровных тысяч, но не дороже 15 000, и снег по странице ---------- */
for (const sw of $$('[data-ng]')) {
  const box = sw.closest('.ceny'), ask = box.querySelector('[data-z]'), z0 = ask.dataset.z; let cv, raf
  const snow = on => {
    cancelAnimationFrame(raf); if (cv) { cv.remove(); cv = null } if (!on || calm) return
    cv = document.createElement('canvas'); cv.className = 'sneg'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv)
    const dpr = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d')
    // луч из ствола и пар веточек [где на луче, длина]; центр: 0 пусто, 1 звёздочка, 2 шестиугольник
    const F = [[[[.42, .3], [.66, .24], [.86, .13]], 1], [[[.5, .36], [.78, .2]], 2], [[[.34, .18], [.56, .3], [.78, .18]], 0], [[[.62, .34]], 2]]
    const flake = ([vet, mid], r) => {
      const k = document.createElement('canvas'), z = Math.ceil(r * 2.3 * dpr); k.width = k.height = z; const q = k.getContext('2d'); q.translate(z / 2, z / 2); q.scale(dpr, dpr); q.strokeStyle = '#3f74c4'; q.lineCap = q.lineJoin = 'round'; q.lineWidth = Math.max(1.1, r * .085)
      for (let a = 0; a < 6; a++) { q.save(); q.rotate(a * Math.PI / 3); q.beginPath(); q.moveTo(0, 0); q.lineTo(0, -r); for (const [t, l] of vet) for (const d of [-1, 1]) { q.moveTo(0, -r * t); q.lineTo(d * r * l * .87, -r * (t + l * .5)) } q.stroke()
        if (mid) { const m = r * (mid === 1 ? .2 : .3); q.beginPath(); q.moveTo(0, -m); q.lineTo(m * .866, -m / 2); q.stroke() } q.restore() }
      return k
    }
    const kinds = [9, 13, 18, 11, 15, 23].map((r, i) => flake(F[i % 4], r))
    let W, H; const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr }; fit()
    const P = Array.from({length: W < 700 ? 18 : 38}, (_, i) => ({x: Math.random() * W, y: Math.random() * H - H, v: 24 + i % 6 * 7 + Math.random() * 12, a: Math.random() * 6, r: Math.random() * 6, w: (Math.random() - .5) * .7, k: kinds[i % 6]}))
    let t0 = performance.now(); const step = t => { if (!cv) return; if (innerWidth !== W || innerHeight !== H) fit(); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; g.clearRect(0, 0, cv.width, cv.height); for (const p of P) { p.y += p.v * dt; p.a += dt; if (p.y > H + 50) { p.y = -50; p.x = Math.random() * W } p.r += p.w * dt; g.setTransform(1, 0, 0, 1, (p.x + Math.sin(p.a) * 16) * dpr, p.y * dpr); g.rotate(p.r); g.drawImage(p.k, -p.k.width / 2, -p.k.height / 2) } g.setTransform(1, 0, 0, 1, 0, 0); raf = requestAnimationFrame(step) }; raf = requestAnimationFrame(step)
  }
  const set = () => { const on = sw.checked; for (const b of box.querySelectorAll('[data-n]')) b.textContent = 'от\u00a0' + (on ? Math.min(15000, Math.round(b.dataset.n * 1.3 / 1000) * 1000) : +b.dataset.n).toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽'; box.classList.toggle('zima', on); for (const b of box.querySelectorAll('[data-n]')) { const t = b.closest('li').querySelector('div span'); t.dataset.t = t.dataset.t || t.textContent; t.textContent = t.dataset.t + (on && b.dataset.n * 1.3 > 15500 ? ', новогодний вид входит в цену' : '') } ask.dataset.z = on ? z0.replace(/\.$/, ', новогодняя версия.') : z0; snow(on) }
  sw.checked = false; sw.addEventListener('change', set)
}

/* ---------- обложки вяжутся сверху вниз, когда до них долистали ---------- */
// обложка закрыта, пока не связалась, и браузер откладывает её загрузку: просим заранее
const early = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { early.unobserve(e.target); for (const i of e.target.querySelectorAll('img')) i.loading = 'eager' } }, {rootMargin: '1200px 0px'})
for (const k of $$('.knit')) early.observe(k)
const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }, {threshold: .2})
for (const e of $$('.knit,.steps,.sys,.bo')) io.observe(e)

/* ---------- нить: идёт по полю страницы и тянется за прокруткой ---------- */
const threads = $$('.thread')
if (threads.length && matchMedia('(min-width:1180px)').matches) {
  const NS = 'http://www.w3.org/2000/svg', items = []
  const lay = () => { items.length = 0
    for (const [i, box] of threads.entries()) {
      const w = box.clientWidth, h = box.clientHeight, L = 26, Rr = w - 26, a = i % 2 ? L : Rr, b = i % 2 ? Rr : L, s = i % 2 ? 1 : -1
      const end = h - 46, wave = []; let y = 0, k = 1
      while (y + 260 < end - 60) { wave.push(`S${a - s * 16 * k} ${y + 170} ${a} ${y + 260}`); y += 260; k = -k }
      const d = `M${a} -2${wave.join('')}L${a} ${end - 60}C${a} ${end + 12} ${a + s * 70} ${end} ${a + s * 150} ${end}L${b - s * 150} ${end}C${b - s * 60} ${end} ${b} ${end - 6} ${b} ${h + 2}`
      box.innerHTML = ''
      const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', w); svg.setAttribute('height', h)
      for (const c of ['y1', 'y2']) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', c); svg.append(p) }
      const cp = document.createElementNS(NS, 'mask'); cp.id = 'th' + i; cp.setAttribute('maskUnits', 'userSpaceOnUse'); cp.setAttribute('x', 0); cp.setAttribute('y', -10); cp.setAttribute('width', w); cp.setAttribute('height', h + 20)
      const mp = document.createElementNS(NS, 'path'); mp.setAttribute('d', d); mp.setAttribute('fill', 'none'); mp.setAttribute('stroke', '#fff'); mp.setAttribute('stroke-width', 14); cp.append(mp); svg.prepend(cp)
      svg.querySelector('.y2').setAttribute('mask', `url(#th${i})`); box.append(svg)
      const len = mp.getTotalLength(); items.push({box, len, ps: [svg.querySelector('.y1'), mp]})
      for (const p of items[items.length - 1].ps) { p.style.strokeDasharray = len; p.style.strokeDashoffset = calm ? 0 : len }
    }
    move() }
  let busy = false
  const move = () => { busy = false; if (calm) return
    for (const it of items) { const b = it.box.getBoundingClientRect(); if (b.bottom < -200 || b.top > innerHeight + 100) continue
      const p = Math.min(1, Math.max(0, (innerHeight * .72 - b.top) / b.height)); for (const e of it.ps) e.style.strokeDashoffset = it.len * (1 - p) } }
  addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(move) } }, {passive: true})
  let pw = 0; const ro = new ResizeObserver(() => { const k = threads.map(t => t.clientWidth + 'x' + t.clientHeight).join(); if (k !== pw) { pw = k; lay() } }); for (const t of threads) ro.observe(t)
}

/* ---------- ролик: в кадре тихо крутится, звук по кнопке ---------- */
for (const box of $$('.film')) {
  const v = box.querySelector('video'), b = box.querySelector('.snd'); let mine = false, held = false // held: человек сам поставил на паузу
  const sound = on => { v.muted = !on; b.textContent = on ? 'Выключить звук' : 'Смотреть со звуком'; b.setAttribute('aria-pressed', on) }
  b.hidden = false; v.controls = false; v.muted = true; v.loop = true
  b.addEventListener('click', () => { const on = v.muted; if (on) v.currentTime = 0; sound(on); mine = true; held = false; v.play() })
  v.addEventListener('click', () => { mine = true; held = !v.paused; held ? v.pause() : v.play() })
  const save = navigator.connection && navigator.connection.saveData
  new IntersectionObserver(e => { if (!e[0].isIntersecting) { v.pause(); if (!v.muted) sound(false) } else if (!held && (!calm && !save || mine)) v.play().catch(() => {}) }, {threshold: .4}).observe(v)
}

// короткие товарные ролики крутятся без звука, только пока они на экране
let stop = false
const sb = document.getElementById('stopclips')
if (sb) { sb.hidden = calm; sb.addEventListener('click', () => { stop = !stop; sb.textContent = stop ? 'Включить движение' : 'Остановить движение'; for (const v of $$('.clip video')) stop ? v.pause() : v.play().catch(() => {}) }) }
for (const v of $$('.clip video')) {
  const slow = navigator.connection && navigator.connection.saveData
  if (calm || slow) { v.controls = true; continue }
  new IntersectionObserver(e => e[0].isIntersecting && !stop ? v.play().catch(() => {}) : v.pause(), {threshold: .25}).observe(v)
}

/* ---------- страница коннектора: окно разговора ---------- */
const chat = document.getElementById('chat')
if (chat) {
  const T = [
    ['Сколько продали вчера?', ['Заказы Wildberries', 'Заказы Ozon', 'Прошлая неделя'], [
      'Вчера 127 заказов на 182 320 ₽. Это на 12% больше, чем в тот же день неделю назад.',
      {h: ['Площадка', 'Заказов', 'Сумма'], r: [['Wildberries', '86', '118 420 ₽'], ['Ozon', '41', '63 900 ₽'], ['Вместе', '127', '182 320 ₽']]},
      'Больше всего взяли льняную наволочку, 13 штук на 11 570 ₽, и серый плед, 9 штук на 13 050 ₽.',
      'Рост дал Ozon: там с понедельника идёт акция, и плед в ней участвует. На Wildberries всё ровно.']],
    ['Что скоро закончится?', ['Остатки Wildberries', 'Остатки Ozon', 'Склад в 1С', 'Продажи за 14 дней'], [
      'Два товара закончатся раньше чем через неделю.',
      {h: ['Товар', 'Осталось', 'Уходит в день', 'Хватит'], r: [['Плед серый', '23', '8', '3 дня'], ['Наволочка лён', '61', '12', '5 дней'], ['Полотенце большое', '140', '9', '15 дней']]},
      'На своём складе в 1С лежат ещё 400 серых пледов. Отгрузите сегодня: приёмка занимает около двух дней, и товар встанет ровно к нулю.',
      'Наволочек на складе нет. Швейному цеху нужно задание, ткань под него есть.']],
    ['Какая реклама тратит зря?', ['Кампании Wildberries', 'Расход', 'Заказы с рекламы'], [
      'Одна кампания из трёх. Она потратила почти в три раза больше, чем продала.',
      {h: ['Кампания', 'Расход', 'Продажи', 'Доля'], r: [['Пледы, поиск', '3 900 ₽', '1 450 ₽', '269%'], ['Пледы, карточки', '4 100 ₽', '27 550 ₽', '15%'], ['Текстиль, полка', '6 700 ₽', '48 200 ₽', '14%']]},
      'В «Пледы, поиск» деньги уходят на запрос «плед детский». Детских пледов у вас нет, люди открывают карточку и уходят. Исключите этот запрос, остальные работают.']],
    ['Сколько зарабатываем на пледе?', ['Цена', 'Удержания площадки', 'Себестоимость из 1С'], [
      'С каждого серого пледа остаётся 263 ₽, это 18% от цены.',
      {h: ['Строка', 'На штуку'], r: [['Цена', '1 450 ₽'], ['Комиссия площадки', '−290 ₽'], ['Доставка', '−110 ₽'], ['Хранение', '−15 ₽'], ['Реклама', '−75 ₽'], ['Себестоимость', '−610 ₽'], ['Налог', '−87 ₽'], ['Остаётся', '263 ₽']]},
      'Себестоимость взята из последней закупки пряжи в декабре. Если скидка по акции дойдёт до 24%, плед начнёт продаваться в ноль.']],
    ['Хватит материала на 200 пледов?', ['Спецификация пледа', 'Остатки материалов', 'Заказы поставщикам'], [
      'Нет. Не хватает пряжи и пакетов, этикеток достаточно.',
      {h: ['Материал', 'Нужно', 'Есть', 'Не хватает'], r: [['Пряжа', '240 кг', '180 кг', '60 кг'], ['Этикетки', '200', '1 500', 'хватает'], ['Пакеты', '200', '90', '110']]},
      'Сейчас можно связать 150 штук, если докупить пакеты. Пряжа уже заказана у поставщика, 100 кг, приедут в четверг.']],
    ['Куда ушли деньги в ноябре?', ['Банк', 'Касса', 'Статьи расходов'], [
      'Потратили 2 980 000 ₽, это на 9% больше, чем в октябре.',
      {h: ['Статья', 'Сумма'], r: [['Закупки', '1 240 000 ₽'], ['Зарплата', '860 000 ₽'], ['Реклама', '420 000 ₽'], ['Налоги', '310 000 ₽'], ['Аренда', '150 000 ₽']]},
      'Выросли закупки: пряжу взяли на два месяца вперёд. Остальные статьи почти не изменились.',
      'Этот ответ видят только владелец и финансист. Менеджеру помощник скажет, что деньги ему не открыты.']],
    ['По каким запросам нас находят?', ['Поисковые запросы', 'Место в выдаче', 'Заказы'], [
      'Лучше всего продаёт «плед вязаный», хотя ищут его вдвое реже, чем «плед на диван».',
      {h: ['Запрос', 'Ищут в неделю', 'Место', 'Заказов'], r: [['плед на диван', '48 200', '14', '38'], ['плед вязаный', '21 700', '6', '52'], ['плед серый', '9 400', '3', '41']]},
      'По «плед на диван» вы на 14-м месте, туда долистывают не все. Добавьте в название слово «диван»: сейчас его нет ни в названии, ни в описании.']],
    ['Ответь на плохой отзыв', ['Новые отзывы', 'Карточка товара', 'Прошлые ответы'], [
      'Новый отзыв, две звезды: «Плед хороший, но пришёл без упаковки, весь в пыли».',
      'Подготовил ответ:',
      {q: 'Здравствуйте! Спасибо, что написали. Плед должен приезжать в плотном пакете, здесь мы недосмотрели. Оформите, пожалуйста, возврат, мы отправим новый. Упаковку на складе уже проверяем.'},
      'Ничего не отправил. Прочитайте, поправьте, если нужно, и напишите «отправляй».',
      'За неделю это третья жалоба на упаковку, все из одной поставки.']]]
  const log = document.getElementById('log'), keys = document.getElementById('keys'), say = document.getElementById('sayit'), title = document.getElementById('ctitle')
  let run = 0
  const el = (tag, cls, t) => { const d = document.createElement(tag); if (cls) d.className = cls; if (t) d.textContent = t; return d }
  const wait = ms => new Promise(res => setTimeout(res, calm ? 0 : ms))
  const down = () => { log.scrollTop = log.scrollHeight }
  const ask = async (i, fast) => {
    const me = ++run, [q, src, parts] = T[i], off = () => me !== run, w = ms => fast ? Promise.resolve() : wait(ms)
    for (const b of keys.children) b.setAttribute('aria-pressed', b === keys.children[i])
    title.textContent = q
    const row = keys.scrollWidth > keys.clientWidth ? keys : keys.parentElement, k = keys.children[i]; if (row.scrollWidth > row.clientWidth) row.scrollTo({left: row.scrollLeft + k.getBoundingClientRect().left - row.getBoundingClientRect().left - 16, behavior: calm || fast ? 'auto' : 'smooth'})
    log.textContent = ''; say.textContent = ''
    if (!calm && !fast) { for (let n = 1; n <= q.length; n++) { say.textContent = q.slice(0, n); await w(18); if (off()) return } await w(160); if (off()) return }
    say.textContent = 'Следующий вопрос: ' + T[(i + 1) % T.length][0]
    log.append(el('div', 'me', q))
    const a = el('div', 'ans'), st = el('ul', 'src'); a.append(st); log.append(a)
    for (const x of src) { const li = el('li', 'go', x); st.append(li); down(); await w(380); if (off()) return; li.className = '' }
    for (const p of parts) {
      if (typeof p === 'string') { const d = el('p'); a.append(d); if (calm || fast) d.textContent = p; else { const ws = p.split(' '); for (let n = 1; n <= ws.length; n++) { d.textContent = ws.slice(0, n).join(' '); if (n % 2) { down(); await w(34); if (off()) return } } } }
      else if (p.q) { a.append(el('blockquote', '', p.q)); down(); await w(350); if (off()) return }
      else { const box = el('div', 'tb'), t = el('table'), h = el('tr'); for (const c of p.h) { const th = el('th', '', c); th.scope = 'col'; h.append(th) } const hd = el('thead'); hd.append(h); const b = el('tbody'); t.append(hd, b); box.append(t); a.append(box)
        for (const row of p.r) { const tr = el('tr'); row.forEach(c => tr.append(el('td', '', c))); b.append(tr); down(); await w(70); if (off()) return } }
    }
    a.append(el('p', 'end', 'Данные на сегодня, 09:12')); down()
  }
  T.forEach(([q], i) => { const b = el('button', '', q); b.type = 'button'; b.onclick = () => ask(i); keys.append(b) })
  document.getElementById('next').onclick = () => ask(([...keys.children].findIndex(b => b.getAttribute('aria-pressed') === 'true') + 1) % T.length)
  ask(0, true) // окно сразу с разговором, не пустое
}

/* ---------- линии коннектора точно от середины каждой строки ---------- */
for (const sys of $$('.sys')) {
  const [ul1, s1, mid, s2, ul2] = sys.children
  const lay = () => {
    if (getComputedStyle(s1).transform !== 'none') return // телефон: колонки стоят друг под другом
    for (const [ul, svg, right] of [[ul1, s1, false], [ul2, s2, true]]) {
      const b = svg.getBoundingClientRect(), m = mid.getBoundingClientRect(), cy = m.top + m.height / 2 - b.top, w = b.width, ps = svg.querySelectorAll('path')
      svg.setAttribute('viewBox', `0 0 ${w} ${b.height}`);
      [...ul.children].forEach((li, i) => { const r = li.getBoundingClientRect(), y = r.top + r.height / 2 - b.top, k = w * .5
        const d = right ? `M0 ${cy}C${k} ${cy} ${w - k} ${y} ${w} ${y}` : `M0 ${y}C${k} ${y} ${w - k} ${cy} ${w} ${cy}`
        for (const p of [ps[i * 2], ps[i * 2 + 1]]) if (p) p.setAttribute('d', d) })
    }
  }
  const ro = new ResizeObserver(lay); ro.observe(sys); document.fonts.ready.then(lay)
}

/* ---------- карточка товара: слайды ---------- */
const lenta = document.getElementById('lenta')
if (lenta) { const big = lenta.querySelector('.kadr img')
  for (const b of $$('.mini button', lenta)) b.addEventListener('click', () => { const im = b.querySelector('img'); big.src = im.src; big.alt = b.getAttribute('aria-label'); for (const x of $$('.mini button', lenta)) x.setAttribute('aria-pressed', x === b) }) }

/* ---------- заявка ---------- */
const brief = document.getElementById('brief')
if (brief) {
  const stat = document.getElementById('bstat'), btn = brief.querySelector('.btn'), kon = brief.kontakt, zad = brief.zadacha, lab = document.getElementById('l-kontakt')
  const WAY = {Telegram: ['Имя в Telegram', '@imya', 'text', 'off'], Почта: ['Адрес почты', 'imya@pochta.ru', 'email', 'email']}
  const err = (el, t) => { document.getElementById(el.getAttribute('aria-describedby')).textContent = t; if (t) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); return t }
  const bad = el => {
    if (el.type === 'checkbox') return el.checked ? '' : 'Без согласия мы не можем записать ваш контакт'
    const v = el.value.trim(); if (el === brief.imya) return v ? '' : 'Напишите, как к вам обращаться'
    if (!v) return 'Без контакта не сможем ответить'
    if (brief.gde.value === 'Почта') return /^\S+@\S+\.\S+$/.test(v) ? '' : 'Похоже, в адресе ошибка'
    // имя без @, ссылка t.me или номер: примем всё, по чему можно найти человека
    return /[a-z][a-z0-9_]{3,}/i.test(v) || v.replace(/\D/g, '').length >= 10 ? '' : 'Имя пишется латиницей, например @ivan_petrov'
  }
  const must = 'pismo' in brief.dataset ? [] : [brief.imya, kon, brief.soglasie].filter(Boolean)
  for (const el of must) el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => { if (el.hasAttribute('aria-invalid')) err(el, bad(el)) })
  const pismo = 'pismo' in brief.dataset
  for (const i of brief.querySelectorAll('[name=gde]')) i.addEventListener('change', () => {
    if (pismo) { btn.dataset.znak = i.value === 'Telegram' ? 'tg' : 'mail'; btn.textContent = i.value === 'Telegram' ? 'Отправить в Telegram' : 'Отправить письмом'; stat.textContent = i.value === 'Telegram' ? 'Откроется наш бот. Отвечаем там сами.' : 'Откроется ваша почта с готовым текстом.'; return }
    const [t, ph, type, ac] = WAY[i.value]; lab.textContent = t; kon.placeholder = ph; kon.type = type; kon.autocomplete = ac; err(kon, '') })
  // если отправка не прошла, заявка не пропадает: то же самое письмом
  const chto = () => [...brief.querySelectorAll('[name="chto[]"]:checked')].map(i => i.value).join(', ')
  const body = () => [brief.imya.value.trim() && 'Имя: ' + brief.imya.value.trim(), kon && 'Ответить: ' + brief.gde.value + ', ' + kon.value, chto() && 'Нужно: ' + chto(), zad.value.trim() && '\n' + zad.value.trim()].filter(Boolean).join('\n')
  const letter = () => 'mailto:' + brief.dataset.mail + '?subject=' + encodeURIComponent('Заявка с сайта') + '&body=' + encodeURIComponent(body())
  brief.addEventListener('submit', async e => {
    e.preventDefault(); if (btn.disabled) return
    const wrong = must.filter(el => err(el, bad(el))); if (wrong.length) { wrong[0].focus(); return }
    // режим «письмо»: сайт ничего не принимает и не хранит, человек отправляет сам из своей почты
    if (pismo) {
      if (!chto() && !zad.value.trim()) { stat.textContent = 'Отметьте, что нужно, или напишите пару слов о задаче.'; zad.focus(); return }
      if (brief.gde.value === 'Telegram') {
        // отметки бот узнает из ссылки, а текст Telegram так передать не даёт: копируем
        const code = {сайт: 's', бот: 'b', ролик: 'r', 'карточки товаров': 'k', автоматизация: 'a', другое: 'd'}, bot = brief.dataset.bot
        dispatchEvent(new Event('zayavka'))
        const url = 'https://t.me/' + bot + '?start=z-' + [...brief.querySelectorAll('[name="chto[]"]:checked')].map(i => code[i.value]).join('')
        const has = zad.value.trim() || brief.imya.value.trim(), put = has ? navigator.clipboard?.writeText(body()).then(() => true, () => false) : null
        const w = open(url, '_blank'); if (w) w.opener = null
        const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'откройте @' + bot
        const did = has ? await put : null
        stat.replaceChildren((has ? did ? 'Текст скопирован. В боте нажмите «Старт», вставьте его и отправьте.' : 'В боте нажмите «Старт» и напишите нам.' : 'В боте нажмите «Старт», и мы увидим, что вы отметили.') + ' Не открылся? Тогда ', a, ' или выберите «Почта».'); return
      }
      dispatchEvent(new Event('zayavka'))
      const full = body()
      if (letter().length > 1900) { // почтовые программы обрезают или не открывают длинные ссылки
        try { await navigator.clipboard.writeText(full); location.href = letter().split('&body=')[0]; stat.textContent = 'Текст длинный, поэтому мы его скопировали. Вставьте в письмо и отправьте на ' + brief.dataset.mail + '.' } catch { stat.textContent = 'Текст длинный, почта его не откроет. Скопируйте его и пришлите на ' + brief.dataset.mail + '.' }
        return
      }
      location.href = letter()
      const b = document.createElement('button'); b.type = 'button'; b.className = 'kak'; b.textContent = 'скопируйте текст'
      b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(full); stat.textContent = 'Текст скопирован. Пришлите его на ' + brief.dataset.mail + '.' } catch { stat.textContent = 'Скопировать не вышло. Напишите нам на ' + brief.dataset.mail + '.' } })
      stat.replaceChildren('Осталось нажать «Отправить» в своей почте. Если она не открылась, ', b, ' и пришлите на ' + brief.dataset.mail + '.'); return
    }
    btn.disabled = true; btn.textContent = 'Отправляем…'; stat.textContent = ''
    try {
      const r = await fetch(brief.action, {method: 'POST', body: new URLSearchParams(new FormData(brief)), signal: AbortSignal.timeout(15000)}), j = await r.json()
      if (!r.ok || !j.ok) throw 0
      const d = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p'); d.className = 'brief gotovo'; d.tabIndex = -1
      h.textContent = 'Заявка у нас'; p.textContent = 'Ответим сюда: ' + brief.gde.value + ', ' + kon.value.trim() + '.'; d.append(h, p)
      if (j.proba) { const n = document.createElement('p'); n.className = 'note'; n.textContent = 'Проба: сайт ещё не опубликован, заявка сохранена на этом компьютере.'; d.append(n) }
      brief.replaceWith(d); d.focus({preventScroll: true}); d.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'center'})
    } catch {
      btn.disabled = false; btn.textContent = 'Отправить ещё раз'
      const a = document.createElement('a'); a.href = letter(); a.textContent = 'отправьте письмом'; stat.replaceChildren('Не получилось отправить. Всё написанное на месте: попробуйте ещё раз или ', a, '.')
    }
  })
  let auto = '' // что подставили мы, а не человек
  for (const a of $$('[data-chto]')) a.addEventListener('click', () => { const c = brief.querySelector('[value="' + a.dataset.chto + '"]'); if (c) c.checked = true; if (zad.value.trim() === auto && !auto.includes(a.dataset.z)) zad.value = auto = (auto + ' ' + a.dataset.z).trim() })

}

/* ---------- сайт в окне листается вместе со страницей ---------- */
const wins = $$('.win .sc')
if (wins.length && !calm) {
  let busy = false
  const mv = () => { busy = false; for (const w of wins) { const b = w.getBoundingClientRect(); if (b.bottom < -50 || b.top > innerHeight + 50) continue
    const im = w.firstElementChild, room = Math.max(0, im.offsetHeight - w.clientHeight), p = Math.min(1, Math.max(0, (innerHeight * .75 - b.top) / (innerHeight * .75 + b.height * .5)))
    im.style.transform = `translateY(${-room * p}px)` } }
  const on = () => { if (!busy) { busy = true; requestAnimationFrame(mv) } }
  addEventListener('scroll', on, {passive: true}); addEventListener('load', on); on()
} else for (const w of wins) w.style.overflowY = 'auto'


/* ---------- телефон: кнопка заявки внизу, пока не видно шапку и саму форму ---------- */
const niz = document.querySelector('.niz'), zone = document.getElementById('svyaz')
if (niz && zone) {
  const seen = new Set(), eye = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); niz.classList.toggle('on', !seen.size) })
  for (const x of [document.querySelector('header'), document.querySelector('.pervoe'), zone, document.querySelector('footer')]) if (x) eye.observe(x)
}
}
