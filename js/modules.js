/* ---------- Modules: each step is [screen, target button, instruction key] ---------- */
const mk = (prefix, list) => list.map(([screen, target], i) => [screen, target, prefix + (i + 1)]);
const MODS = {
  wa:   { icon:"💬", c:"var(--chat)", steps: mk("wa", [["waList","son"],["waChat","clip"],["waMenu","loc"],["waLoc","live"],["waTime","hour"],["waSend","send"],["waDone","home"]]) },
  upi:  { icon:"📷", c:"var(--pay)",  steps: mk("u", [["upiHome","scan"],["upiScan","qr"],["upiAmt","pay"],["upiWarn","got"],["pin0","k1"],["pin1","k2"],["pin2","k3"],["pin3","k4"],["pin4","ok"],["upiDone","home"]]) },
  cab:  { icon:"🛺", c:"var(--cab)",  steps: mk("c", [["cab1","where"],["cab2","station"],["cab3","auto"],["cab4","book"],["cab5","sat"],["cabDone","home"]]) },
  scam: { icon:"🛡️", c:"var(--scam)", steps: mk("s", [["req","decline"],["blocked","next"],["call","hang"],["scamDone","home"]]) }
};
