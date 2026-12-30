{
  const S = window.SITE || {};
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);

  // ---------- trailer ----------
  // The trailer part and its menu link stay hidden until media.js has a YouTube code.
  const trailer = (S.trailers || []).find(t => t && /^[\w-]{6,20}$/.test(t.youtube || ""));
  if (trailer) {
    $("trailer").hidden = false;
    document.querySelector('nav a[href="#trailer"]').hidden = false;
    document.querySelector(".screen").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + trailer.youtube + '?rel=0" title="' + esc(trailer.title || "Trailer") +
      '" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
  }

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

  // ---------- launcher: Windows only ----------
  const ua = navigator.userAgent;
  if (!/Windows/i.test(ua) || /Windows Phone|Mobile/i.test(ua)) {
    document.querySelector(".win").hidden = true;
    document.querySelector(".notwin").hidden = false;
  }
}
