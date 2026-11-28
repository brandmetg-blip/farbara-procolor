(() => {
  /* RADNO VREME — izmenite ovde. 0 = nedelja, 1 = ponedeljak … null = zatvoreno */
  const HOURS = {
    1: ["07:00", "17:00"],
    2: ["07:00", "17:00"],
    3: ["07:00", "17:00"],
    4: ["07:00", "17:00"],
    5: ["07:00", "17:00"],
    6: ["07:00", "14:00"],
    0: null,
  };
  const DAYS = ["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"];

  // Header + mobile menu
  const header = document.getElementById("header");
  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 40);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const setMenu = open => { burger.setAttribute("aria-expanded", String(open)); menu.classList.toggle("open", open); };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  // Reveal on scroll
  const targets = document.querySelectorAll(".sec-top, .tile, .tiles-note, .panel, .steps li, .review, .faq-head, .faq-list, .loc-info, .loc-map, .fact");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  targets.forEach((el, i) => {
    el.classList.add("rv");
    const sib = [...el.parentElement.children].indexOf(el);
    el.style.transitionDelay = (sib % 4) * 70 + "ms";
    io.observe(el);
  });

  // Open / closed
  const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  const t = HOURS[d];
  const open = t && mins >= toMin(t[0]) && mins < toMin(t[1]);
  document.getElementById("statusDot").classList.add(open ? "open" : "closed");
  document.getElementById("statusText").textContent = open ? `Otvoreno danas do ${t[1]}` : "Trenutno zatvoreno";

  const fmt = k => HOURS[k] ? `${HOURS[k][0]} – ${HOURS[k][1]}` : "Zatvoreno";
  document.getElementById("hours").innerHTML = [1, 2, 3, 4, 5, 6, 0]
    .map(k => `<div class="${k === d ? "today" : ""}"><span>${DAYS[k]}</span><span>${fmt(k)}</span></div>`).join("");
  document.getElementById("hoursAnswer").textContent =
    `Radnim danima ${fmt(1)}, subotom ${fmt(6)}, nedeljom ${HOURS[0] ? fmt(0) : "ne radimo"}.`;

  // FAQ: one open at a time
  const dets = document.querySelectorAll(".faq-list details");
  dets.forEach(x => x.addEventListener("toggle", () => { if (x.open) dets.forEach(o => o !== x && (o.open = false)); }));

  document.getElementById("year").textContent = now.getFullYear();
})();
