/* Gemeinsame Helfer: Pixel-Sprites und 8-Bit-Sound */
const PAL = {
  R:"#e63946", d:"#9b1d2a", W:"#f4efe0", K:"#15122b", Y:"#ffd23f",
  C:"#3ad7ff", G:"#5be37d", P:"#ff8fab", O:"#ff9f1c"
};

function sprite(rows, scale = 4, pal = PAL) {
  const h = rows.length, w = rows[0].length;
  let r = "";
  rows.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== "." && pal[c]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[c]}"/>`;
  }));
  return `<svg class="sprite" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${r}</svg>`;
}

const HEART = [
  "..RR.RR..",
  ".RRRRRRR.",
  "RRWRRRRRR",
  "RRRRRRRRR",
  ".RRRRRRR.",
  "..RRRRR..",
  "...RRR...",
  "....R...."
];
const HEART_EMPTY = HEART.map(r => r.replace(/R/g, "d").replace(/W/g, "d"));

const BOSS = [
  ".....RRRRRR.....",
  ".....RddddR.....",
  ".....RddddR.....",
  "..RRRRRRRRRRRR..",
  ".RRKKKRRRRKKKRR.",
  "RRRRWWRRRRWWRRRR",
  "RRRRWKRRRRWKRRRR",
  "RRRRRRRRRRRRRRRR",
  ".RRRRRRRRRRRRRR.",
  "..RRRWWWWWWRRR..",
  "...RRKWKWKWKRR..",
  "....RRRRRRRR....",
  "......RRRR......",
  ".......RR......."
];

const PERSON = [
  "..XXX..",
  ".XXXXX.",
  ".XXXXX.",
  "..XXX..",
  ".XXXXX.",
  "X.XXX.X",
  "X.XXX.X",
  "..X.X..",
  "..X.X.."
];
const person = (color, scale = 5) =>
  sprite(PERSON.map(r => r.replace(/X/g, "Z")), scale, { Z: color });

/* Sound: nur nach Tipp, kurz, leise */
let _ac, muted = false;
function beep(freq = 440, dur = .09, type = "square", vol = .05) {
  if (muted) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = _ac.createOscillator(), g = _ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = vol; g.gain.exponentialRampToValueAtTime(.0001, _ac.currentTime + dur);
    o.connect(g); g.connect(_ac.destination); o.start(); o.stop(_ac.currentTime + dur);
  } catch (e) {}
}
const sfx = {
  ok:   () => { beep(660, .08); setTimeout(() => beep(990, .12), 80); },
  bad:  () => { beep(180, .18, "sawtooth"); },
  hit:  () => { beep(320, .06, "square"); setTimeout(() => beep(520, .09), 60); },
  win:  () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .14), i * 110)),
  tap:  () => beep(480, .05)
};

function retrigger(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
const $ = (s, r = document) => r.querySelector(s);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
