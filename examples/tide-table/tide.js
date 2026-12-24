// Sample tide: four real constituents (speeds in degrees per hour) with made-up size and phase.
const PARTS = [
  { speed: 28.984104, size: 1.55, phase: 40 }, // Moon, twice a day
  { speed: 30.0, size: 0.5, phase: 75 }, // Sun, twice a day
  { speed: 15.041069, size: 0.18, phase: 110 },
  { speed: 13.943036, size: 0.14, phase: 20 },
];
const MEAN = 2.6;
const BAR = 1.2;
const SPARE = 0.5;
const TOP = 5.2;
const MIN = 60_000;

const level = (ms) =>
  PARTS.reduce((sum, p) => sum + p.size * Math.cos(((p.speed * ms) / 3_600_000 - p.phase) * (Math.PI / 180)), MEAN);

const $ = (id) => document.getElementById(id);
const clock = (ms) => new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const meters = (m) => `${m.toFixed(1)} m`;
const span = (ms) => {
  const total = Math.max(1, Math.round(ms / MIN));
  const h = Math.floor(total / 60);
  return h ? `${h} h ${String(total % 60).padStart(2, "0")} min` : `${total} min`;
};
const dayStart = (offset = 0) => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset).getTime();
};

let draught = 1.4;
const need = () => BAR + draught + SPARE;

/** Finds the next time the water passes the depth we need. */
function nextChange(from) {
  const deep = level(from) >= need();
  for (let t = from; t < from + 36 * 60 * MIN; t += MIN) if (level(t) >= need() !== deep) return t;
  return null;
}

function windows(start) {
  const list = [];
  for (let i = 0; i < 1440; i++) {
    if (level(start + i * MIN) < need()) continue;
    const last = list.at(-1);
    if (last && last[1] === i - 1) last[1] = i;
    else list.push([i, i]);
  }
  return list;
}

function turns(start) {
  const list = [];
  for (let i = 1; i < 1440; i++) {
    const [a, b, c] = [-1, 0, 1].map((d) => level(start + (i + d) * MIN));
    if ((b >= a && b > c) || (b <= a && b < c)) list.push({ i, height: b, high: b > c });
  }
  return list;
}

/** Path of the water surface, from minute a to minute b, in a box of 1440 by TOP. */
function area(start, a = 0, b = 1440, step = 10) {
  let d = `M${a} ${TOP}`;
  for (let i = a; i < b; i += step) d += `L${i} ${(TOP - level(start + i * MIN)).toFixed(3)}`;
  return `${d}L${b} ${(TOP - level(start + b * MIN)).toFixed(3)}L${b} ${TOP}Z`;
}

