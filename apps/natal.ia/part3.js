// Natal.ia (versão web) — parte 3: Músicas (caixinha de música), Ambiente (lareira, neve, luzes, estrela, porta-retrato),
// Amigo Secreto (sorteio com restrições e PDF secreto) e Cartões de Natal em imagem.
// Depende do script principal (index.html): store, esc, toast, showModal, hideLayers, profile, containsBlockedTerm, selectTab, currentTab.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const SONGS = [{"t":"Noite Feliz","s":"Gruber, 1818 • domínio público","bpm":96,"n":[[7,1.5],[9,0.5],[7,1.0],[4,3.0],[7,1.5],[9,0.5],[7,1.0],[4,3.0],[14,2.0],[14,1.0],[11,3.0],[12,2.0],[12,1.0],[7,3.0],[9,2.0],[9,1.0],[12,1.5],[11,0.5],[9,1.0],[7,1.5],[9,0.5],[7,1.0],[4,3.0],[14,2.0],[14,1.0],[17,1.5],[14,0.5],[11,1.0],[12,3.0],[16,3.0],[12,1.5],[7,0.5],[4,1.0],[7,1.5],[5,0.5],[2,1.0],[0,4.0]]},{"t":"Bate o Sino (Jingle Bells)","s":"Pierpont, 1857 • domínio público","bpm":132,"n":[[4,1.0],[4,1.0],[4,2.0],[4,1.0],[4,1.0],[4,2.0],[4,1.0],[7,1.0],[0,1.5],[2,0.5],[4,3.0],[-100,1.0],[5,1.0],[5,1.0],[5,1.5],[5,0.5],[5,1.0],[4,1.0],[4,1.0],[4,0.5],[4,0.5],[4,1.0],[2,1.0],[2,1.0],[4,1.0],[2,2.0],[7,2.0],[4,1.0],[4,1.0],[4,2.0],[4,1.0],[4,1.0],[4,2.0],[4,1.0],[7,1.0],[0,1.5],[2,0.5],[4,3.0],[-100,1.0],[5,1.0],[5,1.0],[5,1.5],[5,0.5],[5,1.0],[4,1.0],[4,1.0],[4,0.5],[4,0.5],[7,1.0],[7,1.0],[5,1.0],[2,1.0],[0,4.0]]},{"t":"O Pinheirinho","s":"O Tannenbaum • domínio público","bpm":108,"n":[[0,1.0],[5,1.5],[5,0.5],[5,2.0],[7,1.0],[9,1.5],[9,0.5],[9,2.0],[9,1.0],[7,1.0],[9,1.0],[10,2.0],[4,1.0],[7,1.0],[5,2.0],[0,1.0],[5,1.5],[5,0.5],[5,2.0],[7,1.0],[9,1.5],[9,0.5],[9,2.0],[9,1.0],[7,1.0],[9,1.0],[10,2.0],[4,1.0],[7,1.0],[5,3.0]]},{"t":"Deck the Halls","s":"Canção tradicional galesa • domínio público","bpm":120,"n":[[7,1.5],[5,0.5],[4,1.0],[2,1.0],[0,1.0],[2,1.0],[4,1.0],[0,1.0],[2,0.5],[4,0.5],[5,0.5],[2,0.5],[4,1.5],[2,0.5],[0,1.0],[-1,1.0],[0,2.0],[7,1.5],[5,0.5],[4,1.0],[2,1.0],[0,1.0],[2,1.0],[4,1.0],[0,1.0],[2,0.5],[4,0.5],[5,0.5],[2,0.5],[4,1.5],[2,0.5],[0,1.0],[-1,1.0],[0,2.0],[2,1.5],[4,0.5],[5,1.0],[2,1.0],[4,1.5],[5,0.5],[7,1.0],[2,1.0],[4,0.5],[6,0.5],[7,1.0],[9,0.5],[11,0.5],[12,1.0],[11,1.0],[9,1.0],[7,2.0],[7,1.5],[5,0.5],[4,1.0],[2,1.0],[0,1.0],[2,1.0],[4,1.0],[0,1.0],[9,0.5],[9,0.5],[9,0.5],[9,0.5],[7,1.5],[5,0.5],[4,1.0],[2,1.0],[0,2.0]]},{"t":"Joy to the World","s":"Melodia de 1839 • domínio público","bpm":100,"n":[[12,1.0],[11,0.75],[9,0.25],[7,1.5],[5,0.5],[4,1.0],[2,1.0],[0,1.5],[7,0.5],[9,1.5],[9,0.5],[11,1.5],[11,0.5],[12,3.0],[12,0.5],[12,0.5],[11,0.5],[9,0.5],[7,0.5],[7,0.75],[5,0.25],[4,0.5],[12,0.5],[12,0.5],[11,0.5],[9,0.5],[7,0.5],[7,0.75],[5,0.25],[4,0.5],[4,0.5],[4,0.5],[4,0.5],[4,0.5],[4,0.5],[5,0.5],[7,1.5],[5,0.5],[4,0.5],[2,0.5],[2,0.5],[2,0.5],[2,0.5],[4,0.5],[5,1.5],[4,0.5],[2,0.5],[0,0.5],[12,1.0],[9,0.5],[7,0.75],[5,0.25],[4,0.5],[5,0.5],[4,1.0],[2,1.0],[0,2.0]]},{"t":"Hark! The Herald Angels Sing","s":"Mendelssohn, 1840 • domínio público","bpm":104,"n":[[-5,1.0],[0,1.0],[0,1.5],[-1,0.5],[0,1.0],[4,1.0],[4,1.0],[2,1.0],[7,1.0],[7,1.0],[7,1.5],[5,0.5],[4,1.0],[2,1.0],[4,2.0],[-5,1.0],[0,1.0],[0,1.5],[-1,0.5],[0,1.0],[4,1.0],[4,1.0],[2,1.0],[7,1.0],[2,1.0],[2,1.5],[-1,0.5],[-1,1.0],[-3,1.0],[-5,2.0]]},{"t":"Good King Wenceslas","s":"Melodia medieval • domínio público","bpm":112,"n":[[0,1.0],[0,1.0],[0,1.0],[2,1.0],[0,1.0],[0,1.0],[-5,2.0],[-3,1.0],[-5,1.0],[-3,1.0],[-1,1.0],[0,2.0],[0,2.0],[0,1.0],[0,1.0],[0,1.0],[2,1.0],[0,1.0],[0,1.0],[-5,2.0],[-3,1.0],[-5,1.0],[-3,1.0],[-1,1.0],[0,2.0],[0,2.0],[7,1.0],[5,1.0],[4,1.0],[2,1.0],[4,1.0],[2,1.0],[0,2.0],[-3,1.0],[-5,1.0],[-3,1.0],[-1,1.0],[0,2.0],[0,2.0],[-5,1.0],[-5,1.0],[-3,1.0],[-1,1.0],[0,1.0],[0,1.0],[2,2.0],[7,1.0],[5,1.0],[4,1.0],[2,1.0],[0,2.0],[5,2.0],[0,4.0]]},{"t":"We Wish You a Merry Christmas","s":"Canção tradicional inglesa • domínio público","bpm":128,"n":[[0,1.0],[5,1.0],[5,0.5],[7,0.5],[5,0.5],[4,0.5],[2,1.0],[2,1.0],[2,1.0],[7,1.0],[7,0.5],[9,0.5],[7,0.5],[5,0.5],[4,1.0],[0,1.0],[0,1.0],[9,1.0],[9,0.5],[10,0.5],[9,0.5],[7,0.5],[5,1.0],[2,1.0],[0,0.5],[0,0.5],[2,1.0],[7,1.0],[4,1.0],[5,3.0]]}];
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null;
  function audio() { if (!ctx && AC) ctx = new AC(); if (ctx && ctx.state === "suspended") ctx.resume(); return ctx; }

  // ---------- Estilos ----------
  const css = document.createElement("style");
  css.textContent = `
  .p3-card{background:#fff;border-radius:24px;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,.07);display:flex;flex-direction:column;gap:10px}
  .p3-card h4{margin:0;font-size:16px;color:var(--deep)}
  .p3-lbl{font-size:13px;font-weight:700;color:var(--muted)}
  .p3-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
  .p3-chips::-webkit-scrollbar{display:none}
  .p3-chip{flex:none;border:1px solid #CBD5D0;background:#fff;color:var(--deep);border-radius:999px;padding:9px 14px;font-weight:600;font-size:14px;white-space:nowrap}
  .p3-chip.on{background:var(--green);border-color:var(--green);color:#fff}
  .p3-count{display:flex;gap:8px;justify-content:center}
  .p3-count div{flex:1;background:linear-gradient(160deg,#145233,#062415);color:#fff;border-radius:18px;padding:10px 4px;text-align:center;border:1.5px solid #E8C25A}
  .p3-count b{display:block;font-size:26px;color:#FFE4A8;font-variant-numeric:tabular-nums}
  .p3-count small{font-size:11px;opacity:.85}
  .p3-song{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 1px 3px rgba(0,0,0,.07);text-align:left;width:100%}
  .p3-song .ic{width:42px;height:42px;border-radius:50%;background:var(--mint);display:grid;place-items:center;font-size:18px;flex:none;color:var(--deep)}
  .p3-song.on .ic{background:var(--green);color:#fff}
  .p3-song b{display:block;font-size:15px;color:var(--text)}
  .p3-song small{font-size:12px;color:var(--muted)}
  .p3-now{background:linear-gradient(135deg,#0E5C3E,#147A53);color:#fff;border-radius:24px;padding:16px;display:flex;flex-direction:column;gap:10px}
  .p3-now small{color:#FFE4A8;font-weight:700;font-size:12px;letter-spacing:.5px}
  .p3-now b{font-size:18px}
  .p3-now .row{display:flex;gap:8px;flex-wrap:wrap}
  .p3-now button{background:rgba(255,255,255,.16);color:#fff;border-radius:999px;padding:10px 14px;font-weight:700;font-size:14px}
  .p3-bars{display:flex;gap:3px;align-items:flex-end;height:18px}
  .p3-bars i{width:4px;background:#FFE4A8;border-radius:2px;animation:p3b 0.9s ease-in-out infinite}
  .p3-bars i:nth-child(2){animation-delay:.15s}.p3-bars i:nth-child(3){animation-delay:.3s}.p3-bars i:nth-child(4){animation-delay:.45s}
  @keyframes p3b{0%,100%{height:4px}50%{height:18px}}
  .p3-toggle{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;font-weight:600;color:var(--text)}
  .p3-sw{width:48px;height:28px;border-radius:999px;background:#C9CDD2;position:relative;flex:none;transition:background .2s}
  .p3-sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .p3-sw.on{background:var(--green)}.p3-sw.on::after{left:23px}
  .p3-stage{position:relative;width:100%;aspect-ratio:16/10;border-radius:24px;overflow:hidden;background:#05140c;box-shadow:0 4px 14px rgba(0,0,0,.2)}
  .p3-stage video,.p3-stage canvas,.p3-stage .ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
  .p3-stage .ph{transition:opacity .9s;opacity:0;background:#000}
  .p3-stage .ph.on{opacity:1}
  .p3-stage .ph.fit{object-fit:contain}
  .p3-stage .empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:20px;gap:6px;font-size:14px;background:radial-gradient(ellipse at 50% 40%,#145233,#062415)}
  .p3-stage .fsx{position:absolute;top:calc(10px + var(--safe-top));right:10px;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:20px;display:none;z-index:2;transition:opacity .3s}
  .p3-stage.fs{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;aspect-ratio:auto;border-radius:0;z-index:60}
  .p3-stage.fs .fsx{display:block}
  .p3-stage.fs.hidectl .fsx{opacity:0;pointer-events:none}
  .p3-desc{font-size:13px;color:var(--muted);margin:-2px 2px 0}
  .p3-btns{display:flex;gap:8px;flex-wrap:wrap}
  .p3-btns button{flex:1;min-width:130px}
  .p3-small{background:var(--mint);color:var(--deep);border-radius:999px;padding:10px 14px;font-weight:700;font-size:14px}
  .p3-in{flex:1;border:1.5px solid #C9CDD2;border-radius:999px;padding:12px 16px;font-size:16px;outline:none;min-width:0;background:#fff;color:var(--text)}
  .p3-in.err{border-color:var(--berry)}
  .p3-sel{border:1.5px solid #C9CDD2;border-radius:14px;padding:10px;font-size:15px;background:#fff;color:var(--text);flex:1;min-width:0}
  .p3-row{display:flex;gap:8px;align-items:center}
  .p3-add{width:48px;height:48px;border-radius:50%;background:var(--green);color:#fff;font-size:22px;font-weight:700;flex:none}
  .p3-person{display:flex;align-items:center;background:#F0F2F4;border-radius:999px;padding:4px 4px 4px 16px;font-size:14px}
  .p3-person span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .p3-person button{color:var(--berry);padding:8px 12px}
  .p3-err{color:var(--berry);font-size:12px}
  .p3-note{font-size:13px;color:var(--muted);line-height:1.35}
  .p3-reveal{background:radial-gradient(ellipse at 50% 30%,#145233,#062415);color:#fff;border-radius:26px;padding:22px 18px;text-align:center;display:flex;flex-direction:column;gap:10px;border:1.5px solid #E8C25A}
  .p3-reveal h3{margin:0;font-size:22px}
  .p3-reveal .who{font-size:30px;font-weight:800;color:#FFE4A8;word-break:break-word}
  .p3-reveal small{color:#cfe3d8;font-size:13px}
  .p3-reveal .btn{margin-top:2px}
  .p3-reveal .btn.sec{background:rgba(255,255,255,.14);color:#fff}
  .p3-cardprev{width:100%;border-radius:16px;box-shadow:0 2px 10px rgba(0,0,0,.2);display:block}
  .p3-ta{width:100%;min-height:110px;border:1.5px solid #C9CDD2;border-radius:16px;padding:12px;font:inherit;font-size:15px;resize:vertical;box-sizing:border-box}
  `;
  document.head.appendChild(css);

  // ======================================================================
  // MÚSICAS
  // ======================================================================
  const INSTRUMENTS = ["🎼 Caixinha", "🔔 Sinos", "🎹 Piano suave"];
  const music = { song: -1, inst: store.get("mb_inst", 0), loop: store.get("mb_loop", true), src: null, cache: {} };

  function renderSong(si, inst) {
    const key = si + "_" + inst;
    if (music.cache[key]) return music.cache[key];
    const ac = audio(); if (!ac) return null;
    const song = SONGS[si], sr = 22050, spb = 60 / song.bpm;
    let total = 0; for (const [, b] of song.n) total += Math.max(1, Math.floor(b * spb * sr));
    const buf = ac.createBuffer(1, total, sr), d = buf.getChannelData(0);
    let off = 0; const P2 = Math.PI * 2;
    for (const [semi, beats] of song.n) {
      const len = Math.max(1, Math.floor(beats * spb * sr));
      if (semi > -50) {
        const f = 523.25 * Math.pow(2, semi / 12);
        const fade = Math.min(len, 110);
        for (let i = 0; i < len; i++) {
          const t = i / sr; let s;
          if (inst === 1) s = (Math.sin(P2 * f * t) + 0.55 * Math.sin(P2 * f * 2.76 * t) * Math.exp(-t * 3.5) + 0.30 * Math.sin(P2 * f * 5.40 * t) * Math.exp(-t * 6)) * Math.exp(-t * 2.2) * 9500;
          else if (inst === 2) s = (Math.sin(P2 * f * 0.5 * t) + 0.45 * Math.sin(P2 * f * t) * Math.exp(-t * 4) + 0.18 * Math.sin(P2 * f * 1.5 * t) * Math.exp(-t * 6)) * Math.min(1, t / 0.008) * Math.exp(-t * 3) * 12000;
          else s = (Math.sin(P2 * f * t) + 0.28 * Math.sin(P2 * f * 2 * t) * Math.exp(-t * 7)) * Math.exp(-t * 3.8) * 14500;
          if (i > len - fade) s *= (len - i) / fade;
          d[off + i] = Math.max(-32000, Math.min(32000, s)) / 32768;
        }
      }
      off += len;
    }
    return (music.cache[key] = buf);
  }
  function stopMusic(silent) {
    if (music.src) { try { music.src.onended = null; music.src.stop(); } catch (_) {} music.src = null; }
    music.song = -1; ambient.update(); if (!silent) renderMusic();
  }
  function playSong(si) {
    const ac = audio(); if (!ac) { toast("Seu navegador não toca áudio 😕"); return; }
    if (music.src) { try { music.src.onended = null; music.src.stop(); } catch (_) {} }
    const buf = renderSong(si, music.inst); if (!buf) return;
    const g = ac.createGain(); g.gain.value = 0.9; g.connect(ac.destination);
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = music.loop; src.connect(g);
    src.onended = () => { if (music.src === src) { music.src = null; music.song = -1; ambient.update(); renderMusic(); } };
    src.start(); music.src = src; music.song = si; ambient.update(); renderMusic();
  }

  function countdownParts() {
    const now = new Date(); let y = now.getFullYear();
    if (now.getMonth() === 11 && now.getDate() === 25) return null;
    let target = new Date(y, 11, 25, 0, 0, 0);
    if (now > target) target = new Date(y + 1, 11, 25);
    let s = Math.max(0, Math.floor((target - now) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    return [d, Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  }
  function tickCountdown() {
    const el = $("p3count"); if (!el) return;
    const p = countdownParts();
    if (!p) { el.innerHTML = `<div><b>🎄</b><small>Feliz Natal!</small></div>`; return; }
    const lb = ["dias", "horas", "min", "seg"];
    el.innerHTML = p.map((v, i) => `<div><b>${i ? String(v).padStart(2, "0") : v}</b><small>${lb[i]}</small></div>`).join("");
  }

  function renderMusic() {
    const sec = document.querySelector("#s0 .section"); if (!sec) return;
    const playing = music.song >= 0;
    sec.innerHTML = `
      <div class="p3-card"><h4>⏳ Contagem regressiva para o Natal</h4><div class="p3-count" id="p3count"></div></div>
      ${playing ? `<div class="p3-now"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><small>TOCANDO AGORA</small><br><b>${esc(SONGS[music.song].t)}</b></div><div class="p3-bars"><i></i><i></i><i></i><i></i></div></div>
        <div class="row"><button data-mstop>⏹️ Parar</button><button data-mfire>🕯️ Ver com Lareira</button></div></div>` : ""}
      <div class="p3-card">
        <h4>🎶 Caixinha de música</h4>
        <div class="p3-lbl">Timbre</div>
        <div class="p3-chips">${INSTRUMENTS.map((n, i) => `<button class="p3-chip ${music.inst === i ? "on" : ""}" data-minst="${i}">${n}</button>`).join("")}</div>
        <div class="p3-toggle"><span>🔁 Repetir</span><button class="p3-sw ${music.loop ? "on" : ""}" data-mloop aria-label="Repetir"></button></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${SONGS.map((s, i) => `<button class="p3-song ${music.song === i ? "on" : ""}" data-msong="${i}"><span class="ic">${music.song === i ? "⏸" : "▶"}</span><span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></span></button>`).join("")}
      </div>
      <div class="p3-note" style="text-align:center">Melodias em domínio público, tocadas pelo próprio app.</div>`;
    tickCountdown();
    sec.querySelectorAll("[data-msong]").forEach((b) => b.onclick = () => { const i = +b.dataset.msong; if (music.song === i) stopMusic(); else playSong(i); });
    sec.querySelectorAll("[data-minst]").forEach((b) => b.onclick = () => { music.inst = +b.dataset.minst; store.set("mb_inst", music.inst); if (music.song >= 0) playSong(music.song); else renderMusic(); });
    const lp = sec.querySelector("[data-mloop]"); lp.onclick = () => { music.loop = !music.loop; store.set("mb_loop", music.loop); if (music.src) music.src.loop = music.loop; renderMusic(); };
    const st = sec.querySelector("[data-mstop]"); if (st) st.onclick = () => stopMusic();
    const fi = sec.querySelector("[data-mfire]"); if (fi) fi.onclick = () => { ambient.scene = 0; window.selectTab(1); };
  }
  setInterval(tickCountdown, 1000);

  // ======================================================================
  // AMBIENTE
  // ======================================================================
  const SCENES = [["🕯️ Lareira", "Lareira aconchegante em loop contínuo com estalidos de lenha."],
    ["❄️ Neve", "Janela rústica com neve caindo suavemente e brisa de inverno."],
    ["✨ Luzes", "Luzes bokeh pulsando no ritmo da noite."],
    ["🌟 Noite Feliz", "Estrela de Belém com brilho sereno."],
    ["🖼️ Porta-retrato", "Fotos da família passando sozinhas, com som de lareira."]];
  const VIDEOS = { 0: "media/lareira_natal.mp4", 1: "media/neve_natal.mp4", 2: "media/luzes_natal.mp4", 3: "media/noite_feliz.mp4" };

  const ambient = {
    scene: 0, sound: false, timer: 0, remaining: 0, keepOn: store.get("amb_keep", true),
    interval: store.get("pf_interval", 8), fill: store.get("pf_fill", true),
    photos: [], photoIdx: 0, raf: 0, node: null, gain: null, bufs: {}, wake: null, fs: false,
    update() { // volume da lareira mais baixo quando a caixinha está tocando, como no app
      if (this.gain) this.gain.gain.value = (music.song >= 0 ? 8500 : 13500) / 32768;
    }
  };

  function noiseBuffer(kind) {
    if (ambient.bufs[kind]) return ambient.bufs[kind];
    const ac = audio(), sr = 22050;
    const secs = kind === 1 ? 2 / 0.22 : 8; // vento: dois ciclos completos da rajada para o loop não emendar
    const n = Math.floor(secs * sr), buf = ac.createBuffer(1, n, sr), d = buf.getChannelData(0);
    let lp = 0, phase = 0, crackle = 0;
    for (let i = 0; i < n; i++) {
      const white = Math.random() * 2 - 1; lp = lp * 0.93 + white * 0.07; let s;
      if (kind === 0) { if (Math.random() < 1 / 1400) crackle = 0.55 + Math.random() * 0.4; const pop = crackle * (Math.random() * 2 - 1); crackle *= 0.985; s = lp * 0.42 + pop * 0.58; }
      else if (kind === 1) { phase += 2 * Math.PI * 0.22 / sr; s = lp * 0.52 * (0.55 + 0.45 * Math.sin(phase)); }
      else { phase += 2 * Math.PI * 110 / sr; s = lp * 0.22 + Math.sin(phase) * 0.025; }
      d[i] = Math.max(-1, Math.min(1, s));
    }
    return (ambient.bufs[kind] = buf);
  }
  function soundKind() { return ambient.scene === 0 || ambient.scene === 4 ? 0 : ambient.scene === 1 ? 1 : 2; }
  function stopAmbientSound() { if (ambient.node) { try { ambient.node.stop(); } catch (_) {} ambient.node = null; } }
  function startAmbientSound() {
    stopAmbientSound();
    if (!ambient.sound || currentTab !== 1) return;
    const ac = audio(); if (!ac) return;
    if (!ambient.gain) { ambient.gain = ac.createGain(); ambient.gain.connect(ac.destination); }
    ambient.update();
    const src = ac.createBufferSource(); src.buffer = noiseBuffer(soundKind()); src.loop = true; src.connect(ambient.gain); src.start();
    ambient.node = src;
  }
  setInterval(() => {
    if (ambient.timer > 0 && ambient.sound) {
      ambient.remaining--;
      if (ambient.remaining <= 0) { ambient.sound = false; ambient.timer = 0; stopAmbientSound(); if (currentTab === 1) renderAmbientControls(); toast("Som da lareira desligado pelo timer 🌙"); }
      else { const el = $("p3remain"); if (el) el.textContent = fmtRemain(); }
    }
  }, 1000);
  const fmtRemain = () => `Desliga em ${Math.floor(ambient.remaining / 60)}:${String(ambient.remaining % 60).padStart(2, "0")}`;

  // Tela sempre ligada (Wake Lock, quando o navegador permite)
  async function applyWake() {
    const want = ambient.keepOn && currentTab === 1 && document.visibilityState === "visible";
    try {
      if (want && !ambient.wake && navigator.wakeLock) { ambient.wake = await navigator.wakeLock.request("screen"); ambient.wake.addEventListener("release", () => { ambient.wake = null; }); }
      else if (!want && ambient.wake) { await ambient.wake.release(); ambient.wake = null; }
    } catch (_) { ambient.wake = null; }
  }
  document.addEventListener("visibilitychange", applyWake);

  // ---------- Fotos do porta-retrato (ficam só neste aparelho, no IndexedDB) ----------
  const DB = { db: null };
  function openDb() {
    return new Promise((res, rej) => {
      if (DB.db) return res(DB.db);
      if (!window.indexedDB) return rej(new Error("sem IndexedDB"));
      const r = indexedDB.open("natalia_frame", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("photos", { keyPath: "id", autoIncrement: true });
      r.onsuccess = () => { DB.db = r.result; res(DB.db); };
      r.onerror = () => rej(r.error);
    });
  }
  async function dbAll() {
    const db = await openDb();
    return new Promise((res) => { const q = db.transaction("photos").objectStore("photos").getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); });
  }
  async function dbAdd(blob) { const db = await openDb(); return new Promise((res) => { const t = db.transaction("photos", "readwrite"); t.objectStore("photos").add({ blob, at: Date.now() }); t.oncomplete = res; t.onerror = res; }); }
  async function dbClear() { const db = await openDb(); return new Promise((res) => { const t = db.transaction("photos", "readwrite"); t.objectStore("photos").clear(); t.oncomplete = res; t.onerror = res; }); }
  async function loadPhotos() {
    ambient.photos.forEach((u) => URL.revokeObjectURL(u));
    try { ambient.photos = (await dbAll()).map((r) => URL.createObjectURL(r.blob)); } catch (_) { ambient.photos = []; }
    ambient.photoIdx = 0;
  }
  function shrinkImage(file) {
    return new Promise((res) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        c.toBlob((b) => res(b), "image/jpeg", 0.86);
      };
      img.onerror = () => { URL.revokeObjectURL(url); res(null); };
      img.src = url;
    });
  }
  let photoTimer = 0;
  function startSlideshow() {
    clearInterval(photoTimer);
    if (ambient.scene !== 4 || ambient.photos.length < 2) return;
    photoTimer = setInterval(() => {
      const st = $("p3stage"); if (!st) return;
      const layers = st.querySelectorAll(".ph"); if (layers.length < 2) return;
      ambient.photoIdx = (ambient.photoIdx + 1) % ambient.photos.length;
      const on = st.querySelector(".ph.on"), off = [...layers].find((l) => l !== on);
      off.src = ambient.photos[ambient.photoIdx];
      const swap = () => { off.classList.add("on"); on.classList.remove("on"); };
      if (off.complete) swap(); else off.onload = swap;
    }, ambient.interval * 1000);
  }

  // ---------- Cenas desenhadas (luzes e estrela) ----------
  function stopCanvas() { cancelAnimationFrame(ambient.raf); ambient.raf = 0; }
  function startCanvas(cv, kind) {
    stopCanvas();
    const g = cv.getContext("2d");
    const resize = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr); };
    resize(); cv._resize = resize;
    const rnd = (a, b) => a + Math.random() * (b - a);
    const cols = ["255,196,92", "255,120,90", "120,220,150", "255,236,170", "140,190,255", "255,150,190"];
    const dots = Array.from({ length: kind === 2 ? 46 : 140 }, () => ({ x: Math.random(), y: Math.random(), r: kind === 2 ? rnd(0.03, 0.11) : rnd(0.6, 2.2), c: cols[Math.floor(Math.random() * cols.length)], p: rnd(0, 6.28), s: rnd(0.4, 1.4), vx: rnd(-0.004, 0.004), vy: rnd(-0.006, -0.001) }));
    const t0 = performance.now();
    const frame = (now) => {
      const t = (now - t0) / 1000, W = cv.width, H = cv.height, M = Math.min(W, H);
      if (kind === 2) {
        const bg = g.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H / 2, Math.max(W, H) * 0.75); bg.addColorStop(0, "#1b1208"); bg.addColorStop(1, "#050302");
        g.fillStyle = bg; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
        for (const d of dots) {
          d.x += d.vx / 60; d.y += d.vy / 60; if (d.y < -0.15) { d.y = 1.15; d.x = Math.random(); } if (d.x < -0.15) d.x = 1.15; if (d.x > 1.15) d.x = -0.15;
          const a = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(t * d.s + d.p)), R = d.r * M;
          const gr = g.createRadialGradient(d.x * W, d.y * H, 0, d.x * W, d.y * H, R);
          gr.addColorStop(0, `rgba(${d.c},${a})`); gr.addColorStop(0.7, `rgba(${d.c},${a * 0.55})`); gr.addColorStop(1, `rgba(${d.c},0)`);
          g.fillStyle = gr; g.beginPath(); g.arc(d.x * W, d.y * H, R, 0, 7); g.fill();
        }
        g.globalCompositeOperation = "source-over";
      } else {
        const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#030a1f"); bg.addColorStop(0.7, "#0b1d40"); bg.addColorStop(1, "#16284d");
        g.fillStyle = bg; g.fillRect(0, 0, W, H);
        for (const d of dots) { const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * d.s * 2 + d.p)); g.fillStyle = `rgba(255,250,235,${a})`; g.beginPath(); g.arc(d.x * W, d.y * H * 0.85, d.r * (M / 400), 0, 7); g.fill(); }
        const cx = W / 2, cy = H * 0.34, pulse = 1 + 0.06 * Math.sin(t * 1.3), R = M * 0.07 * pulse;
        const glow = g.createRadialGradient(cx, cy, 0, cx, cy, M * 0.45 * pulse); glow.addColorStop(0, "rgba(255,236,170,.55)"); glow.addColorStop(0.25, "rgba(255,210,120,.18)"); glow.addColorStop(1, "rgba(255,210,120,0)");
        g.fillStyle = glow; g.fillRect(0, 0, W, H);
        g.save(); g.translate(cx, cy); g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 8; i++) { const L = (i % 2 ? 0.16 : (i === 7 ? 0.62 : 0.34)) * M * pulse, w = M * 0.012; g.rotate(Math.PI / 4); const lg = g.createLinearGradient(0, 0, 0, L); lg.addColorStop(0, "rgba(255,244,210,.9)"); lg.addColorStop(1, "rgba(255,244,210,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(-w, 0); g.lineTo(0, L); g.lineTo(w, 0); g.fill(); }
        g.globalCompositeOperation = "source-over"; g.fillStyle = "#FFF6DA"; g.beginPath();
        for (let i = 0; i < 10; i++) { const rr = i % 2 ? R * 0.42 : R, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
        g.closePath(); g.fill(); g.restore();
        g.fillStyle = "#04091a"; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += W / 40) g.lineTo(x, H * 0.9 - Math.sin(x / W * 5 + 1) * H * 0.035 - Math.sin(x / W * 13) * H * 0.012); g.lineTo(W, H); g.fill();
      }
      ambient.raf = requestAnimationFrame(frame);
    };
    ambient.raf = requestAnimationFrame(frame);
  }

  function stageHtml() {
    const s = ambient.scene;
    let inner = "";
    if (VIDEOS[s]) inner = `<video src="${VIDEOS[s]}" autoplay muted loop playsinline preload="auto"></video>`;
    else if (s === 2 || s === 3) inner = `<canvas></canvas>`;
    else if (!ambient.photos.length) inner = `<div class="empty"><div style="font-size:36px">🖼️</div><b>Seu porta-retrato digital</b><span>Adicione fotos da família e elas passam sozinhas na tela.</span></div>`;
    else { const u = ambient.photos[ambient.photoIdx % ambient.photos.length]; inner = `<img class="ph on ${ambient.fill ? "" : "fit"}" src="${u}" alt=""><img class="ph ${ambient.fill ? "" : "fit"}" alt="">`; }
    return `<div class="p3-stage ${ambient.fs ? "fs" : ""}" id="p3stage">${inner}<button class="fsx" data-afsx aria-label="Sair da tela cheia">✕</button></div>`;
  }
  function mountStage() {
    stopCanvas(); clearInterval(photoTimer);
    const st = $("p3stage"); if (!st) return;
    const cv = st.querySelector("canvas"); if (cv && currentTab === 1) startCanvas(cv, ambient.scene);
    const v = st.querySelector("video"); if (v) { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); v.onerror = () => { st.insertAdjacentHTML("afterbegin", `<div class="empty"><b>Não foi possível carregar o vídeo</b><span>Verifique sua conexão.</span></div>`); }; }
    startSlideshow();
    st.querySelector("[data-afsx]").onclick = (e) => { e.stopPropagation(); setFullscreen(false); };
    st.onclick = () => { if (ambient.fs) { st.classList.remove("hidectl"); clearTimeout(st._h); st._h = setTimeout(() => st.classList.add("hidectl"), 5000); } };
  }
  function setFullscreen(on) {
    ambient.fs = on;
    const st = $("p3stage"); if (!st) return;
    st.classList.toggle("fs", on); st.classList.remove("hidectl"); clearTimeout(st._h);
    if (on) { st._h = setTimeout(() => st.classList.add("hidectl"), 5000); try { const de = document.documentElement; (de.requestFullscreen || de.webkitRequestFullscreen || (() => {})).call(de); } catch (_) {} try { screen.orientation.lock("landscape").catch(() => {}); } catch (_) {} }
    else { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {} }
    const cv = st.querySelector("canvas"); if (cv && cv._resize) setTimeout(cv._resize, 60);
  }
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && ambient.fs) setFullscreen(false); });
  window.addEventListener("resize", () => { const cv = document.querySelector("#p3stage canvas"); if (cv && cv._resize) cv._resize(); });

  function renderAmbientControls() {
    const box = $("p3actl"); if (!box) return;
    const s = ambient.scene;
    box.innerHTML = `
      <div class="p3-toggle"><span>${ambient.sound ? "🔊" : "🔇"} Som ${s === 1 ? "do vento" : s === 0 || s === 4 ? "da lareira" : "ambiente"}</span><button class="p3-sw ${ambient.sound ? "on" : ""}" data-asound aria-label="Som"></button></div>
      ${ambient.sound ? `<div class="p3-lbl">⏲️ Desligar o som em</div><div class="p3-chips">${[0, 15, 30, 60].map((m) => `<button class="p3-chip ${ambient.timer === m ? "on" : ""}" data-atimer="${m}">${m ? m + " min" : "Desligado"}</button>`).join("")}</div>${ambient.timer ? `<div class="p3-note" id="p3remain">${fmtRemain()}</div>` : ""}` : ""}
      <div class="p3-toggle"><span>💡 Manter a tela ligada</span><button class="p3-sw ${ambient.keepOn ? "on" : ""}" data-akeep aria-label="Manter tela ligada"></button></div>
      ${s === 4 ? `<div class="p3-lbl">Trocar de foto a cada</div><div class="p3-chips">${[5, 8, 15, 30].map((v) => `<button class="p3-chip ${ambient.interval === v ? "on" : ""}" data-aint="${v}">${v} s</button>`).join("")}</div>
        <div class="p3-chips"><button class="p3-chip ${ambient.fill ? "on" : ""}" data-afill="1">Preencher a tela</button><button class="p3-chip ${!ambient.fill ? "on" : ""}" data-afill="0">Foto inteira</button></div>
        <div class="p3-btns"><button class="p3-small" data-aadd>＋ Adicionar fotos</button>${ambient.photos.length ? `<button class="p3-small" style="color:var(--berry)" data-aclear>🗑️ Limpar fotos</button>` : ""}</div>
        <div class="p3-note">${ambient.photos.length ? ambient.photos.length + (ambient.photos.length === 1 ? " foto" : " fotos") + " · " : ""}As fotos ficam só neste aparelho e não são enviadas para nenhum lugar.</div>` : ""}`;
    box.querySelector("[data-asound]").onclick = () => { ambient.sound = !ambient.sound; if (!ambient.sound) ambient.timer = 0; startAmbientSound(); renderAmbientControls(); };
    box.querySelectorAll("[data-atimer]").forEach((b) => b.onclick = () => { ambient.timer = +b.dataset.atimer; ambient.remaining = ambient.timer * 60; renderAmbientControls(); });
    box.querySelector("[data-akeep]").onclick = () => { ambient.keepOn = !ambient.keepOn; store.set("amb_keep", ambient.keepOn); applyWake(); renderAmbientControls(); if (ambient.keepOn && !navigator.wakeLock) toast("Seu navegador não permite manter a tela ligada"); };
    box.querySelectorAll("[data-aint]").forEach((b) => b.onclick = () => { ambient.interval = +b.dataset.aint; store.set("pf_interval", ambient.interval); startSlideshow(); renderAmbientControls(); });
    box.querySelectorAll("[data-afill]").forEach((b) => b.onclick = () => { ambient.fill = b.dataset.afill === "1"; store.set("pf_fill", ambient.fill); document.querySelectorAll("#p3stage .ph").forEach((p) => p.classList.toggle("fit", !ambient.fill)); renderAmbientControls(); });
    const add = box.querySelector("[data-aadd]"); if (add) add.onclick = () => $("p3file").click();
    const clr = box.querySelector("[data-aclear]"); if (clr) clr.onclick = () => {
      showModal(`<h3 style="margin:0">Limpar fotos?</h3><p class="note">Todas as fotos do porta-retrato serão removidas deste aparelho.</p><button class="btn red" id="p3clrok">Limpar fotos</button><button class="btn sec" data-close>Cancelar</button>`);
      $("p3clrok").onclick = async () => { await dbClear(); await loadPhotos(); window.hideLayers(); renderAmbient(); toast("Fotos removidas"); };
    };
  }
  function renderAmbient() {
    const sec = document.querySelector("#s1 .section"); if (!sec) return;
    sec.innerHTML = `
      <div class="p3-chips">${SCENES.map((s, i) => `<button class="p3-chip ${ambient.scene === i ? "on" : ""}" data-ascene="${i}">${s[0]}</button>`).join("")}</div>
      <div class="p3-desc">${SCENES[ambient.scene][1]}</div>
      ${stageHtml()}
      <button class="btn" data-afs>⛶ Tela cheia</button>
      <div class="p3-card" id="p3actl"></div>
      <input type="file" id="p3file" accept="image/*" multiple hidden>`;
    sec.querySelectorAll("[data-ascene]").forEach((b) => b.onclick = () => { ambient.scene = +b.dataset.ascene; renderAmbient(); startAmbientSound(); });
    sec.querySelector("[data-afs]").onclick = () => setFullscreen(true);
    $("p3file").onchange = async (e) => {
      const files = [...(e.target.files || [])].slice(0, 40); if (!files.length) return;
      toast("Adicionando fotos…");
      let ok = 0; for (const f of files) { const b = await shrinkImage(f); if (b) { await dbAdd(b); ok++; } }
      await loadPhotos(); renderAmbient(); toast(ok ? `${ok} ${ok === 1 ? "foto adicionada" : "fotos adicionadas"} 🖼️` : "Não consegui abrir essas fotos");
    };
    mountStage(); renderAmbientControls();
  }

  // ======================================================================
  // AMIGO SECRETO
  // ======================================================================
  const KEEP_MS = 45 * 86400000;
  const ss = store.get("ss_state", null) || { sel: 0, groups: ["Família", "Trabalho", "Escola"].map((n) => ({ name: n, eventName: "", participants: [], restrictions: [], results: null, revealIndex: 0, drawnAt: 0 })) };
  ss.groups.forEach((g) => { if (g.results && Date.now() - g.drawnAt > KEEP_MS) { g.results = null; g.revealIndex = 0; } });
  const saveSS = () => store.set("ss_state", ss);
  const G = () => ss.groups[Math.min(ss.sel, ss.groups.length - 1)];
  const norm = (s) => String(s).trim().toLowerCase();
  const pairKey = (a, b) => [norm(a), norm(b)].sort().join("\u0001");
  let ssErr = "", revealOpen = false, pendingPair = null;

  function draw(names, restrictions) {
    const blocked = new Set(restrictions.map(([a, b]) => pairKey(a, b)));
    const n = names.length, res = new Array(n).fill(-1), used = new Array(n).fill(false);
    const allowed = (g, r) => g !== r && !blocked.has(pairKey(names[g], names[r]));
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let steps = 0;
    function go(left) {
      if (!left) return true;
      if (++steps > 200000) return false;
      let best = -1, bestOpts = null;
      for (let g = 0; g < n; g++) {
        if (res[g] >= 0) continue;
        const opts = []; for (let r = 0; r < n; r++) if (!used[r] && allowed(g, r)) opts.push(r);
        if (!opts.length) return false;
        if (!bestOpts || opts.length < bestOpts.length) { best = g; bestOpts = opts; }
      }
      for (const r of shuffle(bestOpts)) { res[best] = r; used[r] = true; if (go(left - 1)) return true; res[best] = -1; used[r] = false; }
      return false;
    }
    if (!go(n)) return null;
    return shuffle(names.map((nm, i) => [nm, names[res[i]]]));
  }

  function renderSorteio() {
    const sec = document.querySelector("#s4 .section"); if (!sec) return;
    const g = G();
    const groupChips = `<div class="p3-chips">${ss.groups.map((x, i) => `<button class="p3-chip ${i === ss.sel ? "on" : ""}" data-sgrp="${i}">${esc(x.name)}${x.results ? " ✓" : ""}</button>`).join("")}<button class="p3-chip" data-snewgrp>＋ Grupo</button></div>`;
    if (g.results) { sec.innerHTML = groupChips + revealHtml(g); bindSorteio(sec); return; }
    const opts = g.participants.map((p) => `<option>${esc(p)}</option>`).join("");
    sec.innerHTML = groupChips + `
      <div class="p3-card">
        <div class="p3-row"><h4 style="flex:1">🎅 ${esc(g.name)}</h4>${ss.groups.length > 1 ? `<button class="p3-small" style="color:var(--berry)" data-sdelgrp>Excluir grupo</button>` : ""}</div>
        <input class="p3-in" id="p3event" maxlength="40" placeholder="Nome do evento (opcional), ex: Natal da família" value="${esc(g.eventName || "")}">
        <div class="p3-lbl">Participantes (${g.participants.length})</div>
        <div class="p3-row"><input class="p3-in" id="p3name" maxlength="30" placeholder="Nome do participante" autocomplete="off"><button class="p3-add" data-sadd aria-label="Adicionar">＋</button></div>
        ${ssErr ? `<div class="p3-err">${esc(ssErr)}</div>` : ""}
        ${g.participants.map((p, i) => `<div class="p3-person"><span>${esc(p)}</span><button data-sdel="${i}" aria-label="Remover">✕</button></div>`).join("")}
        ${g.participants.length < 3 ? `<div class="p3-note">Adicione pelo menos 3 pessoas para sortear.</div>` : ""}
      </div>
      <div class="p3-card">
        <h4>🚫 Restrições (quem não tira quem)</h4>
        <div class="p3-note">Ex.: casais ou irmãos que não podem se tirar. Vale para os dois lados.</div>
        ${g.restrictions.map(([a, b], i) => `<div class="p3-person"><span>${esc(a)} ✕ ${esc(b)}</span><button data-srdel="${i}" aria-label="Remover">✕</button></div>`).join("")}
        ${pendingPair ? `<div class="p3-row"><select class="p3-sel" id="p3ra">${opts}</select><span>✕</span><select class="p3-sel" id="p3rb">${opts}</select></div><div class="p3-btns"><button class="p3-small" data-srok>Bloquear</button><button class="p3-small" data-srcancel>Cancelar</button></div>` : `<button class="p3-small" data-sradd ${g.participants.length < 2 ? "disabled style='opacity:.5'" : ""}>＋ Bloquear par</button>`}
      </div>
      <button class="btn" data-sdraw ${g.participants.length < 3 ? "disabled style='opacity:.5'" : ""}>🎲 Sortear</button>
      <div class="p3-note" style="text-align:center">O sorteio é feito aqui no aparelho. Ninguém vê o resultado dos outros.</div>`;
    bindSorteio(sec);
    if (pendingPair) { const rb = $("p3rb"); if (rb && rb.options.length > 1) rb.selectedIndex = 1; }
  }

  function revealHtml(g) {
    const N = g.results.length, i = g.revealIndex;
    if (i >= N) return `<div class="p3-reveal"><div style="font-size:44px">🎉</div><h3>Todos já receberam seus resultados!</h3><small>Agora é só esperar o dia da troca de presentes.${g.eventName ? "<br>" + esc(g.eventName) : ""}</small>
      <button class="btn" data-sreset>🔁 Novo sorteio</button></div>`;
    const [giver, recv] = g.results[i];
    if (revealOpen) return `<div class="p3-reveal"><small>${esc(giver)}, você tirou:</small><div class="who" style="font-size:36px">🎁 ${esc(recv)}</div><small>Guarde esse segredo até o dia da troca! 🤫</small>
      <button class="btn" data-snext>🙈 Ocultar e ir para o próximo</button></div>`;
    return `<div class="p3-reveal"><div style="font-size:40px">🎄</div><h3>Hora de descobrir!</h3><small>Participante ${i + 1} de ${N}</small>
      <small>📱 Passe o celular para:</small><div class="who">${esc(giver)}</div>
      <button class="btn" data-sshow>📱 Está presente: revelar agora</button>
      <button class="btn sec" data-spdf>📄 Está ausente: enviar PDF secreto</button></div>
      <button class="p3-small" style="align-self:center;color:var(--berry)" data-sreset>Cancelar e refazer o sorteio</button>`;
  }

  function bindSorteio(sec) {
    const g = G(), on = (sel, fn) => sec.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
    on("[data-sgrp]", (b) => { ss.sel = +b.dataset.sgrp; ssErr = ""; pendingPair = null; revealOpen = false; saveSS(); renderSorteio(); });
    on("[data-snewgrp]", () => {
      showModal(`<h3 style="margin:0">Novo grupo</h3><input class="field" id="p3gname" maxlength="24" placeholder="Ex: Amigos da escola"><div class="err-msg" id="p3gerr" hidden></div><button class="btn" id="p3gok">Criar grupo</button><button class="btn sec" data-close>Cancelar</button>`);
      $("p3gok").onclick = () => {
        const v = $("p3gname").value.trim(), err = $("p3gerr");
        const bad = !v ? "Digite um nome." : containsBlockedTerm(v) ? "Esse nome não é permitido." : ss.groups.some((x) => norm(x.name) === norm(v)) ? "Já existe um grupo com esse nome." : ss.groups.length >= 12 ? "Limite de 12 grupos." : "";
        if (bad) { err.textContent = bad; err.hidden = false; return; }
        ss.groups.push({ name: v, eventName: "", participants: [], restrictions: [], results: null, revealIndex: 0, drawnAt: 0 }); ss.sel = ss.groups.length - 1; saveSS(); window.hideLayers(); renderSorteio();
      };
    });
    on("[data-sdelgrp]", () => {
      showModal(`<h3 style="margin:0">Excluir “${esc(g.name)}”?</h3><p class="note">Os participantes e restrições desse grupo serão apagados.</p><button class="btn red" id="p3gdel">Excluir</button><button class="btn sec" data-close>Cancelar</button>`);
      $("p3gdel").onclick = () => { ss.groups.splice(ss.sel, 1); ss.sel = 0; saveSS(); window.hideLayers(); renderSorteio(); };
    });
    const ev = $("p3event"); if (ev) ev.onchange = () => { const v = ev.value.trim(); if (containsBlockedTerm(v)) { ev.classList.add("err"); toast("Esse nome não é permitido."); return; } ev.classList.remove("err"); g.eventName = v; saveSS(); };
    const addName = () => {
      const inp = $("p3name"), v = inp.value.trim().replace(/\s+/g, " ");
      ssErr = !v ? "" : containsBlockedTerm(v) ? "Esse nome não é permitido." : g.participants.some((p) => norm(p) === norm(v)) ? "Esse nome já está na lista." : g.participants.length >= 60 ? "Limite de 60 participantes." : "";
      if (v && !ssErr) g.participants.push(v);
      saveSS(); renderSorteio(); const n = $("p3name"); if (n) { if (ssErr) n.value = v; n.focus(); }
    };
    on("[data-sadd]", addName);
    const ni = $("p3name"); if (ni) ni.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); addName(); } };
    on("[data-sdel]", (b) => { const nm = g.participants.splice(+b.dataset.sdel, 1)[0]; g.restrictions = g.restrictions.filter(([a, c]) => norm(a) !== norm(nm) && norm(c) !== norm(nm)); ssErr = ""; saveSS(); renderSorteio(); });
    on("[data-srdel]", (b) => { g.restrictions.splice(+b.dataset.srdel, 1); saveSS(); renderSorteio(); });
    on("[data-sradd]", () => { if (g.participants.length >= 2) { pendingPair = true; renderSorteio(); } });
    on("[data-srcancel]", () => { pendingPair = null; renderSorteio(); });
    on("[data-srok]", () => {
      const a = $("p3ra").value, b = $("p3rb").value;
      if (norm(a) === norm(b)) { toast("Escolha duas pessoas diferentes."); return; }
      if (g.restrictions.some(([x, y]) => pairKey(x, y) === pairKey(a, b))) { toast("Esse par já está bloqueado."); return; }
      g.restrictions.push([a, b]); pendingPair = null; saveSS(); renderSorteio();
    });
    on("[data-sdraw]", () => {
      if (g.participants.length < 3) return;
      const r = draw(g.participants, g.restrictions);
      if (!r) { showModal(`<h3 style="margin:0">😕 Não deu</h3><p class="note">Não foi possível sortear com essas restrições. Remova alguma restrição.</p><button class="btn" data-close>Entendi</button>`); return; }
      g.results = r; g.revealIndex = 0; g.drawnAt = Date.now(); revealOpen = false; saveSS(); renderSorteio(); toast("Sorteio feito! 🎉");
    });
    on("[data-sshow]", () => { revealOpen = true; renderSorteio(); });
    on("[data-snext]", () => { revealOpen = false; g.revealIndex++; saveSS(); renderSorteio(); });
    on("[data-spdf]", async (b) => {
      b.disabled = true; b.textContent = "Gerando PDF…";
      const [giver, recv] = g.results[g.revealIndex];
      const sent = await shareSecretPdf(giver, recv, g.eventName || g.name);
      if (sent) { g.revealIndex++; saveSS(); }
      renderSorteio();
    });
    on("[data-sreset]", () => {
      showModal(`<h3 style="margin:0">Novo sorteio?</h3><p class="note">O resultado atual será apagado. Os participantes e as restrições continuam salvos.</p><button class="btn" id="p3rst">Fazer novo sorteio</button><button class="btn sec" data-close>Cancelar</button>`);
      $("p3rst").onclick = () => { g.results = null; g.revealIndex = 0; g.drawnAt = 0; revealOpen = false; saveSS(); window.hideLayers(); renderSorteio(); };
    });
  }

  // ---------- PDF secreto (2 páginas desenhadas em canvas, montadas num PDF simples) ----------
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function fitText(g, text, maxW, size, weight, family) {
    let s = size; do { g.font = `${weight} ${s}px ${family}`; s -= 2; } while (g.measureText(text).width > maxW && s > 12); return g.font;
  }
  const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif', SERIF = 'Georgia,"Times New Roman",serif';
  function festiveBg(g, W, H, seed) {
    const bg = g.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.5, H * 0.75); bg.addColorStop(0, "#145233"); bg.addColorStop(1, "#062415");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.5})`; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 3.2, 0, 7); g.fill(); }
    for (let i = 0; i < 14; i++) { const x = r() * W, y = r() * H, R = 30 + r() * 70, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, "rgba(255,214,120,.16)"); gr.addColorStop(1, "rgba(255,214,120,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    g.strokeStyle = "#E8C25A"; g.lineWidth = 3; rr(g, 26, 26, W - 52, H - 52, 30); g.stroke();
    g.strokeStyle = "rgba(232,194,90,.45)"; g.lineWidth = 1.5; rr(g, 40, 40, W - 80, H - 80, 22); g.stroke();
  }
  function goldCard(g, x, y, w, h) {
    g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 30; g.shadowOffsetY = 10;
    const cg = g.createLinearGradient(x, y, x + w, y + h); cg.addColorStop(0, "rgba(255,244,214,.22)"); cg.addColorStop(1, "rgba(255,244,214,.08)");
    g.fillStyle = cg; rr(g, x, y, w, h, 34); g.fill(); g.restore();
    g.strokeStyle = "rgba(232,194,90,.9)"; g.lineWidth = 2.5; rr(g, x, y, w, h, 34); g.stroke();
  }
  function chevrons(g, cx, y, dir) { g.strokeStyle = "#E8C25A"; g.lineWidth = 5; g.lineCap = "round"; for (let i = 0; i < 3; i++) { g.globalAlpha = 1 - i * 0.28; const yy = y + i * 26 * dir; g.beginPath(); g.moveTo(cx - 22, yy); g.lineTo(cx, yy + 16 * dir); g.lineTo(cx + 22, yy); g.stroke(); } g.globalAlpha = 1; }
  function center(g, text, x, y) { g.textAlign = "center"; g.fillText(text, x, y); }
  function secretPages(giver, recv, group) {
    const W = 1190, H = 1684, out = [];
    for (let p = 0; p < 2; p++) {
      const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
      festiveBg(g, W, H, p ? 777 : 4242); g.textBaseline = "alphabetic";
      if (p === 0) {
        g.fillStyle = "#FFE4A8"; g.font = `700 54px ${SERIF}`; center(g, "Natal.ia ✨", W / 2, 170);
        g.fillStyle = "#fff"; g.font = `800 64px ${SANS}`; center(g, "Resultado do Amigo Secreto", W / 2, 270);
        g.fillStyle = "#cfe3d8"; g.font = fitText(g, group, W - 240, 40, 600, SANS); center(g, group, W / 2, 335);
        goldCard(g, 150, 430, W - 300, 560);
        g.font = `120px ${SANS}`; center(g, "🎁", W / 2, 590);
        g.fillStyle = "#FFE4A8"; g.font = `600 44px ${SANS}`; center(g, "Olá,", W / 2, 690);
        g.fillStyle = "#fff"; g.font = fitText(g, giver, W - 400, 92, 800, SERIF); center(g, giver, W / 2, 800);
        g.fillStyle = "#e7f2ec"; g.font = `500 34px ${SANS}`; center(g, "Este arquivo guarda quem você tirou.", W / 2, 880); center(g, "Só abra a próxima página longe de curiosos!", W / 2, 930);
        g.fillStyle = "#9E2A3B"; rr(g, W / 2 - 330, 1080, 660, 90, 45); g.fill();
        g.fillStyle = "#fff"; g.font = `800 32px ${SANS}`; center(g, "ARQUIVO INDIVIDUAL E SECRETO", W / 2, 1138);
        chevrons(g, W / 2, 1300, 1);
        g.fillStyle = "#cfe3d8"; g.font = `500 30px ${SANS}`; center(g, "Role para a próxima página", W / 2, 1460);
      } else {
        g.fillStyle = "#fff"; g.font = `800 58px ${SANS}`; center(g, "Tudo certo? Ninguém olhando?", W / 2, 230);
        chevrons(g, W / 2, 300, 1);
        g.font = `140px ${SANS}`; center(g, "🎁", W / 2, 560);
        goldCard(g, 120, 640, W - 240, 520);
        g.fillStyle = "#FFE4A8"; g.font = fitText(g, `${giver}, você tirou:`, W - 340, 46, 600, SANS); center(g, `${giver}, você tirou:`, W / 2, 760);
        g.fillStyle = "#fff"; g.font = fitText(g, recv, W - 340, 130, 800, SERIF); center(g, recv, W / 2, 940);
        g.fillStyle = "#e7f2ec"; g.font = `500 36px ${SANS}`; center(g, "Guarde esse segredo até o dia da troca! 🤫", W / 2, 1070);
        g.fillStyle = "#cfe3d8"; g.font = fitText(g, group, W - 240, 36, 600, SANS); center(g, group, W / 2, 1290);
        g.fillStyle = "#FFE4A8"; g.font = `600 30px ${SANS}`; center(g, "Criado com Natal.ia", W / 2, 1520);
      }
      out.push(c.toDataURL("image/jpeg", 0.9));
    }
    return out;
  }
  function makePdf(jpegDataUrls) {
    const enc = (s) => { const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; };
    const parts = [], offs = []; let len = 0;
    const push = (u) => { parts.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; push(enc(`${n} 0 obj\n`)); body.forEach(push); push(enc(`\nendobj\n`)); };
    push(enc("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"));
    const N = jpegDataUrls.length, kids = [];
    for (let i = 0; i < N; i++) kids.push(`${3 + i * 3} 0 R`);
    obj(1, [enc("<< /Type /Catalog /Pages 2 0 R >>")]);
    obj(2, [enc(`<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${N} >>`)]);
    jpegDataUrls.forEach((url, i) => {
      const bin = atob(url.split(",")[1]), img = enc(bin), p = 3 + i * 3;
      const content = "q 595 0 0 842 0 0 cm /Im0 Do Q";
      obj(p, [enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`)]);
      obj(p + 1, [enc(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)]);
      obj(p + 2, [enc(`<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`), img, enc("\nendstream")]);
    });
    const total = 3 + N * 3, xref = len;
    let x = `xref\n0 ${total}\n0000000000 65535 f \n`; for (let i = 1; i < total; i++) x += String(offs[i]).padStart(10, "0") + " 00000 n \n";
    push(enc(x + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`));
    return new Blob(parts, { type: "application/pdf" });
  }
  const safeFile = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "") || "Participante";
  async function shareBlob(blob, name, text) {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text }); return true; } catch (e) { if (e && e.name === "AbortError") return false; }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 20000); return true;
  }
  async function shareSecretPdf(giver, recv, group) {
    try {
      const pdf = makePdf(secretPages(giver, recv, group));
      const text = `Olá, ${giver}! 🎁 Abra o PDF para saber quem você tirou no ${group}. Só olhe a página 2 quando estiver sozinho(a)!`;
      const ok = await shareBlob(pdf, `AmigoSecreto_${safeFile(giver)}.pdf`, text);
      if (ok) toast(`PDF de ${giver} pronto! 📄`);
      return ok;
    } catch (_) { toast("Não consegui gerar o PDF 😕"); return false; }
  }

  // ======================================================================
  // CARTÕES
  // ======================================================================
  const THEMES = [
    { n: "Gala Esmeralda", b1: "#0B291D", b2: "#184A35", a: "#E7C27D", t: "#FFFFFF" },
    { n: "Clássico Rubi", b1: "#541622", b2: "#8A2C3E", a: "#F3D59B", t: "#FFFFFF" },
    { n: "Noite de Inverno", b1: "#0E223D", b2: "#234A73", a: "#D6EAFF", t: "#FFFFFF" },
    { n: "Papel Artesanal", b1: "#F9F1E1", b2: "#EDE0C4", a: "#9E7332", t: "#163D2C", light: true }];
  function wrapLines(g, text, maxW) {
    const lines = [];
    for (const para of String(text).split(/\n+/)) {
      const words = para.split(/\s+/).filter(Boolean); let line = "";
      for (const w of words) { const tst = line ? line + " " + w : w; if (g.measureText(tst).width > maxW && line) { lines.push(line); line = w; } else line = tst; }
      if (line) lines.push(line);
    }
    return lines;
  }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function drawCard(c, th, msg, sign) {
    const W = 1080, H = 1350; c.width = W; c.height = H; const g = c.getContext("2d");
    const bg = g.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H / 2, H * 0.78); bg.addColorStop(0, th.b2); bg.addColorStop(1, th.b1); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    let s = 99; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 18; i++) { const x = r() * W, y = r() * H, R = 40 + r() * 90, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, hexA(th.a, th.light ? 0.16 : 0.2)); gr.addColorStop(1, hexA(th.a, 0)); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    g.fillStyle = th.light ? hexA(th.a, 0.35) : "rgba(255,255,255,.55)";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * W, r() * H, 1.5 + r() * 3, 0, 7); g.fill(); }
    const orn = (x, y, R, col) => { g.strokeStyle = hexA(th.a, 0.8); g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y - R); g.stroke(); const og = g.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R); og.addColorStop(0, "#fff"); og.addColorStop(0.25, col); og.addColorStop(1, th.b1); g.fillStyle = og; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.fillStyle = th.a; g.fillRect(x - R * 0.25, y - R - 10, R * 0.5, 12); };
    orn(150, 150, 34, th.a); orn(930, 120, 28, th.light ? "#9E2A3B" : th.a); orn(860, 200, 22, th.a);
    g.strokeStyle = th.a; g.lineWidth = 4; rr(g, 34, 34, W - 68, H - 68, 26); g.stroke();
    g.strokeStyle = hexA(th.a, 0.5); g.lineWidth = 1.5; rr(g, 50, 50, W - 100, H - 100, 18); g.stroke();
    g.fillStyle = th.a; [[50, 50], [W - 50, 50], [50, H - 50], [W - 50, H - 50]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); });
    g.textBaseline = "alphabetic"; g.fillStyle = th.a; g.font = `700 34px ${SANS}`; g.textAlign = "center";
    if ("letterSpacing" in g) g.letterSpacing = "10px"; g.fillText("BOAS FESTAS", W / 2 + 5, 300); if ("letterSpacing" in g) g.letterSpacing = "0px";
    g.fillStyle = th.t; g.font = `italic 700 112px ${SERIF}`; g.fillText("Feliz Natal!", W / 2, 420);
    g.fillStyle = th.a; g.fillRect(W / 2 - 70, 456, 140, 3);
    // mensagem
    let size = 56, lines; const maxW = W - 300;
    do { g.font = `400 ${size}px ${SERIF}`; lines = wrapLines(g, msg, maxW); size -= 2; } while (lines.length * size * 1.42 > 560 && size > 22);
    size += 2; const lh = size * 1.42, boxH = Math.max(240, lines.length * lh + 100), blockH = boxH + (sign ? 170 : 0), boxY = Math.max(510, 500 + (H - 150 - 500 - blockH) / 2);
    g.fillStyle = th.light ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.08)"; rr(g, 110, boxY, W - 220, boxH, 30); g.fill();
    g.strokeStyle = hexA(th.a, 0.45); g.lineWidth = 2; rr(g, 110, boxY, W - 220, boxH, 30); g.stroke();
    g.fillStyle = th.t; g.font = `400 ${size}px ${SERIF}`;
    const y0 = boxY + (boxH - lines.length * lh) / 2 + size * 0.95; lines.forEach((l, i) => g.fillText(l, W / 2, y0 + i * lh));
    const sy = Math.min(H - 190, boxY + boxH + 80);
    if (sign) { g.fillStyle = hexA(th.t, 0.8); g.font = `italic 400 36px ${SERIF}`; g.fillText("Com carinho,", W / 2, sy); g.fillStyle = th.a; g.font = fitText(g, sign, W - 300, 56, 700, SERIF); g.fillText(sign, W / 2, sy + 66); }
    g.fillStyle = hexA(th.t, 0.55); g.font = `500 24px ${SANS}`; g.fillText("Criado com Natal.ia", W / 2, H - 82);
  }
  function openCardMaker(text) {
    const st = { th: store.get("card_theme", 0), sign: profile.safeName.trim().split(" ")[0] || "", msg: String(text).trim().slice(0, 600) };
    showModal(`<h3 style="margin:0">🎨 Cartão de Natal</h3>
      <div class="p3-chips" id="p3th">${THEMES.map((t, i) => `<button class="p3-chip" data-th="${i}">${t.n}</button>`).join("")}</div>
      <canvas class="p3-cardprev" id="p3cv"></canvas>
      <div class="p3-lbl">Mensagem</div><textarea class="p3-ta" id="p3msg" maxlength="600"></textarea>
      <div class="p3-lbl">Assinatura (opcional)</div><input class="field" id="p3sign" maxlength="30" placeholder="Seu nome ou da família">
      <div class="err-msg" id="p3cerr" hidden>Esse texto não é permitido.</div>
      <button class="btn" id="p3cshare">📤 Compartilhar cartão</button><button class="btn sec" data-close>Fechar</button>`);
    const cv = $("p3cv"); $("p3msg").value = st.msg; $("p3sign").value = st.sign;
    const ok = () => { const bad = containsBlockedTerm(st.msg) || containsBlockedTerm(st.sign); $("p3cerr").hidden = !bad; return !bad; };
    const paint = () => { document.querySelectorAll("#p3th [data-th]").forEach((b) => b.classList.toggle("on", +b.dataset.th === st.th)); if (ok()) drawCard(cv, THEMES[st.th], st.msg || "Feliz Natal!", st.sign); };
    let t; const later = () => { clearTimeout(t); t = setTimeout(paint, 250); };
    document.querySelectorAll("#p3th [data-th]").forEach((b) => b.onclick = () => { st.th = +b.dataset.th; store.set("card_theme", st.th); paint(); });
    $("p3msg").oninput = (e) => { st.msg = e.target.value; later(); };
    $("p3sign").oninput = (e) => { st.sign = e.target.value.trim(); later(); };
    $("p3cshare").onclick = () => {
      if (!ok()) return; paint();
      cv.toBlob(async (b) => { if (b && await shareBlob(b, "Cartao_de_Natal.png", "Feliz Natal! 🎄")) toast("Cartão pronto! 🎄"); }, "image/png");
    };
    paint();
  }
  // Botão "Criar cartão" nas mensagens de cartão do chat
  function addCardButtons() {
    document.querySelectorAll("#chatList .msg [data-share]").forEach((b) => {
      const box = b.parentElement; if (!box || box.querySelector("[data-p3card]")) return;
      const btn = document.createElement("button"); btn.className = "tonal"; btn.dataset.p3card = "1"; btn.textContent = "🎨 Criar cartão";
      btn.onclick = () => openCardMaker(b.dataset.share); box.insertBefore(btn, box.firstChild);
    });
  }
  const origRender = window.renderChat;
  if (typeof origRender === "function") window.renderChat = function () { const r = origRender.apply(this, arguments); try { addCardButtons(); } catch (_) {} return r; };

  // ======================================================================
  // Navegação entre abas: pausa vídeo/animação/som do Ambiente quando sai dele
  // ======================================================================
  const origSelect = window.selectTab;
  window.selectTab = function (i) {
    const r = origSelect.apply(this, arguments);
    if (i === 1) { renderAmbient(); startAmbientSound(); }
    else { stopCanvas(); clearInterval(photoTimer); stopAmbientSound(); document.querySelectorAll("#s1 video").forEach((v) => v.pause()); if (ambient.fs) setFullscreen(false); }
    if (i === 0) renderMusic();
    if (i === 4) renderSorteio();
    applyWake();
    return r;
  };

  renderMusic(); renderSorteio();
  loadPhotos().then(() => { renderAmbient(); if (currentTab !== 1) { stopCanvas(); document.querySelectorAll("#s1 video").forEach((v) => v.pause()); } else startAmbientSound(); });
  addCardButtons();
  window.NatPart3 = { openCardMaker, playSong, stopMusic, draw, makePdf, secretPages };
})();
