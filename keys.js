const $ = (q) => document.querySelector(q),
  art = $(".art"),
  rig = $(".rig"),
  keys = $(".keys"),
  hint = $(".hint"),
  pause = $("#pause"),
  dialog = $("dialog"),
  film = $("video");
const de = document.documentElement.lang === "de",
  t = (a, b) => (de ? a : b),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
const paths = [
  "M9 6h6q4 0 5 4l2 7q-1 5-6 0H8q-5 5-6 0l2-7q1-4 5-4zM6 12h4M8 10v4m7-3h.1m2.8 2h.1",
  "M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4",
  "M3 4H21V10H3zM3 14H21V20H3zM6 7h1m-1 10h1m5-10h6m-6 10h6",
  "M8 5 5 6Q2 10 2 17l5 2 2-3m7-11 3 1q3 4 3 11l-5 2-2-3M7 16q5 2 10 0M6 8q6-3 12 0M9 11v2m6-2v2",
  "M2 4H22V17H2zM12 17v4m-5 0h10",
  "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6",
  "M3 15v-4a9 9 0 0 1 18 0v4M3 13h4v7H5a2 2 0 0 1-2-2zM21 13h-4v7h2a2 2 0 0 0 2-2z",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  "M3 6H15V18H3zM15 10l6-3v10l-6-3",
  "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M7 4h4v4H7zM13 10h4v4h-4zM6 16h4v4H6z",
  "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7",
  "M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5",
  "M8 5v14M16 5v14",
  "M7 5l11 7-11 7z",
];
function icon(i) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (i === 13 ? 3 : 1.9) +
    '" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[i] +
    '"/></svg>'
  );
}
const names = [
  "Gaming",
  t("Licht", "Lights"),
  "Server",
  "Discord",
  "PC",
  t("Mikrofon", "Mic"),
  "Audio",
  t("Aufnahme", "Record"),
  t("Kamera", "Camera"),
  t("Optionen", "Settings"),
];
const colors = [
  "ff678a",
  "ffd268",
  "54efab",
  "9197ff",
  "63b5ff",
  "45e3b0",
  "57eadb",
  "ff6d68",
  "75c5fa",
  "bdabff",
];
const carriers = ["Amazon", "DHL", "GLS", "Hermes", "DPD", "UPS"],
  hues = ["ffae52", "ffdb51", "8ab4ff", "52daff", "ff708d", "edb979"];
const parcels = [
  [0, 8],
  [1, 0],
  [2, 2],
  [4, 12],
  [5, -1],
  [3, 4],
  [1, 11],
  [0, 6],
  [5, 3],
  [2, 14],
  [4, 5],
  [3, -1],
  [1, 9],
  [0, 1],
  [2, 10],
];
const slots = [
  "14:00–16:00",
  "13:30–14:00",
  "13:45–14:30",
  "14:30–15:30",
  "13:02",
  "13:50–15:00",
  "15:00–16:00",
  "14:00–15:00",
  "13:40–14:00",
  "15:30–17:00",
  "14:00–14:40",
  "12:48",
  "14:15–14:55",
  "13:40–14:15",
  "14:30–16:00",
];
const extras = [
  [
    t("Musik", "Music"),
    "ff8de1",
    "M8 17V6L20 3V15M8 17a3 3 0 1 1-3-3h3m12 1a3 3 0 1 1-3-3h3",
  ],
  [t("Post", "Mail"), "63caff", "M2 5H22V19H2zM2 6l10 8L22 6"],
  [
    t("WLAN", "Wi-Fi"),
    "77ebcb",
    "M2 8q10-9 20 0M5 12q7-7 14 0m-11 4q4-4 8 0m-4 3v1",
  ],
  [t("Ordner", "Files"), "ffba60", "M2 5h8l2 3h10v12H2zM2 11h20"],
  [
    t("Timer", "Timer"),
    "a19aff",
    "M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 6V2M9 2h6m-3 12 4-4",
  ],
  [
    t("Sperren", "Lock"),
    "f58390",
    "M5 10h14v11H5zM8 10V6a4 4 0 1 1 8 0v4m-4 5v2",
  ],
];
const firstExtra = paths.length;
for (const [name, color, path] of extras) {
  names.push(name);
  colors.push(color);
  paths.push(path);
}
for (let i = 15; i < 32; i++) {
  parcels.push([(i + 2) % 6, (7 * i + 4) % 18]);
  const hour = 14 + Math.floor((i - 15) / 4),
    minute = ["00", "15", "30", "45"][i % 4];
  slots.push(hour + ":" + minute + "–" + (hour + 1) + ":" + minute);
}
let size = 15,
  routeIndex = 2;
