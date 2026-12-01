// Lista de presentes da Natal.ia (versão para navegador).
// Mostra sugestões com links de lojas parceiras, só para quem informou 18 anos ou mais.
(function () {
  "use strict";
  const AGES = [["bebe", "Bebê", "0 a 2 anos"], ["crianca", "Criança", "3 a 8"], ["pre_teen", "Pré-adolescente", "9 a 12"], ["adolescente", "Adolescente", "13 a 17"], ["adulto", "Adulto", "18 a 59"], ["idoso", "Idoso", "60+"]];
  const BUDGETS = [30, 50, 100, 200, 500, 1000, 2000];
  const DISCLOSURE = "Links de parceiros: a Natal.ia pode ganhar uma comissão se você comprar, sem custo extra para você. Preços e estoque podem mudar.";
  let DATA = null, loading = null;
  const state = { age: "", max: 0 };

  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (!loading) loading = fetch("presentes.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => (DATA = d)).catch(() => (DATA = { itens: [] }));
    return loading;
  }
  const allowed = () => { try { return !!profile.aiAllowed; } catch (_) { return false; } };
  const money = (v) => "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const linkOf = (it) => it.link_afiliado || it.link;
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  // ---------- estilos ----------
  const css = document.createElement("style");
  css.textContent = `
  .gp-banner{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border-radius:20px;padding:14px 16px;box-shadow:0 1px 4px rgba(0,0,0,.08);border:2px solid var(--softgold);margin:14px 0 4px}
  .gp-banner .ic{font-size:30px;flex:none}
  .gp-banner b{display:block;color:var(--deep);font-size:15px}
  .gp-banner span{display:block;color:#555;font-size:13px;margin-top:2px}
  .gp-banner .ad{margin-left:auto;font-size:10px;font-weight:700;color:var(--gold);border:1px solid var(--gold);border-radius:999px;padding:2px 7px;flex:none;align-self:flex-start}
  .gp-ov{position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;flex-direction:column}
  .gp-hd{padding:calc(var(--safe-top,0px) + 14px) 16px 14px;background:linear-gradient(90deg,var(--deep),var(--green));color:#fff}
  .gp-hd .row{display:flex;align-items:center;gap:8px}
  .gp-hd h2{font-size:20px;margin:0;flex:1}
  .gp-hd .x{color:#fff;font-size:22px;padding:6px 10px}
  .gp-hd p{margin:6px 0 0;font-size:12px;opacity:.9}
  .gp-body{flex:1;overflow:auto;padding:12px 14px 40px}
  .gp-lbl{font-size:13px;font-weight:800;color:var(--deep);margin:10px 2px 6px}
  .gp-row{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
  .gp-ch{flex:none;background:#fff;color:var(--deep);border-radius:999px;padding:8px 13px;font-size:13px;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.1)}
  .gp-ch.on{background:var(--deep);color:#fff}
  .gp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
  .gp-card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);display:flex;flex-direction:column;text-decoration:none;color:inherit}
  .gp-card img{width:100%;aspect-ratio:1;object-fit:cover;background:#eee}
  .gp-card .in{padding:9px 10px 11px;display:flex;flex-direction:column;gap:4px;flex:1}
  .gp-card .nm{font-size:13px;font-weight:700;color:#222;line-height:1.25}
  .gp-card .pr{font-size:13px;color:var(--green);font-weight:800}
  .gp-card .go{margin-top:auto;font-size:12px;font-weight:700;color:var(--deep)}
  .gp-note{font-size:11px;color:#666;margin:12px 2px 0;line-height:1.4}
  .gp-more{display:block;text-align:center;margin:16px 0 0;background:var(--mint);color:var(--deep);border-radius:999px;padding:12px;font-weight:700;text-decoration:none}
  .gp-empty{background:#fff;border-radius:16px;padding:16px;margin-top:12px;color:#444;font-size:14px}
  .gp-inline{margin-top:10px;display:flex;flex-direction:column;gap:8px}
  .gp-mini{display:flex;gap:10px;align-items:center;background:#F6FAF8;border-radius:14px;padding:8px;text-decoration:none;color:inherit}
  .gp-mini img{width:56px;height:56px;border-radius:10px;object-fit:cover;flex:none;background:#eee}
  .gp-mini .nm{font-size:13px;font-weight:700;color:#222;line-height:1.25}
  .gp-mini .pr{font-size:12px;color:var(--green);font-weight:800;margin-top:2px}
  .gp-inline .tiny{font-size:10.5px;color:#777}
  `;
  document.head.appendChild(css);

  // ---------- filtro e ordenação ----------
  function pick(items, age, max, n) {
    let list = items.filter((it) => (!age || it.idades.includes(age)) && (!max || it.preco_a_partir <= max));
    if (max) {
      const target = max * 0.75;
      list.sort((a, b) => Math.abs(a.preco_a_partir - target) - Math.abs(b.preco_a_partir - target));
    } else list.sort((a, b) => a.preco_a_partir - b.preco_a_partir);
    if (!n) return list;
    // variedade: evita repetir a mesma primeira etiqueta
    const out = [], seen = new Set();
    for (const it of list) { const k = it.tags[0]; if (seen.has(k)) continue; seen.add(k); out.push(it); if (out.length >= n) return out; }
    for (const it of list) { if (!out.includes(it)) out.push(it); if (out.length >= n) break; }
    return out;
  }
  function searchUrl(age) {
    const w = { bebe: "bebe", crianca: "infantil", pre_teen: "infantil", adolescente: "adolescente", adulto: "", idoso: "idosos" }[age] || "";
    return "https://shopee.com.br/search?keyword=" + encodeURIComponent(("presente " + w).trim());
  }

  // ---------- tela da lista ----------
  function openList(age, max) {
    if (!allowed()) return;
    state.age = age || ""; state.max = max || 0;
    let ov = document.getElementById("gpOv");
    if (!ov) { ov = document.createElement("div"); ov.id = "gpOv"; ov.className = "gp-ov"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="gp-hd"><div class="row"><h2>🎁 Lista de presentes da Natal.ia</h2><button class="x" aria-label="Fechar" data-gpclose>✕</button></div><p>Ideias para cada idade e cada bolso</p></div><div class="gp-body" id="gpBody"><div class="gp-empty">Carregando…</div></div>`;
    ov.querySelector("[data-gpclose]").onclick = () => ov.remove();
    load().then(renderList);
  }
  function renderList() {
    const body = document.getElementById("gpBody"); if (!body) return;
    const items = pick(DATA.itens || [], state.age, state.max, 0);
    const ch = (on, attr, val, label) => `<button class="gp-ch${on ? " on" : ""}" ${attr}="${val}">${esc(label)}</button>`;
    body.innerHTML =
      `<div class="gp-lbl">Para quem?</div><div class="gp-row">${ch(!state.age, "data-age", "", "Todos")}${AGES.map(([k, l]) => ch(state.age === k, "data-age", k, l)).join("")}</div>` +
      `<div class="gp-lbl">Até quanto?</div><div class="gp-row">${ch(!state.max, "data-max", 0, "Qualquer valor")}${BUDGETS.map((b) => ch(state.max === b, "data-max", b, "até " + money(b))).join("")}</div>` +
      `<div class="gp-note">${esc(DISCLOSURE)}</div>` +
      (items.length ? `<div class="gp-grid">${items.map((it) => `<a class="gp-card" href="${esc(linkOf(it))}" target="_blank" rel="sponsored noopener noreferrer"><img src="${esc(it.imagem)}" alt="" loading="lazy" referrerpolicy="no-referrer"><div class="in"><div class="nm">${esc(it.nome)}</div><div class="pr">a partir de ${money(it.preco_a_partir)}</div><div class="go">Ver na ${esc(it.loja)} →</div></div></a>`).join("")}</div>`
        : `<div class="gp-empty">Ainda não temos sugestões nesta faixa. Toque abaixo para ver mais opções na loja.</div>`) +
      `<a class="gp-more" href="${searchUrl(state.age)}" target="_blank" rel="sponsored noopener noreferrer">🔎 Ver mais opções na Shopee</a>`;
    body.querySelectorAll("[data-age]").forEach((b) => b.onclick = () => { state.age = b.dataset.age; renderList(); });
    body.querySelectorAll("[data-max]").forEach((b) => b.onclick = () => { state.max = +b.dataset.max; renderList(); });
  }

  // ---------- banner no lugar dos anúncios ----------
  const bannerHtml = () => `<button class="gp-banner" data-gpopen><span class="ic">🎁</span><span><b>Lista de presentes da Natal.ia</b><span>Ideias para todas as idades e bolsos →</span></span><span class="ad">Parceiros</span></button>`;
  function placeBanners() {
    const ok = allowed();
    ["s0", "s1", "s3", "s4"].forEach((id) => {
      const sc = document.querySelector(`#${id} .scroll`); if (!sc) return;
      let b = sc.querySelector(":scope > .gp-slot");
      if (!ok) { if (b) b.remove(); return; }
      if (!b) { b = document.createElement("div"); b.className = "gp-slot section"; b.innerHTML = bannerHtml(); sc.appendChild(b); }
      else if (b !== sc.lastElementChild) sc.appendChild(b);
    });
    document.querySelectorAll("[data-gpopen]").forEach((b) => b.onclick = () => openList("", 0));
  }

  // ---------- cartões nas respostas da Natal.ia ----------
  function asksGift(q) {
    const t = norm(q);
    if (t.includes("chuva de presente")) return false;
    return ["presente", "lembrancinha", "o que dar", "dar de natal", "comprar para", "o que eu dou", "presentear"].some((k) => t.includes(k));
  }
  function budgetOf(q) {
    const t = norm(q).replace(/(\d)\.(\d{3})/g, "$1$2");
    let m = t.match(/(\d+(?:,\d+)?)\s*mil\b/); if (m) return parseFloat(m[1].replace(",", ".")) * 1000;
    m = t.match(/r\$\s*(\d+)/) || t.match(/(?:ate|de|uns|por|max(?:imo)?)\s*(\d{2,5})\b/) || t.match(/\b(\d{2,5})\s*(?:reais|conto|pila)/);
    return m ? +m[1] : 0;
  }
  function ageOf(q) {
    const t = norm(q);
    let m = t.match(/(\d{1,2})\s*mes(es)?/); if (m) return "bebe";
    m = t.match(/(\d{1,3})\s*anos?/);
    if (m) { const a = +m[1]; return a <= 2 ? "bebe" : a <= 8 ? "crianca" : a <= 12 ? "pre_teen" : a <= 17 ? "adolescente" : a <= 59 ? "adulto" : "idoso"; }
    if (/\b(bebe|recem|nenem)/.test(t)) return "bebe";
    if (/\b(vo|vovo|avo|avos|idos|bisavo)/.test(t)) return "idoso";
    if (/\b(adolescente|teen|aborrecente)/.test(t)) return "adolescente";
    if (/\b(crianca|filh|sobrinh|net[oa]s?|afilhad|menin)/.test(t)) return "crianca";
    if (/\b(mae|pai|sogr|espos|marido|mulher|namorad|amig|colega|chefe|tia|tio|irma|cunhad|prim)/.test(t)) return "adulto";
    return "";
  }
  function inlineHtml(q) {
    if (!DATA) return "";
    const age = ageOf(q), max = budgetOf(q);
    const items = pick(DATA.itens || [], age, max, 3);
    if (!items.length) return `<div class="gp-inline"><a class="gp-more" style="margin:0" href="${searchUrl(age)}" target="_blank" rel="sponsored noopener noreferrer">🔎 Ver opções na Shopee</a><div class="tiny">${esc(DISCLOSURE)}</div></div>`;
    return `<div class="gp-inline"><b style="font-size:13px;color:var(--deep)">🎁 Algumas opções da lista da Natal.ia:</b>${items.map((it) => `<a class="gp-mini" href="${esc(linkOf(it))}" target="_blank" rel="sponsored noopener noreferrer"><img src="${esc(it.imagem)}" alt="" loading="lazy" referrerpolicy="no-referrer"><div><div class="nm">${esc(it.nome)}</div><div class="pr">a partir de ${money(it.preco_a_partir)} · ${esc(it.loja)}</div></div></a>`).join("")}<button class="tonal" style="margin:0;align-self:flex-start" data-gplist="${esc(age)}|${max}">Ver a lista completa →</button><div class="tiny">${esc(DISCLOSURE)}</div></div>`;
  }
  function decorateChat() {
    if (!allowed() || !DATA) return;
    const nodes = document.querySelectorAll("#chatList > .msg");
    const msgs = chat.messages;
    if (!msgs.some((m) => m.user)) {
      const intro = document.querySelector("#chatList .intro");
      if (intro && !intro.querySelector(".gp-banner")) { intro.insertAdjacentHTML("beforeend", bannerHtml()); }
    } else {
      for (let i = 1; i < msgs.length && i < nodes.length; i++) {
        const m = msgs[i], prev = msgs[i - 1];
        if (m.user || !prev.user || !asksGift(prev.text)) continue;
        if (/não posso|prefiro manter/i.test(m.text.slice(0, 40))) continue;
        nodes[i].insertAdjacentHTML("beforeend", inlineHtml(prev.text));
      }
    }
    document.querySelectorAll("[data-gpopen]").forEach((b) => b.onclick = () => openList("", 0));
    document.querySelectorAll("[data-gplist]").forEach((b) => b.onclick = () => { const [a, mx] = b.dataset.gplist.split("|"); openList(a, BUDGETS.find((x) => x >= +mx) || 0); });
  }

  // encaixa nas funções do app
  const _renderChat = window.renderChat;
  window.renderChat = function () { const r = _renderChat.apply(this, arguments); try { decorateChat(); } catch (e) { console.warn(e); } return r; };
  const _selectTab = window.selectTab;
  window.selectTab = function () { const r = _selectTab.apply(this, arguments); try { placeBanners(); } catch (e) {} return r; };
  window.NatGifts = { open: openList };

  load().then(() => { placeBanners(); if (typeof currentTab !== "undefined" && currentTab === 2) window.renderChat(); });
  // quando a idade é informada/alterada, o perfil muda: reavalia ao voltar para a página
  document.addEventListener("click", () => setTimeout(placeBanners, 50), true);
})();
