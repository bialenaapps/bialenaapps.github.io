// Natal.ia (versão web) — jogos grátis: Mímica, Quiz de Natal, Quem Sou Eu?, Chuva de Presentes e Memória Natalina.
// Depende do script principal (index.html): esc, store, profile, toast, RULES, GAMES, containsBlockedTerm, looksLikeInjection, IS_ANDROID.
(function () {
  "use strict";
  const D = window.NATALIA_DATA;
  if (!D) return;
  const KIDS = 0, ADULTS = 1, FAMILY = 2;
  const $ = (id) => document.getElementById(id);
  const premiumOpen = window.openGame; // modal "em breve" dos jogos Premium

  // ---------- Estilos ----------
  const css = `
  .gs-card{background:#fff;border-radius:26px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.07);display:flex;flex-direction:column;gap:10px}
  .gs-card h4{margin:0;font-size:16px}
  .gs-lbl{font-size:13px;font-weight:700;color:var(--muted)}
  .gs-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
  .gs-chips::-webkit-scrollbar{display:none}
  .gs-chip{flex:none;border:1px solid #CBD5D0;background:#fff;color:var(--deep);border-radius:999px;padding:9px 14px;font-weight:600;font-size:14px;white-space:nowrap}
  .gs-chip.on{background:var(--green);border-color:var(--green);color:#fff}
  .gs-row{display:flex;gap:8px;align-items:center}
  .gs-in{flex:1;border:1.5px solid #C9CDD2;border-radius:999px;padding:12px 16px;font-size:16px;outline:none;min-width:0}
  .gs-in.err{border-color:var(--berry)}
  .gs-add{width:48px;height:48px;border-radius:50%;background:var(--green);color:#fff;font-size:22px;font-weight:700;flex:none}
  .gs-person{display:flex;align-items:center;background:#F0F2F4;border-radius:999px;padding:4px 4px 4px 16px;font-size:14px}
  .gs-person span{flex:1}
  .gs-person button{color:var(--berry);padding:8px 12px}
  .gs-err{color:var(--berry);font-size:12px}
  .gs-note{font-size:13px;color:var(--muted)}
  .gs-warn{background:#FCF3E3;color:#8C621C;border-radius:20px;padding:12px 14px;font-size:13px}
  .gs-title{display:flex;align-items:center;gap:8px}
  .gs-title b{flex:1;font-size:20px}
  .gs-help{width:34px;height:34px;border-radius:50%;background:var(--mint);color:var(--deep);font-weight:700;font-size:18px}
  .gs-goal{display:flex;gap:10px;align-items:center;background:#FFF3D1;border:1.5px solid #E8C25A;border-radius:18px;padding:12px 14px;font-size:16px;font-weight:700;color:var(--deep);line-height:1.3}
  .gs-turn{border-radius:30px;padding:18px 22px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 6px rgba(0,0,0,.1)}
  .gs-turn .n{font-size:26px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .gs-turn small{font-size:13px;opacity:.75}
  .gs-roles{background:#fff;border-radius:22px;padding:14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
  .gs-roles b{color:var(--deep);font-size:15px;display:block}
  .gs-roles small{color:var(--muted);font-size:13px}
  .gs-stage{border-radius:28px;padding:22px;color:#fff;text-align:center;min-height:290px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px}
  .gs-green{background:linear-gradient(135deg,var(--deep),var(--green))}
  .gs-red{background:linear-gradient(135deg,#9E2A3B,#531B25)}
  .gs-big{font-size:24px;font-weight:700;line-height:1.25}
  .gs-gold{color:var(--softgold)}
  .gs-b{border-radius:999px;padding:13px 16px;font-weight:700;font-size:15px;width:100%}
  .gs-bw{background:#fff;color:var(--deep)}
  .gs-bg{background:var(--green);color:#fff}
  .gs-bd{background:var(--deep);color:#fff}
  .gs-by{background:var(--softgold);color:#3D2A05}
  .gs-br{background:var(--berry);color:#fff}
  .gs-bt{background:transparent;color:var(--green);font-size:13px;font-weight:500}
  .gs-two{display:flex;gap:8px;width:100%}
  .gs-two>*{flex:1}
  .gs-peek{width:100%;height:56px;border-radius:18px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,228,168,.7);color:#fff;font-weight:700;font-size:17px}
  .gs-score{background:#fff;border-radius:26px;padding:14px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
  .gs-score .r{display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;font-size:14px}
  .gs-score .r.cur{background:var(--mint);font-weight:700}
  .gs-score .r span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .gs-score .r b{color:var(--green);font-size:16px}
  .gs-final{border-radius:28px;padding:22px;color:#fff;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;border:2px solid #D4AF37}
  .gs-final .w{font-size:32px;font-weight:800;line-height:1.1}
  .gs-final .p{color:#F4C44E;font-weight:700;font-size:20px}
  .gs-glass{background:rgba(255,255,255,.1);border:1px solid rgba(244,196,78,.5);border-radius:18px;padding:10px 14px;width:100%;display:flex;flex-direction:column;gap:6px;margin-top:6px}
  .gs-glass div{display:flex;gap:10px;align-items:center;font-size:15px}
  .gs-glass span{flex:1;text-align:left}
  .gs-glass b{color:#F4C44E;font-size:14px}
  .gs-q{background:#fff;border-radius:26px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 1px 3px rgba(0,0,0,.07)}
  .gs-opt{width:100%;text-align:left;background:var(--bg);border-radius:999px;padding:13px 18px;font-size:15px}
  .gs-opt.ok{background:#D5F0E3;font-weight:700}
  .gs-opt.bad{background:#F9D6D5;font-weight:700}
  .gs-res{font-weight:700;font-size:14px}
  .gs-full{position:fixed;inset:0;z-index:40;background:linear-gradient(135deg,#9E2A3B,#531B25);color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .gs-full .rot{display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:20px;box-sizing:border-box;text-align:center}
  .gs-full .word{font-size:clamp(34px,9vw,64px);font-weight:700;line-height:1.15}
  .gs-full .top{display:flex;justify-content:space-between;width:100%;font-size:22px;font-weight:700;color:var(--softgold)}
  .gs-full .btns{display:flex;gap:12px;width:100%}
  .gs-full .btns button{flex:1;border-radius:999px;padding:16px;font-size:18px;color:#fff}
  .gs-sky{position:relative;height:440px;border-radius:28px;overflow:hidden;background:linear-gradient(#0E223D,#1E4A6E,#2E6B5A);touch-action:none;user-select:none;-webkit-user-select:none}
  .gs-item{position:absolute;width:60px;height:60px;display:grid;place-items:center;font-size:36px;pointer-events:none;will-change:transform}
  .gs-hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:14px;color:#fff;font-weight:700;font-size:18px;pointer-events:none}
  .gs-fb{position:absolute;left:0;right:0;bottom:14px;text-align:center;color:var(--softgold);font-weight:700;font-size:14px;pointer-events:none}
  .gs-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;color:#fff;gap:6px}
  .gs-legend{background:rgba(0,0,0,.35);border-radius:20px;padding:10px 18px;display:grid;grid-template-columns:56px auto;gap:2px 0;align-items:center;margin:8px 0}
  .gs-legend span{font-size:24px}
  .gs-legend b{font-size:18px}
  .gs-mem{background:#E5F3ED;border-radius:28px;padding:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  .gs-cardm{aspect-ratio:1;border-radius:18px;background:var(--green);display:grid;place-items:center;font-size:18px;color:#fff}
  .gs-cardm.up{background:#fff;font-size:28px}
  .gs-cardm.done{background:#D5F0E3;font-size:28px}
  .gs-pill{background:var(--mint);color:var(--deep);border-radius:999px;padding:4px 10px;font-size:12px;font-weight:700}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // ---------- Utilidades ----------
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a, key = (x) => x) => { const s = new Set(); return a.filter((x) => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); };
  const interleave = (a, b) => { const o = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (i < a.length) o.push(a[i]); if (i < b.length) o.push(b[i]); } return o; };
  const isAdultOnly = (s) => { const t = s.toLowerCase(); return ["espumante", "brinde", "🥂", "🍾", "vinho"].some((k) => t.includes(k)); };
  function mulberry(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // Evita repetir: primeiro o que ainda não saiu
  function seen(kind) { return new Set(store.get("seen_" + kind, [])); }
  function markSeen(kind, items) { const s = seen(kind); items.forEach((i) => s.add(i)); store.set("seen_" + kind, [...s]); }
  function unseenFirst(kind, items, id = (x) => x) {
    const s = seen(kind); const un = items.filter((x) => !s.has(id(x)));
    if (!un.length) { items.forEach((x) => s.delete(id(x))); store.set("seen_" + kind, [...s]); return shuffle(items); }
    return shuffle(un).concat(shuffle(items.filter((x) => s.has(id(x)))));
  }
  const kidsQuiz = D.quizKids.concat(D.quizBase.filter((q) => D.kidEasy.includes(q.q)));
  const adultQuiz = D.quizBase.concat(D.quizAdults);
  const kidsChar = uniq(D.kidsCharades.concat(D.charades.filter((x) => !isAdultOnly(x))));
  const adultChar = uniq(D.charades.concat(D.adultCharades));
  const kidsWho = uniq(D.kidsWhoAmI.concat(D.whoAmI.filter((x) => !isAdultOnly(x))));
  const adultWho = uniq(D.whoAmI.concat(D.adultWhoAmI));
  function pickQuiz(aud, total) {
    let p;
    if (aud === KIDS) p = unseenFirst("quiz", kidsQuiz, (q) => q.q).slice(0, total);
    else if (aud === ADULTS) p = unseenFirst("quiz", adultQuiz, (q) => q.q).slice(0, total);
    else p = uniq(interleave(unseenFirst("quiz", kidsQuiz, (q) => q.q), unseenFirst("quiz", adultQuiz, (q) => q.q)), (q) => q.q).slice(0, total);
    markSeen("quiz", p.map((q) => q.q)); return p;
  }
  const quizPoolSize = (aud) => aud === KIDS ? kidsQuiz.length : aud === ADULTS ? adultQuiz.length : uniq(kidsQuiz.concat(adultQuiz), (q) => q.q).length;
  const deckFor = (kind, kids, adults, aud) => aud === KIDS ? unseenFirst(kind, kids) : aud === ADULTS ? unseenFirst(kind, adults) : uniq(interleave(unseenFirst(kind, kids), unseenFirst(kind, adults)));

  // Placar salvo por jogo (até zerar ou mudar os participantes)
  const sig = (players) => players.join("|");
  function loadState(game, players) { const s = store.get("gstate_" + game, null); return s && s.sig === sig(players) ? s : null; }
  function saveState(game, players, data) { store.set("gstate_" + game, Object.assign({ sig: sig(players) }, data)); }
  function clearState(game) { store.del("gstate_" + game); }
  function savedScores(s, n) { const a = (s && s.scores) || []; return Array.from({ length: n }, (_, i) => a[i] || 0); }

  // Som: sino de fim de tempo (Web Audio)
  let actx = null;
  function audio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); return actx; } catch (_) { return null; } }
  function bell() {
    const ac = audio(); if (!ac) return;
    const t0 = ac.currentTime;
    [[0, 1568], [0.2, 1318.5], [0.4, 1046.5]].forEach(([d, f]) => {
      [[f, 0.18, 3], [f * 2.76, 0.07, 8]].forEach(([fr, vol, dec]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = fr; o.type = "sine";
        g.gain.setValueAtTime(vol, t0 + d); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 1.6 / (dec / 3));
        o.connect(g).connect(ac.destination); o.start(t0 + d); o.stop(t0 + d + 1.8);
      });
    });
  }
  // Tela acesa durante os jogos
  let wake = null;
  async function keepAwake(on) {
    try { if (on && !wake && navigator.wakeLock) { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => (wake = null)); } else if (!on && wake) { await wake.release(); wake = null; } } catch (_) {}
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && currentTab === 3) keepAwake(true); });

  // ---------- Blocos visuais ----------
  const TURN_COLORS = [["#FDE2A7", "#3D2A05"], ["#FFD1D1", "#5A1414"], ["#CDEBD8", "#0E3B22"], ["#D6E4FF", "#13285A"], ["#EBD9FF", "#3A1A5E"], ["#FFE0C2", "#5A3010"]];
  const GOALS = {
    MIMICA: "Faça a mímica sem falar e faça os outros adivinharem antes do tempo acabar!",
    QUIZ: "Responda certo para ganhar ponto. Errou? A pergunta passa para o próximo!",
    QUEMSOU: "Coloque o celular na testa e descubra o que está escrito fazendo perguntas de sim ou não!",
    COLETA: "Colete o máximo de presentes em 45s. Cuidado com o vilão 🦹‍♂️!",
    MEMORIA: "Ache todos os pares virando o mínimo de cartas possível!"
  };
  const RULE_KEY = { MIMICA: "MÍMICA", QUIZ: "QUIZ DE NATAL", QUEMSOU: "QUEM SOU EU?", COLETA: "CHUVA DE PRESENTES", MEMORIA: "MEMÓRIA NATALINA" };
  function titleBar(code, title) {
    return `<div class="gs-title"><b>${esc(title)}</b><button class="gs-help" data-rules="${code}" aria-label="Como jogar">?</button></div><div class="gs-goal"><span style="font-size:22px">🎯</span><span>${esc(GOALS[code])}</span></div>`;
  }
  function turnBanner(players, cur, label) {
    if (players.length <= 1) return "";
    const i = cur % players.length, [bg, fg] = TURN_COLORS[i % TURN_COLORS.length];
    return `<div class="gs-turn" style="background:${bg};color:${fg}"><span style="font-size:30px">🎯</span><div style="flex:1;min-width:0"><small>${esc(label)}</small><div class="n">${esc(players[i])}</div></div><b style="opacity:.75">${i + 1}/${players.length}</b></div>`;
  }
  function scoreBoard(players, scores, cur) {
    if (players.length <= 1) return "";
    return `<div class="gs-score"><b style="font-size:15px">🏆 Placar</b>${players.map((p, i) => { const c = i === cur % players.length; return `<div class="r${c ? " cur" : ""}"><em style="font-style:normal;color:#8A8E94">${c ? "👉" : "•"}</em><span>${esc(p)}</span><b>${scores[i] || 0}</b></div>`; }).join("")}</div>`;
  }
  function roles(lines) { return `<div class="gs-roles">${lines.map(([w, t]) => `<div><b>${esc(w)}</b><small>${esc(t)}</small></div>`).join("")}</div>`; }
  const others = (players, turn) => players.length === 2 ? players[(turn + 1) % 2] : "Todos os outros";
  const soloNote = () => `<div class="gs-warn">🛋️ Este é um jogo para jogar na sala, com mais gente. Sozinho, dá para usar como treino: veja as cartas e pratique antes da ceia.</div>`;
  function rankingOrder(players, scores) { return players.map((_, i) => i).sort((a, b) => (scores[b] || 0) - (scores[a] || 0)); }
  function finalHtml(players, scores, unit) {
    const r = rankingOrder(players, scores);
    let h = `<div class="gs-final festive"><div style="font-size:52px">🏆</div>`;
    if (players.length <= 1) h += `<div style="color:#E8E69A">Fim de jogo!</div><div class="w" style="color:#F4C44E">${scores[0] || 0} ${unit}</div>`;
    else {
      const tie = r.length > 1 && scores[r[0]] === scores[r[1]];
      h += `<div style="color:#E8E69A">${tie ? "Deu empate! Na frente ficou" : "Quem ganhou foi"}</div><div class="w">${esc(players[r[0]])}</div><div class="p">${scores[r[0]] || 0} ${unit}</div>`;
      h += `<div class="gs-glass">${r.slice(1).map((i, pos) => `<div><em style="font-style:normal">${["🥈", "🥉"][pos] || pos + 2 + "º"}</em><span>${esc(players[i])}</span><b>${scores[i] || 0} ${unit}</b></div>`).join("")}</div>`;
    }
    h += `<button class="gs-b gs-bw" data-act="again" style="margin-top:8px">🔁 Jogar de novo</button></div>`;
    if (players.length > 1) h += `<div class="gs-two"><button class="gs-b gs-bg" data-act="shareRank">📤 Compartilhar ranking</button></div>`;
    return h;
  }
  // Imagem do ranking para compartilhar
  function rankingImage(title, players, scores, unit) {
    const r = rankingOrder(players, scores), W = 1080, H = 1350, cv = document.createElement("canvas");
    cv.width = W; cv.height = H; const g = cv.getContext("2d");
    const grd = g.createRadialGradient(W / 2, H * 0.42, 50, W / 2, H * 0.42, H * 0.85); grd.addColorStop(0, "#145233"); grd.addColorStop(1, "#062415");
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#D4AF37"; g.lineWidth = 10; g.strokeRect(30, 30, W - 60, H - 60);
    g.textAlign = "center"; g.fillStyle = "#F4C44E"; g.font = "bold 64px system-ui, sans-serif"; g.fillText(title, W / 2, 170);
    g.font = "140px system-ui"; g.fillText("🏆", W / 2, 360);
    g.fillStyle = "#E8E69A"; g.font = "44px system-ui, sans-serif"; g.fillText("Quem ganhou foi", W / 2, 450);
    g.fillStyle = "#fff"; g.font = "bold 84px system-ui, sans-serif"; g.fillText(players[r[0]].slice(0, 20), W / 2, 560);
    g.fillStyle = "#F4C44E"; g.font = "bold 52px system-ui, sans-serif"; g.fillText(`${scores[r[0]] || 0} ${unit}`, W / 2, 635);
    g.textAlign = "left"; let y = 760;
    r.slice(1, 8).forEach((i, pos) => {
      g.fillStyle = "#fff"; g.font = "48px system-ui, sans-serif"; g.fillText(`${["🥈", "🥉"][pos] || pos + 2 + "º"}  ${players[i].slice(0, 18)}`, 150, y);
      g.textAlign = "right"; g.fillStyle = "#F4C44E"; g.font = "bold 44px system-ui, sans-serif"; g.fillText(`${scores[i] || 0} ${unit}`, W - 150, y); g.textAlign = "left"; y += 80;
    });
    g.textAlign = "center"; g.fillStyle = "#A6C2B1"; g.font = "36px system-ui, sans-serif"; g.fillText("Natal.ia • Bialena Apps", W / 2, H - 80);
    return cv;
  }
  function shareRanking(title, players, scores, unit) {
    const cv = rankingImage(title, players, scores, unit);
    cv.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "ranking-natalia.png", { type: "image/png" });
      try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Ranking " + title }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ranking-natalia.png"; document.body.appendChild(a); a.click(); a.remove();
      toast("Imagem do ranking baixada 📥");
    }, "image/png");
  }

  // ---------- Configuração (quem vai jogar) ----------
  const cfg = {
    get audience() { return store.get("audience", FAMILY); }, set audience(v) { store.set("audience", v); },
    get mode() { return store.get("play_mode", 0); }, set mode(v) { store.set("play_mode", v); },
    get teamA() { return store.get("team_a", "Time Verde"); }, set teamA(v) { store.set("team_a", v); },
    get teamB() { return store.get("team_b", "Time Vermelho"); }, set teamB(v) { store.set("team_b", v); },
    get people() { return store.get("people", []); }, set people(v) { store.set("people", v); },
    get game() { return store.get("selected_game", "COLETA"); }, set game(v) { store.set("selected_game", v); }
  };
  function players() {
    if (cfg.mode === 1) return [cfg.teamA.trim() || "Time 1", cfg.teamB.trim() || "Time 2"];
    if (cfg.mode === 2) return cfg.people.slice();
    return [(profile.safeName || "").trim() || "Você"];
  }
  const FREE = [["COLETA", "🎁 Chuva de Presentes"], ["MEMORIA", "🃏 Memória"], ["QUIZ", "🧠 Quiz"], ["MIMICA", "🎭 Mímica"], ["QUEMSOU", "❓ Quem Sou Eu?"]];

  let active = null; // jogo em andamento (com stop())
  function stopActive() { if (active && active.stop) active.stop(); active = null; }

  function renderSetup(root) {
    const m = cfg.mode, aud = cfg.audience;
    let h = `<div class="gs-card"><h4>👥 Quem vai jogar?</h4>
      <div class="gs-lbl">Para quem são as perguntas e cartas?</div>
      <div class="gs-chips">${[[KIDS, "🧒 Crianças"], [ADULTS, "🧑 Adultos"], [FAMILY, "👨‍👩‍👧 Família (misto)"]].map(([v, l]) => `<button class="gs-chip${aud === v ? " on" : ""}" data-aud="${v}">${l}</button>`).join("")}</div>
      <div class="gs-lbl">Modo de jogo:</div>
      <div class="gs-chips">${["🙋 Sozinho", "🆚 2 times", "👨‍👩‍👧 Várias pessoas"].map((l, i) => `<button class="gs-chip${m === i ? " on" : ""}" data-mode="${i}">${l}</button>`).join("")}</div>`;
    if (m === 1) {
      h += `<div class="gs-note">Cada time joga junto e a vez alterna entre os times.</div>
        <input class="gs-in" id="gsTeamA" maxlength="20" placeholder="Nome do time 1" value="${esc(cfg.teamA)}"><div class="gs-err" id="gsTeamAErr" hidden>Esse nome tem um termo não permitido. Escolha outro.</div>
        <input class="gs-in" id="gsTeamB" maxlength="20" placeholder="Nome do time 2" value="${esc(cfg.teamB)}"><div class="gs-err" id="gsTeamBErr" hidden>Esse nome tem um termo não permitido. Escolha outro.</div>`;
    } else if (m === 2) {
      h += `<div class="gs-note">Cada pessoa joga na sua vez, na ordem da lista.</div>
        <div class="gs-row"><input class="gs-in" id="gsPerson" maxlength="20" placeholder="Nome do participante"><button class="gs-add" id="gsAdd" aria-label="Adicionar">＋</button></div>
        <div class="gs-err" id="gsPersonErr" hidden></div>
        ${cfg.people.map((p, i) => `<div class="gs-person"><span>${i + 1}. ${esc(p)}</span><button data-del="${i}" aria-label="Remover">✕</button></div>`).join("")}`;
    } else h += `<div class="gs-note">Você joga sozinho e tenta bater os seus recordes.</div>`;
    h += `</div>`;
    root.innerHTML = h;
    root.querySelectorAll("[data-aud]").forEach((b) => b.onclick = () => { cfg.audience = +b.dataset.aud; renderAll(); });
    root.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => { cfg.mode = +b.dataset.mode; renderAll(); });
    const team = (id, key) => { const el = $(id); if (!el) return; el.oninput = () => { const bad = containsBlockedTerm(el.value); el.classList.toggle("err", bad); $(id + "Err").hidden = !bad; if (!bad) { cfg[key] = el.value; } }; el.onchange = () => { if (!containsBlockedTerm(el.value)) renderGame(); }; };
    team("gsTeamA", "teamA"); team("gsTeamB", "teamB");
    if ($("gsAdd")) {
      const add = () => {
        const name = $("gsPerson").value.trim(), err = $("gsPersonErr"); let msg = "";
        if (!name) msg = "Digite um nome.";
        else if (containsBlockedTerm(name) || looksLikeInjection(name)) msg = "Esse nome não é permitido.";
        else if (cfg.people.some((p) => p.toLowerCase() === name.toLowerCase())) msg = "Esse nome já está na lista.";
        else if (cfg.people.length >= 12) msg = "Máximo de 12 participantes.";
        if (msg) { err.textContent = msg; err.hidden = false; return; }
        cfg.people = cfg.people.concat([name]); renderAll();
        setTimeout(() => $("gsPerson") && $("gsPerson").focus(), 0);
      };
      $("gsAdd").onclick = add;
      $("gsPerson").onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } };
    }
    root.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => { const p = cfg.people.slice(); p.splice(+b.dataset.del, 1); cfg.people = p; renderAll(); });
  }
  function renderPicker(root) {
    const g = cfg.game;
    const prem = GAMES.filter((x) => x[5]);
    root.innerHTML = `<div class="gs-lbl">🎮 Jogos grátis</div><div class="gs-chips">${FREE.map(([c, l]) => `<button class="gs-chip${g === c ? " on" : ""}" data-pick="${c}">${l}</button>`).join("")}</div>
      <div class="gs-lbl">⭐ Premium ${IS_ANDROID ? "(no app Android)" : "(em breve para iPhone)"}</div><div class="gs-chips">${prem.map((x) => `<button class="gs-chip" data-prem="${x[0]}">${x[1]} ${esc(x[2])} ⭐</button>`).join("")}</div>`;
    root.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => { cfg.game = b.dataset.pick; renderPicker(root); renderGame(); });
    root.querySelectorAll("[data-prem]").forEach((b) => b.onclick = () => premiumOpen(b.dataset.prem));
  }
  function renderGame() {
    stopActive();
    const area = $("gsGame"), ps = players();
    if (cfg.mode === 2 && ps.length < 2) { area.innerHTML = `<div class="gs-warn" style="font-size:14px">👨‍👩‍👧 Adicione pelo menos 2 pessoas em "Quem vai jogar?" para começar.</div>`; return; }
    const fn = { MIMICA: mimica, QUIZ: quiz, QUEMSOU: whoAmI, COLETA: collect, MEMORIA: memory }[cfg.game] || collect;
    active = fn(area, ps, cfg.audience) || null;
  }
  function renderAll() {
    renderSetup($("gsSetup")); renderPicker($("gsPicker")); renderGame();
  }
  // Delegação: botão "?" das regras
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-rules]"); if (!b) return;
    const c = b.dataset.rules, g = GAMES.find((x) => x[0] === c);
    showModal(`<h3 style="color:var(--deep);font-size:18px">📖 Como jogar: ${esc(g ? g[2] : "")}</h3><div class="note" style="font-size:14px;line-height:1.5">${esc(RULES[RULE_KEY[c]]).replace(/\n/g, "<br>")}</div><button class="btn sec" data-close>Entendi</button>`);
  });

  // =================== 🎭 Mímica ===================
  function mimica(el, ps, aud) {
    const n = ps.length, saved = loadState("mimica", ps);
    let deck = deckFor("charades", kidsChar, adultChar, aud), ci = 0;
    let turn = Math.min(saved ? saved.turn || 0 : 0, n - 1), scores = savedScores(saved, n), finished = !!(saved && saved.finished);
    let phase = 0, think = 10, secs = 60, peek = false, timer = null, peekT = null;
    const save = () => saveState("mimica", ps, { scores, turn, finished });
    const stop = () => { clearInterval(timer); clearTimeout(peekT); };
    function tick() {
      clearInterval(timer);
      timer = setInterval(() => {
        if (phase === 1) { think--; if (think <= 0) { phase = 2; secs = 60; } draw(); }
        else if (phase === 2) { secs--; if (secs <= 0) { phase = 3; bell(); clearInterval(timer); } draw(); }
      }, 1000);
    }
    function next(point) {
      if (phase > 0) markSeen("charades", [deck[ci]]);
      if (point) scores[turn]++;
      turn = (turn + 1) % n; ci++;
      if (ci >= deck.length) { deck = deckFor("charades", kidsChar, adultChar, aud); ci = 0; }
      phase = 0; peek = false; stop(); save(); draw();
    }
    function reset() { clearState("mimica"); scores = scores.map(() => 0); turn = 0; deck = deckFor("charades", kidsChar, adultChar, aud); ci = 0; phase = 0; finished = false; stop(); draw(); }
    function draw() {
      if (finished) {
        el.innerHTML = `<div class="section" style="padding:0">${titleBar("MIMICA", "🎭 Mímica")}${finalHtml(ps, scores, "pontos")}</div>`;
        el.querySelector('[data-act="again"]').onclick = reset;
        const sh = el.querySelector('[data-act="shareRank"]'); if (sh) sh.onclick = () => shareRanking("🎭 Mímica", ps, scores, "pontos");
        return;
      }
      let stage;
      if (phase === 0) stage = `<b style="font-size:20px">🔒 Carta escondida</b><div class="gs-gold" style="font-size:13px">${n > 1 ? "Só " + esc(ps[turn]) + " deve olhar a carta!" : "Toque para ver a carta."}</div><button class="gs-b gs-bw" data-a="reveal" style="margin-top:14px">👀 Revelar mímica</button>`;
      else if (phase === 1) stage = `<b class="gs-gold">🤔 Pense em como fazer…</b><div class="gs-big">${esc(deck[ci])}</div><div class="gs-gold" style="font-size:13px">A mímica começa em</div><div style="font-size:48px;font-weight:700">${think}</div><button class="gs-b gs-bw" data-a="go" style="max-width:220px">▶️ Começar já</button>`;
      else stage = `<b style="font-size:22px;color:${phase === 2 && secs <= 10 ? "#FF8A80" : "var(--softgold)"}">${phase === 2 ? "⏱️ " + secs + "s" : "🔔 Tempo esgotado!"}</b>
        ${phase === 2 && !peek ? `<button class="gs-peek" data-a="peek">👀 Ver novamente (3s)</button>` : `<div class="gs-big" style="min-height:56px;display:grid;place-items:center">${esc(deck[ci])}</div>`}
        <div style="font-size:15px;margin-top:8px">${n > 1 ? esc(others(ps, turn)) + " acertou?" : "Deu certo?"}</div>
        <div class="gs-two"><button class="gs-b gs-by" data-a="hit">✅ Acertaram</button><button class="gs-b gs-br" data-a="miss">❌ Não acertaram</button></div>`;
      el.innerHTML = `<div class="section" style="padding:0">${titleBar("MIMICA", "🎭 Mímica")}${n <= 1 ? soloNote() : ""}
        ${turnBanner(ps, turn, phase === 0 ? "Vez de fazer a mímica" : "Fazendo a mímica agora")}
        ${n > 1 ? roles([["🎭 " + ps[turn], "faz a mímica, sem falar"], ["🙋 " + others(ps, turn), "tenta adivinhar"]]) : ""}
        <div class="gs-stage gs-green">${stage}</div>
        ${scoreBoard(ps, scores, turn)}${n <= 1 ? `<b style="color:var(--green)">Acertos: ${scores[0]}</b>` : ""}
        ${n > 1 ? `<button class="gs-b gs-bd" data-a="end" ${phase !== 0 ? "disabled style=opacity:.5" : ""}>🏁 Encerrar partida e ver o ranking</button>` : ""}
        <button class="gs-b gs-bt" data-a="reset">Zerar placar e embaralhar cartas</button></div>`;
      const on = (a, f) => { const b = el.querySelector(`[data-a="${a}"]`); if (b) b.onclick = f; };
      on("reveal", () => { audio(); phase = 1; think = 10; draw(); tick(); });
      on("go", () => { phase = 2; secs = 60; draw(); tick(); });
      on("peek", () => { peek = true; draw(); clearTimeout(peekT); peekT = setTimeout(() => { peek = false; draw(); }, 3000); });
      on("hit", () => next(true)); on("miss", () => next(false));
      on("end", () => { if (phase === 0) { finished = true; save(); draw(); } });
      on("reset", reset);
    }
    draw();
    return { stop };
  }

  // =================== 🧠 Quiz ===================
  function quiz(el, ps, aud) {
    const n = ps.length, total = Math.min(n <= 1 ? 10 : n * 3, quizPoolSize(aud)), saved = loadState("quiz", ps);
    const all = {}; kidsQuiz.concat(adultQuiz).forEach((q) => (all[q.q] = q));
    let qs = saved && saved.questions ? saved.questions.map((t) => all[t]).filter(Boolean) : null;
    if (!qs || !qs.length || qs.length !== saved.questions.length) qs = null;
    let questions = qs || pickQuiz(aud, total);
    let qi = qs ? saved.qIndex || 0 : 0, owner = Math.min(saved ? saved.owner || 0 : 0, n - 1), turn = owner;
    let stealing = false, wrong = [], resolved = false, result = "", scores = savedScores(saved, n);
    let shuffledOpts = null; // ordem fixa por pergunta
    const save = () => saveState("quiz", ps, { scores, qIndex: qi, owner, questions: questions.map((q) => q.q) });
    function announce(title, name, detail) {
      if (n <= 1) return;
      showModal(`<div class="center"><b style="font-size:18px;color:${title.startsWith("🔁") ? "var(--berry)" : "var(--green)"}">${esc(title)}</b>
        <div style="margin:10px auto;display:inline-block;background:var(--softgold);color:#3D2A05;border-radius:999px;padding:6px 14px;font-weight:700;font-size:13px">📱 Passe o celular para:</div>
        <div style="font-size:34px;font-weight:700;color:var(--deep);line-height:1.1">${esc(name)}</div><p class="note" style="font-size:15px">${esc(detail)}</p></div>
        <button class="btn" data-close>Sou eu, mostrar a pergunta</button>`);
    }
    function restart() { clearState("quiz"); questions = pickQuiz(aud, total); qi = 0; owner = 0; turn = 0; stealing = false; wrong = []; resolved = false; result = ""; scores = scores.map(() => 0); draw(); announce("🎯 Primeira pergunta", ps[0], "É a sua vez de responder!"); }
    function choose(i) {
      const q = questions[qi];
      if (resolved || wrong.includes(i)) return;
      if (i === q.c) { scores[turn]++; resolved = true; result = n > 1 ? `✅ ${ps[turn]} acertou! +1 ponto` : "✅ Você acertou!"; }
      else {
        wrong.push(i);
        if (n > 1 && !stealing) {
          stealing = true; const nx = (turn + 1) % n;
          result = `❌ ${ps[turn]} errou! Passa a vez para ${ps[nx]} 🔁`;
          announce("🔁 Passa a vez!", ps[nx], `${ps[turn]} errou. Agora é a sua vez de responder, sem a opção errada!`);
          turn = nx;
        } else { resolved = true; result = "❌ A resposta certa era: " + q.o[q.c]; }
      }
      save(); draw();
    }
    function nextQ() {
      qi++; owner = (owner + 1) % n; turn = owner; stealing = false; wrong = []; resolved = false; result = "";
      save(); draw();
      if (qi < questions.length) announce(`➡️ Pergunta ${qi + 1}`, ps[owner], "É a sua vez de responder!");
    }
    function draw() {
      if (qi >= questions.length) {
        el.innerHTML = `<div class="section" style="padding:0">${titleBar("QUIZ", "🧠 Quiz de Natal")}${finalHtml(ps, scores, "acertos")}</div>`;
        el.querySelector('[data-act="again"]').onclick = restart;
        const sh = el.querySelector('[data-act="shareRank"]'); if (sh) sh.onclick = () => shareRanking("🧠 Quiz de Natal", ps, scores, "acertos");
        return;
      }
      const q = questions[qi];
      el.innerHTML = `<div class="section" style="padding:0">${titleBar("QUIZ", "🧠 Quiz de Natal")}
        ${turnBanner(ps, turn, resolved ? "Respondeu" : stealing ? "🔁 Passa a vez! Agora responde" : "Quem responde")}
        <div class="gs-q"><div class="gs-lbl">Pergunta ${qi + 1}/${questions.length}</div><b style="font-size:18px">${esc(q.q)}</b>
          ${q.o.map((o, i) => `<button class="gs-opt${resolved && i === q.c ? " ok" : ""}${wrong.includes(i) ? " bad" : ""}" data-opt="${i}" ${resolved || wrong.includes(i) ? "disabled" : ""}>${esc(o)}</button>`).join("")}
          ${result ? `<div class="gs-res" style="color:${result.startsWith("✅") ? "var(--green)" : "var(--berry)"}">${esc(result)}</div>` : ""}
          ${resolved ? `<div style="color:var(--green);font-size:13px">✨ ${esc(q.f)}</div><button class="gs-b gs-bg" data-a="next">${qi + 1 < questions.length ? "Próxima pergunta" : "Ver resultado final"}</button>` : ""}
        </div>${scoreBoard(ps, scores, turn)}${n <= 1 ? `<b style="color:var(--green)">Acertos: ${scores[0]}</b>` : ""}</div>`;
      el.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => choose(+b.dataset.opt));
      const nb = el.querySelector('[data-a="next"]'); if (nb) nb.onclick = nextQ;
    }
    draw();
    if (n > 1 && qi < questions.length) announce(qi === 0 ? "🎯 Primeira pergunta" : `➡️ Pergunta ${qi + 1}`, ps[owner], "É a sua vez de responder!");
    save();
    return { stop() {} };
  }

  // =================== ❓ Quem Sou Eu? ===================
  function whoAmI(el, ps, aud) {
    const n = ps.length, saved = loadState("whoami", ps);
    let deck = deckFor("whoami", kidsWho, adultWho, aud), idx = 0;
    let turn = Math.min(saved ? saved.turn || 0 : 0, n - 1), scores = savedScores(saved, n), finished = !!(saved && saved.finished), last = (saved && saved.lastResult) || "";
    let len = store.get("whoami_len", 90), phase = 0, prep = 3, secs = len, hits = 0, skips = 0, timer = null, full = null;
    const save = () => saveState("whoami", ps, { scores, turn, finished, lastResult: last });
    function nextCard() { markSeen("whoami", [deck[idx]]); idx++; if (idx >= deck.length) { deck = deckFor("whoami", kidsWho, adultWho, aud); idx = 0; } }
    function closeFull() { clearInterval(timer); if (full) { full.remove(); full = null; } window.removeEventListener("resize", layout); }
    function endRound() {
      closeFull();
      scores[turn] += hits;
      last = n > 1 ? `${ps[turn]} acertou ${hits} e pulou ${skips}.` : `Você acertou ${hits} e pulou ${skips}.`;
      hits = 0; skips = 0; nextCard(); turn = (turn + 1) % n; phase = 0; save(); draw();
    }
    function layout() {
      if (!full) return;
      const rot = full.querySelector(".rot"), w = window.innerWidth, h = window.innerHeight;
      if (h > w) { rot.style.width = h + "px"; rot.style.height = w + "px"; rot.style.transform = "rotate(90deg)"; }
      else { rot.style.width = w + "px"; rot.style.height = h + "px"; rot.style.transform = "none"; }
    }
    function drawFull() {
      if (!full) return;
      const g = ps[turn % n], rot = full.querySelector(".rot");
      if (phase === 1) rot.innerHTML = `<div></div><div><div class="gs-gold" style="font-size:22px;font-weight:700">${esc(g)}, celular na testa!</div><div style="font-size:90px;font-weight:700">${prep}</div><div class="gs-gold">Não olhe para a tela 👀</div></div><div></div>`;
      else {
        rot.innerHTML = `<div class="top"><span style="color:${secs <= 10 ? "#FF8A80" : ""}">⏱️ ${secs}s</span><span>✅ ${hits}</span></div><div class="word">${esc(deck[idx])}</div>
          <div class="btns"><button data-f="skip" style="background:rgba(255,255,255,.2)">⏭️ Pular</button><button data-f="end" style="background:rgba(0,0,0,.3);color:var(--softgold);flex:.7;font-size:14px">🔒 Encerrar</button><button data-f="hit" style="background:var(--green)">✅ Acertou</button></div>`;
        rot.querySelector('[data-f="skip"]').onclick = () => { skips++; nextCard(); drawFull(); };
        rot.querySelector('[data-f="hit"]').onclick = () => { hits++; nextCard(); drawFull(); };
        rot.querySelector('[data-f="end"]').onclick = endRound;
      }
    }
    function start() {
      audio(); phase = 1; prep = 3; secs = len;
      full = document.createElement("div"); full.className = "gs-full"; full.innerHTML = `<div class="rot"></div>`; document.body.appendChild(full);
      window.addEventListener("resize", layout); layout(); drawFull();
      try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); } catch (_) {}
      timer = setInterval(() => {
        if (phase === 1) { prep--; if (prep <= 0) { phase = 2; secs = len; } drawFull(); }
        else if (phase === 2) { secs--; if (secs <= 0) { bell(); endRound(); return; } drawFull(); }
      }, 1000);
    }
    function reset() { clearState("whoami"); scores = scores.map(() => 0); turn = 0; last = ""; finished = false; phase = 0; draw(); }
    function draw() {
      if (finished) {
        el.innerHTML = `<div class="section" style="padding:0">${titleBar("QUEMSOU", "❓ Quem Sou Eu?")}${finalHtml(ps, scores, "acertos")}</div>`;
        el.querySelector('[data-act="again"]').onclick = reset;
        const sh = el.querySelector('[data-act="shareRank"]'); if (sh) sh.onclick = () => shareRanking("❓ Quem Sou Eu?", ps, scores, "acertos");
        return;
      }
      const g = ps[turn % n];
      el.innerHTML = `<div class="section" style="padding:0">${titleBar("QUEMSOU", "❓ Quem Sou Eu?")}${n <= 1 ? soloNote() : ""}
        ${turnBanner(ps, turn, "Vez de colocar o celular na testa")}
        ${n > 1 ? roles([["📱 " + g, "celular na testa, faz as perguntas"], ["💬 " + others(ps, turn), "responde(m) só sim ou não"]]) : ""}
        <div class="gs-row"><b style="font-size:13px">Tempo da vez:</b>${[60, 90, 120].map((s) => `<button class="gs-chip${len === s ? " on" : ""}" data-len="${s}">${s}s</button>`).join("")}</div>
        <div class="gs-stage gs-red"><b class="gs-gold">🔒 Carta oculta</b>
          <div style="font-size:15px">${n > 1 ? esc(g) + ": toque no botão, deite o celular na testa e faça perguntas de sim ou não para descobrir quem você é!" : "Toque no botão para ver as cartas e treinar."}</div>
          <div class="gs-gold" style="font-size:13px;min-height:34px">${esc(last)}</div>
          <button class="gs-b gs-bw" data-a="start" style="color:var(--berry)">${n > 1 ? "▶️ Começar a vez de " + esc(g) : "▶️ Começar"} (${len}s)</button></div>
        ${scoreBoard(ps, scores, turn)}${n <= 1 ? `<b style="color:var(--green)">Total de acertos: ${scores[0]}</b>` : ""}
        ${n > 1 ? `<button class="gs-b gs-bd" data-a="end">🏁 Encerrar partida e ver o ranking</button>` : ""}
        <button class="gs-b gs-bt" data-a="reset">Zerar placar</button></div>`;
      el.querySelectorAll("[data-len]").forEach((b) => b.onclick = () => { len = +b.dataset.len; store.set("whoami_len", len); draw(); });
      el.querySelector('[data-a="start"]').onclick = start;
      const e = el.querySelector('[data-a="end"]'); if (e) e.onclick = () => { finished = true; save(); draw(); };
      el.querySelector('[data-a="reset"]').onclick = reset;
    }
    draw();
    return { stop: closeFull };
  }

  // =================== 🎁 Chuva de Presentes ===================
  const GOOD = [["🎁", 1, 45], ["🎄", 2, 30], ["🦌", 3, 17], ["🎅", 5, 8]];
  const BAD = "🦹‍♂️";
  function pickGood(rng) { let roll = Math.floor(rng() * 100); for (const g of GOOD) { if (roll < g[2]) return g; roll -= g[2]; } return GOOD[0]; }
  function collect(el, ps) {
    const n = ps.length, ROUND = 45, saved = loadState("collect", ps), SIZE = 60, SLACK = 14;
    let best = store.get("collect_best", 0), scores = savedScores(saved, n), turn = Math.min(saved ? saved.turn || 0 : 0, n - 1);
    let played = saved ? saved.played || 0 : 0, seed = saved && saved.seed ? saved.seed : (Math.random() * 1e9) | 0, lastText = (saved && saved.lastText) || "";
    let running = false, raf = 0, items = [], score = 0, lives = 3, elapsed = 0, spawnAcc = 0, lastT = 0, rng = null, nextId = 0, fb = "", sky = null;
    const save = () => saveState("collect", ps, { scores, turn, played, seed, lastText });
    const allDone = () => played >= n;
    function endRound() {
      running = false; cancelAnimationFrame(raf); items = [];
      scores[turn] = score;
      if (score > best) { best = score; store.set("collect_best", best); }
      lastText = n > 1 ? `${ps[turn]} fez ${score} pontos!` : `Você fez ${score} pontos!`;
      played++; if (played < n) turn = (turn + 1) % n;
      save(); draw();
    }
    function newMatch() { clearState("collect"); scores = scores.map(() => 0); turn = 0; played = 0; lastText = ""; seed = (Math.random() * 1e9) | 0; save(); }
    function startRound() {
      audio(); score = 0; lives = 3; elapsed = 0; spawnAcc = 0; lastT = 0; items = []; fb = ""; rng = mulberry(seed); nextId = 0; running = true;
      draw(); raf = requestAnimationFrame(loop);
    }
    function loop(now) {
      if (!running) return;
      if (!lastT) { lastT = now; raf = requestAnimationFrame(loop); return; }
      const dt = Math.min((now - lastT) / 1000, 0.05); lastT = now; elapsed += dt;
      const W = sky.clientWidth, H = sky.clientHeight;
      if (elapsed >= ROUND) { bell(); endRound(); return; }
      const warm = Math.min(Math.max(elapsed / 20, 0), 1), late = Math.min(Math.max((elapsed - 20) / 25, 0), 1);
      const every = Math.max(1 - 0.55 * warm - 0.2 * late, 0.25), speedF = 0.12 + 0.36 * warm + 0.22 * late;
      spawnAcc += dt;
      if (spawnAcc >= every && W > 0) {
        spawnAcc = 0;
        const isBad = rng() < 0.12 + 0.10 * warm, good = pickGood(rng);
        const it = { id: nextId++, e: isBad ? BAD : good[0], p: isBad ? -1 : good[1], x: rng() * Math.max(W - SIZE, 1), y: -SIZE, s: H * speedF * (0.85 + rng() * 0.3) };
        it.el = document.createElement("div"); it.el.className = "gs-item"; it.el.textContent = it.e; sky.appendChild(it.el); items.push(it);
      }
      items = items.filter((it) => { it.y += it.s * dt; if (it.y >= H) { it.el.remove(); return false; } it.el.style.transform = `translate(${it.x}px,${it.y}px)`; return true; });
      const tl = Math.max(Math.floor(ROUND - elapsed), 0), tEl = sky.querySelector("[data-time]"); if (tEl && tEl.textContent !== `⏱️ ${tl}s`) tEl.textContent = `⏱️ ${tl}s`;
      raf = requestAnimationFrame(loop);
    }
    function tap(ev) {
      if (!running) return;
      ev.preventDefault();
      const r = sky.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      let hit = null;
      for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; if (x >= it.x - SLACK && x <= it.x + SIZE + SLACK && y >= it.y - SLACK && y <= it.y + SIZE + SLACK) { hit = it; break; } }
      if (!hit) return;
      hit.el.remove(); items = items.filter((i) => i !== hit);
      if (hit.p < 0) { lives--; fb = `${BAD} Ladrão de Presentes! -1 ❤️`; if (lives <= 0) { endRound(); return; } }
      else { score += hit.p; fb = `+${hit.p} ${hit.e}`; }
      const s = sky.querySelector("[data-score]"); if (s) s.textContent = "⭐ " + score;
      const l = sky.querySelector("[data-lives]"); if (l) l.textContent = "❤️".repeat(Math.max(lives, 0));
      const f = sky.querySelector(".gs-fb"); if (f) f.textContent = fb;
    }
    function draw() {
      const done = allDone();
      let inner;
      if (running) inner = `<div class="gs-hud"><span data-score>⭐ ${score}</span>${n > 1 ? `<span style="font-size:14px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ps[turn])}</span>` : ""}<span data-lives style="font-size:16px">${"❤️".repeat(lives)}</span><span data-time class="gs-gold">⏱️ ${ROUND}s</span></div><div class="gs-fb"></div>`;
      else inner = `<div class="gs-mid">${lastText ? `<div class="gs-gold" style="font-size:15px">${esc(lastText)}</div>` : ""}
        <b style="font-size:22px">${done && n > 1 ? "🏁 Todos jogaram!" : done ? "🏁 Fim da rodada" : n > 1 ? "Vez de " + esc(ps[turn]) : "Pronto para pegar os presentes?"}</b>
        <div class="gs-gold" style="font-size:14px">Recorde: ${best} pontos</div>
        ${done ? "" : `<div class="gs-legend">${GOOD.slice().reverse().map((g) => `<span>${g[0]}</span><b style="color:#7CE0A3">+${g[1]}</b>`).join("")}<span>${BAD}</span><b style="color:#FF8A80">-❤️</b></div>`}
        <button class="gs-b gs-bw" data-a="play" style="width:auto;padding:13px 24px">${done ? "🔁 Nova partida" : "▶️ Começar (45s)"}</button></div>`;
      el.innerHTML = `<div class="section" style="padding:0">${titleBar("COLETA", "🎁 Chuva de Presentes")}
        ${done ? "" : turnBanner(ps, turn, running ? "Jogando agora" : "Vez de jogar")}
        <div class="gs-sky" id="gsSky">${inner}</div>
        ${done && n > 1 && !running ? finalHtml(ps, scores, "pontos") : scoreBoard(ps, scores, turn)}</div>`;
      sky = el.querySelector("#gsSky");
      sky.addEventListener("pointerdown", tap);
      const pb = el.querySelector('[data-a="play"]'); if (pb) pb.onclick = () => { if (allDone()) newMatch(); startRound(); };
      const ag = el.querySelector('[data-act="again"]'); if (ag) ag.onclick = () => { newMatch(); draw(); };
      const sh = el.querySelector('[data-act="shareRank"]'); if (sh) sh.onclick = () => shareRanking("🎁 Chuva de Presentes", ps, scores, "pontos");
    }
    draw();
    return { stop() { running = false; cancelAnimationFrame(raf); } };
  }

  // =================== 🃏 Memória Natalina ===================
  const SYMBOLS = ["🎅", "🎄", "🎁", "⭐", "🦌", "⛄", "🔔", "🍪", "🧦", "🕯️"];
  const PAIRS = [6, 8, 10];
  const newDeck = (round) => { const p = PAIRS[Math.min(Math.max(round, 0), PAIRS.length - 1)], c = shuffle(SYMBOLS).slice(0, p); return shuffle(c.concat(c)); };
  const memPoints = (pairs, flipped) => Math.floor((pairs * pairs * 20) / Math.max(Math.floor(flipped / 2), 1));
  function memory(el, ps) {
    const n = ps.length, saved = loadState("memory", ps);
    let best = store.get("memory_best_score", 0), scores = savedScores(saved, n), round = saved ? saved.round || 0 : 0, turn = Math.min(saved ? saved.turn || 0 : 0, n - 1);
    let phase = saved && saved.phase === 3 ? 3 : 0, deck = newDeck(0), matched = [], revealed = [], flipped = 0, busy = false, last = "", t = null;
    function save() {
      if (phase === 1) return;
      const lastP = turn >= n - 1, sTurn = phase === 2 ? (lastP ? 0 : turn + 1) : turn, sRound = phase === 2 && lastP ? round + 1 : round;
      saveState("memory", ps, { scores, round: sRound, turn: sTurn, phase: phase === 3 || sRound >= PAIRS.length ? 3 : 0 });
    }
    function restart() { clearState("memory"); scores = scores.map(() => 0); round = 0; turn = 0; phase = 0; deck = newDeck(0); matched = []; revealed = []; flipped = 0; last = ""; draw(); }
    function startTurn() { deck = newDeck(round); matched = []; revealed = []; flipped = 0; last = ""; phase = 1; draw(); }
    function nextTurn() {
      if (turn < n - 1) turn++; else { turn = 0; round++; }
      if (round >= PAIRS.length) { phase = 3; if (n === 1 && scores[0] > best) { best = scores[0]; store.set("memory_best_score", best); } }
      else phase = 0;
      save(); draw();
    }
    function flip(i) {
      if (phase !== 1 || busy || matched.includes(i) || revealed.includes(i) || revealed.length >= 2) return;
      revealed.push(i); draw();
      if (revealed.length === 2) {
        busy = true; flipped += 2;
        const [a, b] = revealed;
        const finish = () => {
          busy = false;
          if (matched.length === deck.length) {
            const pts = memPoints(deck.length / 2, flipped); scores[turn] += pts;
            last = n > 1 ? `${ps[turn]} virou ${flipped} cartas e ganhou ${pts} pontos!` : `Você virou ${flipped} cartas e ganhou ${pts} pontos!`;
            phase = 2; save();
          }
          draw();
        };
        if (deck[a] === deck[b]) { matched.push(a, b); revealed = []; finish(); }
        else t = setTimeout(() => { revealed = []; finish(); }, 850);
      }
    }
    function draw() {
      if (phase === 3) {
        el.innerHTML = `<div class="section" style="padding:0">${titleBar("MEMORIA", "🃏 Memória Natalina")}${finalHtml(ps, scores, "pontos")}${n === 1 ? `<div class="note center">Recorde: ${best} pontos</div>` : ""}</div>`;
        el.querySelector('[data-act="again"]').onclick = restart;
        const sh = el.querySelector('[data-act="shareRank"]'); if (sh) sh.onclick = () => shareRanking("🃏 Memória Natalina", ps, scores, "pontos");
        return;
      }
      const pairsNow = PAIRS[Math.min(round, PAIRS.length - 1)];
      let body;
      if (phase === 0) body = `${turnBanner(ps, turn, "Vez de jogar")}<div class="gs-stage" style="background:#E5F3ED;color:var(--deep);min-height:0"><div style="font-size:44px">🃏</div><b style="font-size:20px">Rodada ${round + 1}: ${pairsNow * 2} cartas</b>${last ? `<div class="note">${esc(last)}</div>` : ""}<button class="gs-b gs-bg" data-a="start" style="width:auto;padding:13px 24px">${n > 1 ? "▶️ Começar a vez de " + esc(ps[turn]) : "▶️ Começar rodada"}</button></div>`;
      else {
        body = `${turnBanner(ps, turn, "Jogando agora")}<b style="color:var(--green)">Cartas viradas: ${flipped}</b><div class="gs-mem">${deck.map((s, i) => { const done = matched.includes(i), up = done || revealed.includes(i); return `<button class="gs-cardm${done ? " done" : up ? " up" : ""}" data-c="${i}">${up ? s : "❄️"}</button>`; }).join("")}</div>`;
        if (phase === 2) { const isLast = round === PAIRS.length - 1 && turn === n - 1; body += `<div class="gs-q center"><b style="color:var(--deep)">🎉 ${esc(last)}</b><button class="gs-b gs-bg" data-a="next">${isLast ? "Ver resultado final" : n > 1 ? "Passar a vez" : "Próxima rodada"}</button></div>`; }
      }
      el.innerHTML = `<div class="section" style="padding:0">${titleBar("MEMORIA", "🃏 Memória Natalina")}
        <div class="gs-row"><span class="gs-pill">Rodada ${round + 1}/${PAIRS.length}</span><span class="note">12, 16 e 20 cartas. Quanto menos virar, mais pontos.</span></div>
        ${body}${scoreBoard(ps, scores, turn)}${n <= 1 ? `<b style="color:var(--green)">Pontos: ${scores[0]} • Recorde: ${best}</b>` : ""}
        <button class="gs-b gs-bt" data-a="restart">Recomeçar do zero</button></div>`;
      const on = (a, f) => { const b = el.querySelector(`[data-a="${a}"]`); if (b) b.onclick = f; };
      on("start", startTurn); on("next", nextTurn); on("restart", restart);
      el.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => flip(+b.dataset.c));
    }
    draw();
    return { stop() { clearTimeout(t); } };
  }

  // ---------- Montagem da aba Jogos ----------
  const scroll = document.querySelector("#s3 .scroll");
  scroll.innerHTML = `<div class="hero festive"><div class="e">🎲</div><h2>Jogos da Noite</h2><p>Brincadeiras para animar a família antes ou depois da ceia</p></div>
    <div class="section"><div id="gsSetup"></div><div id="gsPicker" style="display:flex;flex-direction:column;gap:8px"></div><div id="gsGame"></div>
    <div class="soon"><b>${IS_ANDROID ? "⭐ Premium no Android" : "⭐ Premium em breve para iPhone"}</b>${esc(IS_ANDROID ? "Os 8 jogos Premium estão no app Natal.ia para Android." : "Os 8 jogos Premium chegam em breve para iPhone. Enquanto isso, aproveite os jogos grátis!")}${IS_ANDROID ? `<div style="margin-top:10px"><a class="store-btn" href="${PLAY_URL}" target="_blank" rel="noopener">▶️ Baixar na Play Store</a></div>` : ""}</div></div>`;

  // Atalhos da IA e do menu: jogos grátis abrem aqui; Premium mostra o aviso
  window.openGame = function (code) {
    if (FREE.some((f) => f[0] === code)) { cfg.game = code; renderAll(); setTimeout(() => { const g = $("gsPicker"); if (g) g.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); }
    else premiumOpen(code);
  };
  // Para quando sair da aba Jogos: pausa o que estiver rodando e libera a tela
  const origSelect = window.selectTab;
  window.selectTab = function (i) { if (currentTab === 3 && i !== 3) { stopActive(); keepAwake(false); } origSelect(i); if (i === 3) { keepAwake(true); if (!active) renderGame(); } };
  document.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => window.selectTab(+b.dataset.tab));
  const origRenderTabs = window.renderTabs;
  window.renderTabs = function () { origRenderTabs(); document.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => window.selectTab(+b.dataset.tab)); };
  renderAll();
  if (currentTab !== 3) stopActive();
  else keepAwake(true);
})();
