/* ---------- State ---------- */
const S = { lang: "hin", mod: null, i: 0, msg: null, done: new Set() };
try { if (localStorage.getItem("ps-lang") === "hi") S.lang = "hi"; } catch (e) {}
const t = k => T[S.lang][k];
const step = () => MODS[S.mod].steps[S.i];

/* ---------- Render ---------- */
const $ = id => document.getElementById(id);
function render() {
  document.documentElement.lang = S.lang === "hi" ? "hi" : "hi-Latn";
  $("bar").innerHTML = `<button class="logo" data-act="home" title="${t("logoTip")}"><i aria-hidden="true" style="font-style:normal">📱</i>PhoneSeekho</button>
    <div class="lang" role="group" aria-label="${t("langTip")}" title="${t("langTip")}">
      <button data-act="hin" aria-pressed="${S.lang === "hin"}">Hinglish</button><button data-act="hi" aria-pressed="${S.lang === "hi"}">हिंदी</button></div>`;

  if (!S.mod) {
    $("main").innerHTML = `<div class="hero"><h1>${t("h1")}</h1><p>${t("sub")}</p></div><div class="grid4">${Object.entries(MODS).map(([k, m]) =>
      `<button class="mod" data-mod="${k}" style="--c:${m.c}"><span class="ic" aria-hidden="true">${m.icon}</span><span><h2>${t("m_" + k)}</h2><span class="d">${t("d_" + k)}</span>${S.done.has(k) ? `<span class="ok">${t("done")}</span>` : ""}</span></button>`).join("")}</div>
      <p class="note">${t("note")}</p>`;
    return;
  }
  const m = MODS[S.mod], [screen, , key] = step();
  if (S.i === m.steps.length - 1) S.done.add(S.mod);
  $("main").innerHTML = `<div class="lesson" style="--c:${m.c}">
    <div class="coach ${S.msg && S.msg !== "replay" ? "bad" : ""}" role="status" aria-live="polite">
      <small>${t("step").replace("{n}", S.i + 1).replace("{t}", m.steps.length)} · ${t("demo")}</small>
      <p>${S.msg === "replay" ? t("replayed") + t(key) : t(S.msg || key)}</p></div>
    <div class="phone"><div class="screen"><div class="status"><span>9:41</span><span>${t("demo")} 🔋</span></div>${SCREENS[screen]()}</div></div>
    <div class="tools"><button data-act="replay" title="${t("replayTip")}">${t("replay")}</button><button data-act="home" title="${t("homeTip")}">${t("home")}</button></div>
  </div>`;
  // Keep the glowing button visible inside the phone on short screens.
  const hit = document.querySelector(".hit"), box = hit && hit.closest(".body");
  if (box) box.scrollTop += Math.max(0, hit.getBoundingClientRect().bottom + 12 - box.getBoundingClientRect().bottom);
}

/* ---------- Events ---------- */
const go = (mod, i = 0) => { S.mod = mod; S.i = i; S.msg = null; render(); };
document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  const { act, mod, id } = el.dataset;
  if (mod) { go(mod); scrollTo(0, 0); }
  else if (act === "home") { go(null); scrollTo(0, 0); }
  else if (act === "replay") { S.msg = "replay"; render(); }
  else if (act) { S.lang = act; try { localStorage.setItem("ps-lang", act); } catch (err) {} render(); }
  else if (id === step()[1]) {
    if (id === "home") { go(null); scrollTo(0, 0); } else go(S.mod, S.i + 1);
  }
  else if (id === "again") go(S.mod);
  else if (id) {
    S.msg = id === "reqpay" ? "sPayBad" : id === "tell" ? "sOtpBad" : step()[0].startsWith("pin") ? "pinWrong" : "wrong";
    render();
  }
});
render();
