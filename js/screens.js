/* ---------- Small builders ---------- */
// Every tappable element goes through b(); the current target gets the glowing ring.
const b = (id, html, cls = "", label = "") => {
  const btn = `<button data-id="${id}" class="${cls}" ${label ? `aria-label="${label}" title="${label}"` : ""}>${html}</button>`;
  return step()[1] === id ? `<span class="hit ${cls.includes("wide") || cls.includes("primary") || cls.includes("row") ? "wide" : ""}">${btn}<span class="ring animate-ping"></span></span>` : btn;
};
const row = (id, icon, title, sub = "") => b(id, `<span class="av">${icon}</span><span>${title}${sub && `<span class="d">${sub}</span>`}</span>`, "row");
const view = (title, body, cls = "") => `<div class="app"><h3>${title}</h3></div><div class="body ${cls}">${body}</div>`;
const success = (title, extra, lesson) => view(title, `<div class="tick">✓</div>${extra}<div class="box">${lesson}</div>
  <div class="push wide">${b("home", t("goHome"), "primary")}</div>${b("again", t("again"), "wide")}`, "center");

/* ---------- Screens ---------- */
const chat = extra => view("👨 " + t("son"), `<div class="msg">${t("sonMsg")}</div>${extra}
  <div class="push" style="display:flex;gap:8px;align-items:center"><div class="box" style="flex:1;min-width:0">${t("typeMsg")}</div>${b("clip", "📎", "", t("attach"))}</div>`);
const req = () => view(t("reqTitle"), `<div class="box"><b>${t("reqFrom")}</b><p>${t("reqMsg")}</p></div><p class="big" style="text-align:center">₹5,000</p>
  <div class="push wide">${b("decline", t("decline"), "primary")}</div>${b("reqpay", t("reqPay"), "wide")}`);
const pin = n => view(t("pinTitle"), `<p style="text-align:center">${t("pinSub")}<br><b>${t("pinOnly")}</b></p>
  <div class="dots" aria-label="${n}/4">${[0,1,2,3].map(k => k < n ? "●" : "○").join("")}</div>
  <div class="pad push">${[1,2,3,4,5,6,7,8,9].map(d => b("k" + d, d)).join("")}${b("del", "⌫", "", t("del"))}${b("k0", 0)}${b("ok", "✓", "primary", t("ok"))}</div>`);
const cabHome = body => view(t("cabApp"), `<div class="box">${t("pickup")}</div>${body}`);

const SCREENS = {
  waList: () => view(t("chats"), row("son","👨",t("son"),t("sonMsg")) + row("x1","👩",t("daughter"),t("daughterMsg")) + row("x2","👪",t("group"),t("groupMsg"))),
  waChat: () => chat(""),
  waMenu: () => chat(`<div class="box push" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${b("x1","📄<br>"+t("doc"))}${b("x2","📷<br>"+t("camera"))}${b("x3","🖼️<br>"+t("gallery"))}${b("loc","📍<br>"+t("location"))}${b("x4","👤<br>"+t("contact"))}</div>`),
  waLoc: () => view(t("sendLoc"), `<div class="map">📍</div>${row("live","📡",t("liveShare"))}${row("x1","📌",t("curLoc"))}`),
  waTime: () => view(t("liveShare"), `<div class="map">📍</div><b>${t("howLong")}</b>${b("x1",t("m15"),"wide")}${b("hour",t("h1h"),"wide")}${b("x2",t("h8"),"wide")}`),
  waSend: () => view(t("liveShare"), `<div class="map">📍</div><div class="box">⏱️ ${t("h1h")} → ${t("son")}</div><div class="push wide">${b("send",t("send"),"primary")}</div>`),
  waDone: () => success("👨 " + t("son"), `<div class="msg me wide"><div class="map">📍</div><b>${t("liveOn")}</b><p style="color:var(--scam)">${t("stop")}</p></div>`, t("waWin")),

  upiHome: () => view(t("payApp"), `${b("scan",t("scan"),"primary")}${b("x1",t("toNum"),"wide")}${b("x2",t("bal"),"wide")}`),
  upiScan: () => view(t("scanTitle"), `<p>${t("scanHint")}</p>${b("qr",'<i></i>',"qr",t("qrLbl"))}`, "cam center"),
  upiAmt: () => view(t("payApp"), `<p class="big">🏪</p><h3>${t("shop")}</h3><p>${t("verified")}</p><p class="big">${t("amt")}</p><div class="push wide">${b("pay",t("pay"),"primary")}</div>${b("x1",t("cancel"),"wide")}`, "center"),
  upiWarn: () => view(t("payApp"), "") + `<div class="pop" role="alertdialog" aria-label="${t("safeH")}"><div><h3>${t("safeH")}</h3><p style="font-size:22px;font-weight:700">${t("safe1")}</p><p>${t("safe2")}</p>${b("got",t("got"),"primary")}</div></div>`,
  pin0: () => pin(0), pin1: () => pin(1), pin2: () => pin(2), pin3: () => pin(3), pin4: () => pin(4),
  upiDone: () => success(t("payApp"), `<h3>${t("paid")}</h3><p class="big">${t("amt")}</p><p>${t("shop")}</p>`, t("uWin")),

  cab1: () => cabHome(`${b("where",t("where"),"wide")}<div class="map">🛺</div>`),
  cab2: () => cabHome(row("station","🚉",t("station"),t("stationD")) + row("x1","🛕",t("mandir"),t("mandirD")) + row("x2","🏥",t("hosp"),t("hospD"))),
  cab3: () => cabHome(row("x1","🏍️",t("bike"),t("bikeD")) + row("auto","🛺",t("auto"),t("autoD")) + row("x2","🚕",t("car"),t("carD"))),
  cab4: () => cabHome(`<div class="map">🛺</div><div class="box"><b>${t("auto")} → ${t("station")}</b><p>${t("autoD")}</p><p>${t("cash")}</p></div><div class="push wide">${b("book",t("bookAuto"),"primary")}</div>`),
  cab5: () => cabHome(`<h3>🧔 ${t("driver")}</h3><div class="box"><b>${t("plate")}</b><p class="big" style="font-size:30px">${t("rideOtp")}</p><p>${t("otpTip")}</p></div><div class="push wide">${b("sat",t("sat"),"primary")}</div>`),
  cabDone: () => success(t("cabApp"), `<h3>🛺 ${t("riding")}</h3>`, t("cWin")),

  req,
  blocked: () => view(t("reqTitle"), `<div class="tick">✓</div><h3>${t("blocked")}</h3><div class="box">${t("blockedMsg")}</div><div class="push wide">${b("next",t("next"),"primary")}</div>`, "center"),
  call: () => view("📞 " + t("caller"), `<div class="box">${t("callMsg")}</div><div class="box">💬 ${t("sms")}</div><div class="push wide">${b("hang",t("hang"),"primary danger")}</div>${b("tell",t("tell"),"wide")}`),
  scamDone: () => success(t("m_scam"), `<h3>${t("safeNow")}</h3>`, t("sWin"))
};