const everydayCount = () => ({ 6: 3, 15: 10, 32: 16 })[size];
const perRow = () => ({ 6: 3, 15: 5, 32: 8 })[size];
const canMove = () => !reduce.matches && !stopped;
function wave() {
  if (!canMove()) return;
  Array.from(keys.children).forEach((el, i) => {
    const delay = ((i % perRow()) + Math.floor(i / perRow())) * 32;
    el.animate(
      [
        { opacity: 0.23, transform: "translateY(7px) scale(.86)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      {
        duration: 380,
        delay,
        fill: "backwards",
        easing: "cubic-bezier(.15,.75,.2,1)",
      },
    );
  });
}
function showRoute() {
  const p = parcel(routeIndex);
  const journey = $(".journey");
  $("#distance").textContent = p.status;
  $("#routeName").textContent = p.name + " · " + p.time;
  journey.style.setProperty("--tone", "#" + p.color);
  journey.style.setProperty(
    "--progress",
    Math.max(3, 100 - 5 * Math.max(0, p.n)) + "%",
  );
  journey.classList.toggle("arrived", p.n < 0);
}
document.querySelectorAll(".routeNav button:not(#routePause)").forEach(
  (button, i) =>
    (button.onclick = () => {
      routeIndex = (routeIndex + (i ? 1 : 31)) % 32;
      showRoute();
    }),
);
const intro = t(
  "Vorschau · Taste für Details drücken",
  "Preview · Press a key for details",
);
let full = false,
  tick = 0,
  stopped = reduce.matches,
  selected = -1;
const toggles = new Set();
function parcel(i) {
  // Keep a delivery visible for two ticks before the next example.
  const [carrier, start] = parcels[i],
    n = start < 0 ? -1 : ((start - tick + 22) % 20) - 2;
  const name = carriers[carrier],
    time = slots[i],
    status =
      n < 0
        ? t("Zugestellt", "Delivered")
        : n === 0
          ? t("Nächster Stopp", "Next stop")
          : n + " " + (n === 1 ? t("Stopp", "stop") : t("Stopps", "stops"));
  return { name, time, n, status, color: n <= 0 ? "54f5c2" : hues[carrier] };
}
function render() {
  showRoute();
  Array.from(keys.children).forEach((key, i) => {
    const j = full ? i : i - everydayCount();
    let body,
      label,
      color,
      next = false,
      pressed = false;
    if (j < 0) {
      const off = toggles.has(i);
      color = colors[i];
      label = names[i];
      pressed = off;
      body =
        icon(i < 10 ? i : firstExtra + i - 10) + "<small>" + label + "</small>";
      key.className = "key" + (off ? " off" : "");
      if (selected === i)
        hint.textContent =
          t("Vorschau · ", "Preview · ") +
          label +
          " · " +
          (off ? t("Aus", "Off") : t("An", "On"));
    } else {
      const p = parcel(j);
      pressed = i === selected;
      next = p.n === 0;
      color = p.color;
      label = p.name + " · " + p.status + " · " + p.time;
      const state = p.n < 0 ? p.status : t("In Zustellung", "Out for delivery");
      body =
        "<b>" +
        p.name +
        "</b>" +
        (pressed
          ? icon(12) + "<span>" + state + "</span>"
          : p.n < 0
            ? icon(11) + "<span>" + p.status + "</span>"
            : next
              ? icon(10) + "<span>" + p.status + "</span>"
              : "<strong>" +
                p.n +
                "</strong><span>" +
                p.status.split(" ")[1] +
                "</span>") +
        "<span>" +
        p.time +
        "</span>";
      key.className = "key parcel" + (next ? " next" : "");
      if (pressed) hint.textContent = label;
    }
    key.setAttribute("aria-label", label);
    key.setAttribute("aria-pressed", String(pressed));
    if (key.dataset.view !== body) {
      key.style.setProperty("--c", "#" + color);
      key.innerHTML =
        '<span class="cap"><span class="lcd">' + body + "</span></span>";
      key.dataset.view = body;
    }
  });
  if (selected < 0) hint.textContent = intro;
}
function layout() {
  keys.replaceChildren();
  for (let i = 0; i < size; i++) {
    const key = document.createElement("button");
    keys.append(key);
    key.onclick = () => {
      if (!full && i < everydayCount()) {
        if (toggles.has(i)) toggles.delete(i);
        else toggles.add(i);
        selected = i;
      } else {
        selected = selected === i ? -1 : i;
        routeIndex = full ? i : i - everydayCount();
      }
      render();
      key.classList.add("press");
      setTimeout(() => key.classList.remove("press"), 145);
    };
  }
  render();
  wave();
}
document.querySelectorAll(".models button").forEach(
  (b) =>
    (b.onclick = () => {
      if (size === Number(b.dataset.size)) return;
      size = Number(b.dataset.size);
      selected = -1;
      art.dataset.size = size;
      document
        .querySelectorAll(".models button")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      rig.removeAttribute("style");
      if (canMove())
        $(".stage").animate(
          [
            { opacity: 0.45, transform: "translateY(8px) scale(.9)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      layout();
    }),
);
function select(q, fn) {
  const buttons = document.querySelectorAll(q + " button");
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        fn(!!i);
      }),
  );
}
select(".profiles", (active) => {
  full = active;
  selected = -1;
  render();
  wave();
});
select(".shells", (white) => art.classList.toggle("white", white));
function motion() {
  art.classList.toggle("paused", stopped);
  document.body.classList.toggle("still", stopped);
  if (stopped) art.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  pause.innerHTML = icon(stopped ? 14 : 13);
  pause.title = stopped
    ? t("Vorschau starten", "Play preview")
    : t("Vorschau pausieren", "Pause preview");
  pause.setAttribute("aria-label", pause.title);
  $("#routePause").innerHTML = pause.innerHTML;
  $("#routePause").setAttribute("aria-label", pause.title);
  rig.removeAttribute("style");
}
$("#routePause").onclick = () => pause.click();
pause.onclick = () => {
  stopped = !stopped;
  motion();
};
reduce.onchange = () => {
  stopped = reduce.matches;
  motion();
};
motion();
layout();
setInterval(() => {
  if (
    !stopped &&
    !document.hidden &&
    !dialog.open &&
    $(".journey").getBoundingClientRect().bottom > 0
  ) {
    tick = (tick + 1) % 20;
    render();
  }
}, 4800);
const stage = $(".stage");
stage.onpointermove = (e) => {
  if (reduce.matches || stopped || e.pointerType !== "mouse") return;
  const r = stage.getBoundingClientRect();
  rig.style.setProperty(
    "--x",
    15 - (11 * (e.clientY - r.top)) / r.height + "deg",
  );
  rig.style.setProperty(
    "--y",
    -16 + (15 * (e.clientX - r.left)) / r.width + "deg",
  );
};
stage.onpointerleave = () => rig.removeAttribute("style");
$("#film").onclick = () => {
  dialog.showModal();
  film.currentTime = 0;
  film.play().catch(() => {});
};
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onclose = () => film.pause();

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        const node = entry.target;
        if (canMove())
          node.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 560,
              delay: Number(node.dataset.delay),
              easing: "ease-out",
              fill: "backwards",
            },
          );
        observer.unobserve(node);
      }
  },
  { threshold: 0.08 },
);
document
  .querySelectorAll("article,.step,.journey,section h2")
  .forEach((node, i) => {
    node.dataset.delay = node.matches("article,.step") ? (i % 3) * 85 : 0;
    observer.observe(node);
  });
