// The report form. It posts to the report box the games have used all along (Tools/bug_reports in the FarmRestaurant repo),
// which emails us. Nothing is sent before Send is pressed, and only what is in the boxes.
// The launcher opens report.html?game=<its id for the game>&v=<version>.
(() => {
  const BOX = "https://apps.homegrowndiner.com/report";
  const $ = id => document.getElementById(id), form = $("report"), said = $("said"), send = $("send");
  form.hidden = false;

  const asked = new URLSearchParams(location.search);
  const game = asked.get("game") === "homegrown-diner-test" ? "homegrown-diner-remake" : asked.get("game"); // the launcher's name for it
  if ([...$("game").options].some(o => o.value === game)) $("game").value = game;
  $("version").value = (asked.get("v") || "").replace(/[^\w .+-]/g, "").slice(0, 60);

  const say = (words, bad) => { said.textContent = words; said.classList.toggle("bad", !!bad); };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    for (const id of ["title", "description"]) {
      if ($(id).value.trim()) continue;
      say(id === "title" ? "Please say in a few words what it's about." : "Please tell us what happened.", true);
      return $(id).focus();
    }
    send.disabled = true; say("Sending...");
    let problem = "It didn't send. Please check your internet and try again. Your words are still here.";
    try {
      const r = await fetch(BOX, { method: "POST", body: new FormData(form), credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(30000) });
      const answer = await r.json();
      if (answer.ok) {
        form.hidden = true; document.querySelector(".report .ask").hidden = true;
        $("thanks").hidden = false; $("thanks").focus();
        return;
      }
      if (answer.error) problem = answer.error;
    } catch { /* offline, too slow, or not an answer from the box */ }
    send.disabled = false; say(problem, true);
  });
})();