const HOURS = [
  [0, [19, 33, 58], [10, 20, 36]],
  [4.5, [19, 33, 58], [10, 20, 36]],
  [6.5, [242, 180, 140], [61, 100, 112]],
  [9, [191, 225, 238], [29, 106, 128]],
  [16, [191, 225, 238], [29, 106, 128]],
  [18.5, [238, 154, 118], [74, 79, 102]],
  [20.5, [19, 33, 58], [10, 20, 36]],
  [24, [19, 33, 58], [10, 20, 36]],
];
function light(hour) {
  const i = Math.max(0, HOURS.findIndex(([h]) => h > hour) - 1);
  const [from, to] = [HOURS[i], HOURS[i + 1]];
  const k = (hour - from[0]) / (to[0] - from[0]);
  return [1, 2].map((c) => from[c].map((v, n) => Math.round(v + (to[c][n] - v) * k)));
}
const brightness = (rgb) => {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const start = dayStart();
const minuteNow = () => Math.min(1439, Math.floor((Date.now() - start) / MIN));
let minute = minuteNow();
let following = true;

function drawMoment() {
  const t = start + minute * MIN;
  const height = level(t);
  const deep = height >= need();
  const change = nextChange(t);
  const rising = level(t + MIN) > height;
  const wait = change && span(change - t);

  $("answer").textContent = following
    ? deep
      ? change ? `Cross in the next ${wait}` : "Cross any time today"
      : change ? `Wait ${wait}` : "Too shallow all day"
    : deep
      ? `Clear at ${clock(t)}`
      : `Too shallow at ${clock(t)}`;
  const direction = rising ? "rising" : "falling";
  const over = Math.max(0, height - BAR);
  const then = !change ? "" : deep ? ` Too shallow from ${clock(change)}.` : ` Deep enough from ${clock(change)}.`;
  $("detail").textContent = `${meters(over)} over the bar and ${direction}.${then}`;

  const [sky, sea] = light(minute / 60);
  const root = document.querySelector(".sea").style;
  root.setProperty("--sky", `rgb(${sky})`);
  root.setProperty("--sea", `rgb(${sea})`);
  root.setProperty("--on-sky", brightness(sky) > 0.18 ? "#08121c" : "#ffffff");
  $("head").style.left = `${(minute / 1440) * 100}%`;
  $("head").style.setProperty("--y", `${(1 - height / TOP) * 100}%`);
  $("scrub").value = minute;
  $("scrub").setAttribute("aria-valuetext", `${clock(t)}, ${meters(over)} over the bar`);
  $("back").hidden = following;
}

function drawDay() {
  const limit = TOP - need();
  $("curve").setAttribute("viewBox", `0 0 1440 ${TOP}`);
  $("water").setAttribute("d", area(start));
  // The longest wait of the day is where the label has room.
  const edges = [[-1, -1], ...windows(start), [1440, 1440]];
  const waits = edges.slice(1).map(([from], i) => [edges[i][1], from]);
  const [from, to] = waits.sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
  const label = $("need").firstElementChild;
  $("need").style.top = `${(limit / TOP) * 100}%`;
  label.textContent = `Your keel needs ${meters(need() - BAR)}`;
  label.style.left = `${((from + to) / 2 / 1440) * 100}%`;
  $("turns").innerHTML = turns(start)
    .filter(({ i }) => i > 90 && i < 1350)
    .map(({ i, height, high }) => `<p class="turn"${high ? " data-high" : ""} style="left:${(i / 1440) * 100}%;top:${(1 - height / TOP) * 100}%"><b>${clock(start + i * MIN)}</b>${high ? "High" : "Low"} ${meters(height)}</p>`)
    .join("");
}

function drawWeek() {
  $("week").innerHTML = Array.from({ length: 7 }, (_, n) => {
    const from = dayStart(n);
    const name = n === 0 ? "Today" : n === 1 ? "Tomorrow" : new Date(from).toLocaleDateString("en-GB", { weekday: "long" });
    const open = windows(from);
    const times = open.map(([a, b]) => `${a === 0 ? "00:00" : clock(from + a * MIN)} to ${b === 1439 ? "24:00" : clock(from + b * MIN)}`);
    const deep = open.map(([a, b]) => `<path class="deep" d="${area(from, a, b + 1)}"/>`).join("");
    return `<li><b>${name}</b><svg viewBox="0 0 1440 ${TOP}" preserveAspectRatio="none" aria-hidden="true"><path class="thin" d="${area(from)}"/>${deep}</svg><span>${times.join("<br>") || "Too shallow all day"}</span></li>`;
  }).join("");
}

function setDraught(value) {
  draught = value;
  const input = $("draught");
  $("draughtValue").textContent = meters(value);
  input.setAttribute("aria-valuetext", meters(value));
  input.style.setProperty("--fill", `${((value - input.min) / (input.max - input.min)) * 100}%`);
  drawDay();
  drawMoment();
  drawWeek();
}

$("scrub").addEventListener("input", (event) => {
  following = false;
  minute = +event.target.value;
  drawMoment();
});
$("draught").addEventListener("input", (event) => setDraught(+event.target.value));

let frame = 0;
$("back").addEventListener("click", () => {
  const [from, to, began] = [minute, minuteNow(), performance.now()];
  const time = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 520;
  cancelAnimationFrame(frame);
  $("scrub").focus({ preventScroll: true });
  const move = (now) => {
    const k = Math.min(1, (now - began) / time);
    minute = Math.round(from + (to - from) * (1 - (1 - k) ** 4));
    following = k === 1;
    drawMoment();
    if (k < 1) frame = requestAnimationFrame(move);
  };
  frame = requestAnimationFrame(move);
});
setInterval(() => {
  if (!following) return;
  minute = minuteNow();
  drawMoment();
}, 30_000);

setDraught(draught);
