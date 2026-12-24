{
  const S = window.SITE || {};
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);

  // ---------- trailer ----------
  // The trailer part and its menu link stay hidden until media.js has a YouTube code.
  const ytId = t => { const id = String((t && t.youtube) || "").trim(); return /^[\w-]{6,20}$/.test(id) ? id : ""; };
  const trailers = (S.trailers || []).filter(ytId);
  if (trailers.length) {
    $("trailer").hidden = false;
    document.querySelector('.top a[href="#trailer"]').hidden = false;
  }
  const tscreen = $("tscreen"), ttabs = $("ttabs");
  const showTrailer = i => {
    const t = trailers[i];
    if (!t) return;
    tscreen.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + ytId(t) + '?rel=0" title="' + esc(t.title || "Trailer") +
      '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    [...ttabs.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  };
  if (trailers.length > 1) {
    ttabs.innerHTML = trailers.map((t, i) => '<button type="button" data-i="' + i + '">' + esc(t.title || "Trailer " + (i + 1)) + "</button>").join("");
    ttabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showTrailer(+b.dataset.i); });
  }
  showTrailer(0);

  // ---------- gallery ----------
  const pics = (S.pictures || []).filter(p => p && p.file);
  const gmain = $("gmain"), gcap = $("gcap"), gcount = $("gcount"), strip = $("gstrip");
  let cur = 0;
  strip.innerHTML = pics.map((p, i) =>
    '<button type="button" data-i="' + i + '" aria-label="' + esc(p.caption || "Picture " + (i + 1)) + '"><img src="images/thumbs/' + esc(p.file) + '" alt="" loading="lazy"></button>').join("");
  const show = (i, scroll) => {
    if (!pics.length) return;
    cur = (i + pics.length) % pics.length;
    const p = pics[cur];
    gmain.src = "images/" + p.file;
    gmain.alt = p.caption || "";
    gcap.textContent = p.caption || "";
    gcount.textContent = (cur + 1) + " of " + pics.length;
    [...strip.children].forEach((b, j) => b.setAttribute("aria-current", j === cur));
    if (scroll) strip.children[cur]?.scrollIntoView({block: "nearest", inline: "nearest", behavior: "smooth"});
  };
  strip.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i, true); });
  $("gprev").addEventListener("click", () => show(cur - 1, true));
  $("gnext").addEventListener("click", () => show(cur + 1, true));
  const keys = e => {
    if (e.key === "ArrowLeft") { show(cur - 1, true); e.preventDefault(); }
    if (e.key === "ArrowRight") { show(cur + 1, true); e.preventDefault(); }
  };
  strip.addEventListener("keydown", keys);
  document.querySelector(".stage").addEventListener("keydown", keys);
  let sx = null;
  gmain.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, {passive: true});
  gmain.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1), true);
  });
  show(0, false);

  // ---------- roadmap ----------
  const soil = '<ellipse cx="60" cy="96" rx="52" ry="14" fill="#6b3f22"/><ellipse cx="60" cy="92" rx="52" ry="12" fill="#8a5530"/>';
  const plants = [
    '<ellipse cx="46" cy="90" rx="5" ry="3.5" fill="#f3d38a"/><ellipse cx="62" cy="88" rx="5" ry="3.5" fill="#f3d38a"/><ellipse cx="76" cy="91" rx="5" ry="3.5" fill="#f3d38a"/>',
    '<path d="M60 90 V70" stroke="#2f8a22" stroke-width="5" stroke-linecap="round"/><ellipse cx="49" cy="66" rx="12" ry="7" fill="#6fd14f" transform="rotate(-25 49 66)"/><ellipse cx="71" cy="64" rx="12" ry="7" fill="#58bd3a" transform="rotate(25 71 64)"/>',
    '<path d="M60 90 V40" stroke="#2f8a22" stroke-width="5" stroke-linecap="round"/><ellipse cx="46" cy="70" rx="14" ry="7" fill="#6fd14f" transform="rotate(-25 46 70)"/><ellipse cx="74" cy="58" rx="14" ry="7" fill="#58bd3a" transform="rotate(25 74 58)"/>' +
      '<g transform="translate(60 34)"><circle r="7" cx="0" cy="-9" fill="#fff"/><circle r="7" cx="9" cy="0" fill="#fff"/><circle r="7" cx="0" cy="9" fill="#fff"/><circle r="7" cx="-9" cy="0" fill="#fff"/><circle r="6" fill="#ffd23f"/></g>',
    '<path d="M60 90 V30" stroke="#2f8a22" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="50" rx="34" ry="30" fill="#4db634"/><ellipse cx="54" cy="44" rx="22" ry="16" fill="#69cc4b"/>' +
      '<circle cx="36" cy="52" r="9" fill="#e5332a"/><circle cx="80" cy="44" r="9" fill="#e5332a"/><circle cx="62" cy="66" r="9" fill="#e5332a"/><circle cx="70" cy="28" r="8" fill="#e5332a"/>' +
      '<circle cx="33" cy="49" r="2.5" fill="#ff9a8f"/><circle cx="77" cy="41" r="2.5" fill="#ff9a8f"/><circle cx="59" cy="63" r="2.5" fill="#ff9a8f"/>'
  ];
  const label = {done: "Done", now: "Growing now", next: "Up next", later: "Later"};
  $("plots").innerHTML = (S.roadmap || []).map((r, i) => {
    const st = label[r.state] ? r.state : "later";
    return '<li class="' + st + '"><svg viewBox="0 0 120 112" aria-hidden="true">' + soil + plants[Math.min(i, 3)] + "</svg><b>" + esc(r.stage) +
      "</b><span>" + esc(r.line) + "</span><em>" + label[st] + "</em></li>";
  }).join("");

  $("upd").textContent = S.updated || "";

  // ---------- launcher: Windows only ----------
  // Phones, Macs and Linux get the browser game instead of a setup file they can't open.
  const ua = navigator.userAgent;
  if (!/Windows/i.test(ua) || /Windows Phone|Mobile/i.test(ua)) {
    document.querySelector(".launch-copy > .dl").hidden = true;
    document.querySelector(".launch-copy > .fine").hidden = true;
    document.querySelector(".notwin").hidden = false;
  }
}

// ---------- game tabs ----------
{
  const top = document.querySelector(".top"), bar = document.querySelector(".gametabs");
  const fit = () => {
    document.documentElement.style.setProperty("--toph", top.offsetHeight + "px");
    document.documentElement.style.scrollPaddingTop = (top.offsetHeight + bar.offsetHeight + 8) + "px";
  };
  fit(); addEventListener("resize", fit);
  // Each game owns the page from its own section down to the next game's section.
  const links = [...bar.querySelectorAll("a")];
  const starts = links.map(a => document.getElementById(a.dataset.sec));
  const mark = () => {
    const y = top.offsetHeight + bar.offsetHeight + 40;
    let cur = 0;
    starts.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= y) cur = i; });
    const last = starts.length - 1, lastEnd = starts[last] && starts[last].getBoundingClientRect().bottom;
    if (cur === last && lastEnd < y) cur = -1; // past the last game: the launcher is for all games
    links.forEach((a, i) => a.setAttribute("aria-current", i === cur));
  };
  mark(); addEventListener("scroll", mark, {passive: true});
}
