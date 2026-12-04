/* Visuels interactifs supplémentaires pour le livre « Développement mobile ».
   S'insèrent dans le moteur du livre via window.__EXTRA_VIS (même signature que ses visuels DOM). */
(function () {
  const KW = /\b(import|void|class|extends|implements|return|const|final|var|late|required|this|super|if|else|switch|case|default|for|in|while|do|break|continue|try|catch|on|finally|throw|async|await|new|null|true|false|get|set|is|as|dynamic|int|double|num|bool|String|List|Map|Widget|BuildContext|State|override)\b/g;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function hl(src) {
    // tokens : commentaires, chaînes, annotations, nombres, mots-clés, Classes
    let out = "", i = 0;
    const re = /(\/\/[^\n]*|#[^\n]*)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(@\w+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\uE000\d+\uE001)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(i, m.index));
      if (m[1]) out += `<span class="xc-com">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="xc-str">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="xc-ann">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="xc-num">${m[4]}</span>`;
      else if (m[5]) {
        const w = m[5];
        if (KW.test(w)) out += `<span class="xc-kw">${w}</span>`;
        else if (/^[A-Z]/.test(w)) out += `<span class="xc-cls">${w}</span>`;
        else out += w;
        KW.lastIndex = 0;
      } else if (m[6]) out += m[6];
      i = re.lastIndex;
    }
    return out + esc(src.slice(i));
  }
  function mk(t, cls) {
    t.classList.add("dom-visual");
    const w = document.createElement("div");
    w.className = "xv " + (cls || "");
    t.appendChild(w);
    return { wrap: w, api: { dispose: () => { t.innerHTML = ""; t.classList.remove("dom-visual"); }, resize: () => {} } };
  }
  function head(w, title, sub) {
    w.insertAdjacentHTML("beforeend", `<div class="xv-title">${title || ""}</div>${sub ? `<div class="xv-sub">${sub}</div>` : ""}`);
  }
  const norm = (s) => String(s).replace(/\s+/g, "").replace(/[‘’]/g, "'").toLowerCase();

  /* ---------- 1. Lecture de code annotée ---------- */
  function code(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-code");
    head(wrap, d.title, d.sub || "Cliquez sur une ligne marquée ● pour l'explication.");
    const lines = d.code.replace(/\n$/, "").split("\n");
    const notes = d.notes || {};
    const pre = document.createElement("div");
    pre.className = "xc-pre";
    pre.innerHTML = lines.map((l, k) => {
      const n = k + 1, has = notes[n];
      return `<div class="xc-line${has ? " has" : ""}" data-n="${n}"><span class="xc-ln">${has ? "●" : n}</span><span class="xc-src">${hl(l) || " "}</span></div>`;
    }).join("");
    wrap.appendChild(pre);
    pre.querySelectorAll(".xc-line.has").forEach((el) => el.addEventListener("click", () => {
      pre.querySelectorAll(".xc-line.on").forEach((x) => x.classList.remove("on"));
      el.classList.add("on");
      onInfo(`Ligne ${el.dataset.n}. `, notes[el.dataset.n]);
    }));
    if (d.terminal) wrap.insertAdjacentHTML("beforeend", `<div class="xc-term">${esc(d.terminal)}</div>`);
    onInfo(d.infoTitle || "Lecture guidée. ", d.info || "Cliquez sur les lignes marquées pour comprendre chaque instruction.");
    return api;
  }

  /* ---------- 2. Code à compléter ---------- */
  function codeFill(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-fill");
    head(wrap, d.title || "Complétez le code", d.intro);
    const blanks = [];
    const src = d.code.replace(/\{\{(.+?)\}\}/g, (_, a) => { blanks.push(a.split("|")); return "\uE000" + (blanks.length - 1) + "\uE001"; });
    let html = hl(src);
    html = html.replace(/\uE000(\d+)\uE001/g, (_, k) => {
      const w = Math.max(...blanks[k].map((x) => x.length)) + 1;
      return `<input class="xf-in" data-k="${k}" spellcheck="false" autocomplete="off" style="width:${Math.min(w, 40)}ch">`;
    });
    const pre = document.createElement("div");
    pre.className = "xc-pre xc-fill";
    pre.innerHTML = html.split("\n").map((l) => `<div class="xc-line"><span class="xc-src">${l || " "}</span></div>`).join("");
    wrap.appendChild(pre);
    const bar = document.createElement("div");
    bar.className = "xf-bar";
    bar.innerHTML = `<button class="xf-btn xf-check">Vérifier</button><button class="xf-btn ghost xf-hint">Indice</button><button class="xf-btn ghost xf-sol">Solution</button><span class="xf-score"></span>`;
    wrap.appendChild(bar);
    const ins = [...pre.querySelectorAll(".xf-in")];
    const score = bar.querySelector(".xf-score");
    bar.querySelector(".xf-check").onclick = () => {
      let ok = 0;
      ins.forEach((el) => {
        const good = blanks[el.dataset.k].some((a) => norm(a) === norm(el.value));
        el.classList.toggle("good", good); el.classList.toggle("bad", !good); if (good) ok++;
      });
      score.textContent = `${ok} / ${ins.length}`;
      onInfo(ok === ins.length ? "Bien joué ! " : "Pas tout à fait. ", ok === ins.length ? (d.explain || "Tout est correct.") : "Les cases en rouge sont à revoir. Essayez l'indice si besoin.");
    };
    bar.querySelector(".xf-hint").onclick = () => onInfo("Indice. ", d.hint || "Relisez la page de gauche.");
    bar.querySelector(".xf-sol").onclick = () => {
      ins.forEach((el) => { el.value = blanks[el.dataset.k][0]; el.classList.add("good"); el.classList.remove("bad"); });
      score.textContent = "solution";
      onInfo("Solution. ", d.explain || "");
    };
    onInfo("Exercice de code. ", "Tapez dans chaque case la partie manquante, puis cliquez sur Vérifier. Les espaces ne comptent pas.");
    return api;
  }

  /* ---------- 3. Que va afficher ce code ? ---------- */
  function predict(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-pred");
    head(wrap, d.title || "Que va afficher ce code ?", d.sub);
    wrap.insertAdjacentHTML("beforeend", `<div class="xc-pre">${d.code.replace(/\n$/, "").split("\n").map((l) => `<div class="xc-line"><span class="xc-src">${hl(l) || " "}</span></div>`).join("")}</div>`);
    wrap.insertAdjacentHTML("beforeend", `<div class="xp-q">${d.q}</div>`);
    const box = document.createElement("div"); box.className = "xp-opts";
    d.options.forEach((o, k) => {
      const b = document.createElement("button"); b.className = "xp-opt"; b.innerHTML = `<code>${esc(o)}</code>`;
      b.onclick = () => {
        box.querySelectorAll(".xp-opt").forEach((x, j) => { x.classList.toggle("good", j === d.correct); x.classList.toggle("bad", j === k && k !== d.correct); });
        onInfo(k === d.correct ? "Exact ! " : "Non. ", d.explain);
      };
      box.appendChild(b);
    });
    wrap.appendChild(box);
    onInfo("Réfléchissez avant de cliquer. ", "Exécutez le code dans votre tête, ligne par ligne.");
    return api;
  }

  /* ---------- 4. Classer (cliquer un élément puis une zone) ---------- */
  function sort(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-sort");
    head(wrap, d.title, d.sub || "Cliquez un élément, puis la colonne où il va.");
    const pool = document.createElement("div"); pool.className = "xs-pool";
    const zones = document.createElement("div"); zones.className = "xs-zones"; zones.style.gridTemplateColumns = `repeat(${d.zones.length},1fr)`;
    let sel = null;
    const items = d.items.map((it, k) => {
      const c = document.createElement("button"); c.className = "chip"; c.textContent = it.t; c.dataset.z = it.z;
      c.onclick = (e) => { e.stopPropagation(); pool.parentNode.querySelectorAll(".chip.sel").forEach((x) => x.classList.remove("sel")); sel = sel === c ? null : c; if (sel) c.classList.add("sel"); };
      pool.appendChild(c); return c;
    });
    d.zones.forEach((z, k) => {
      const el = document.createElement("div"); el.className = "xs-zone"; el.innerHTML = `<div class="xs-zh">${z}</div><div class="xs-zb"></div>`;
      el.onclick = () => {
        if (!sel) return;
        el.querySelector(".xs-zb").appendChild(sel); sel.classList.remove("sel");
        const good = String(sel.dataset.z) === String(k); sel.classList.toggle("good", good); sel.classList.toggle("bad", !good);
        const it = d.items.find((x) => x.t === sel.textContent);
        onInfo(good ? "Bien classé. " : "À revoir. ", it && it.why ? it.why : "");
        sel = null;
        const placed = items.filter((x) => x.parentNode !== pool), good2 = placed.filter((x) => x.classList.contains("good")).length;
        cnt.textContent = `${good2} / ${items.length} bien classés`;
      };
      zones.appendChild(el);
    });
    wrap.appendChild(pool); wrap.appendChild(zones);
    const cnt = document.createElement("div"); cnt.className = "xv-sub"; cnt.textContent = `0 / ${items.length} bien classés`; wrap.appendChild(cnt);
    onInfo("Exercice de classement. ", d.info || "");
    return api;
  }

  /* ---------- 5. Associer (menus déroulants) ---------- */
  function match(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-match");
    head(wrap, d.title, d.sub || "Choisissez la bonne correspondance pour chaque ligne.");
    const rights = d.pairs.map((p) => p[1]).slice().sort();
    const tbl = document.createElement("div"); tbl.className = "xm-tbl";
    d.pairs.forEach((p, k) => {
      const row = document.createElement("div"); row.className = "xm-row";
      row.innerHTML = `<div class="xm-l"><code>${esc(p[0])}</code></div><select class="xm-s"><option value="">— choisir —</option>${rights.map((r) => `<option>${esc(r)}</option>`).join("")}</select>`;
      tbl.appendChild(row);
    });
    wrap.appendChild(tbl);
    const b = document.createElement("button"); b.className = "xf-btn"; b.textContent = "Vérifier"; wrap.appendChild(b);
    b.onclick = () => {
      let ok = 0;
      tbl.querySelectorAll(".xm-row").forEach((r, k) => { const s = r.querySelector("select"); const g = s.value === d.pairs[k][1]; s.classList.toggle("good", g); s.classList.toggle("bad", !g); ok += g; });
      onInfo(`${ok} / ${d.pairs.length} correct${ok > 1 ? "s" : ""}. `, ok === d.pairs.length ? (d.explain || "Parfait.") : "Corrigez les lignes en rouge.");
    };
    onInfo("Associer. ", d.info || "");
    return api;
  }

  /* ---------- 6. Tableau comparatif cliquable ---------- */
  function compare(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-cmp");
    head(wrap, d.title, d.sub || "Cliquez sur une ligne pour la commenter.");
    const tb = document.createElement("table"); tb.className = "xt";
    tb.innerHTML = `<tr>${d.cols.map((c) => `<th>${c}</th>`).join("")}</tr>` + d.rows.map((r, k) => `<tr data-k="${k}">${r.slice(0, d.cols.length).map((c, j) => `<td>${j === 0 ? `<b>${c}</b>` : c}</td>`).join("")}</tr>`).join("");
    wrap.appendChild(tb);
    tb.querySelectorAll("tr[data-k]").forEach((tr) => tr.addEventListener("click", () => {
      tb.querySelectorAll("tr.on").forEach((x) => x.classList.remove("on")); tr.classList.add("on");
      const r = d.rows[tr.dataset.k]; onInfo(r[0] + ". ", r[d.cols.length] || "");
    }));
    onInfo(d.infoTitle || "Comparer. ", d.info || "");
    return api;
  }

  /* ---------- 7. Arbre (widgets, dossiers) ---------- */
  function tree(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-tree");
    head(wrap, d.title, d.sub || "Cliquez sur un nœud. Le bouton ▶ révèle l'arbre niveau par niveau.");
    let depthMax = 0;
    function build(n, dep) {
      depthMax = Math.max(depthMax, dep);
      const li = document.createElement("li"); li.dataset.dep = dep;
      const b = document.createElement("button"); b.className = "xtr-n" + (n.k ? " k-" + n.k : ""); b.innerHTML = n.t;
      b.onclick = () => { wrap.querySelectorAll(".xtr-n.on").forEach((x) => x.classList.remove("on")); b.classList.add("on"); onInfo(n.t.replace(/<[^>]+>/g, "") + ". ", n.d || ""); };
      li.appendChild(b);
      if (n.c && n.c.length) { const ul = document.createElement("ul"); n.c.forEach((c) => ul.appendChild(build(c, dep + 1))); li.appendChild(ul); }
      return li;
    }
    const ul = document.createElement("ul"); ul.className = "xtr"; ul.appendChild(build(d.root, 0)); wrap.appendChild(ul);
    let shown = d.reveal ? 0 : depthMax;
    const apply = () => ul.querySelectorAll("li").forEach((li) => li.style.display = +li.dataset.dep <= shown ? "" : "none");
    apply();
    if (d.reveal) {
      const bar = document.createElement("div"); bar.className = "xf-bar";
      bar.innerHTML = `<button class="xf-btn ghost">◀</button><button class="xf-btn">▶ niveau suivant</button><span class="xf-score"></span>`;
      const [p, n] = bar.querySelectorAll("button"), sc = bar.querySelector("span");
      const upd = () => { apply(); sc.textContent = `niveau ${shown} / ${depthMax}`; };
      p.onclick = () => { shown = Math.max(0, shown - 1); upd(); }; n.onclick = () => { shown = Math.min(depthMax, shown + 1); upd(); };
      wrap.appendChild(bar); upd();
    }
    onInfo(d.infoTitle || "Arbre. ", d.info || "");
    return api;
  }

  /* ---------- 8. Simulateurs Flutter ---------- */
  const phone = (inner, title, extra) => `<div class="xph"><div class="xph-bar">${title || "MiniShop"}${extra || ""}</div><div class="xph-body">${inner}</div></div>`;

  const DEMOS = {
    hotreload(w, d, onInfo) {
      const prods = [["Casque audio", "Audio", "59.90"], ["Clavier sans fil", "Informatique", "34.50"], ["Lampe de bureau", "Maison", "22.00"]];
      let fav = [false, false, false], color = "#0f8b8d";
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = phone(prods.map((p, k) => `<div class="xph-card"><div class="xph-thumb">◼</div><div class="xph-col"><b>${p[0]}</b><span class="mut">${p[1]}</span><span style="color:${color};font-weight:700">${p[2]} DT</span></div><button class="xph-heart ${fav[k] ? "on" : ""}" data-k="${k}">${fav[k] ? "♥" : "♡"}</button></div>`).join(""), "MiniShop");
        ctr.querySelectorAll(".xph-heart").forEach((b) => b.onclick = () => { fav[+b.dataset.k] = !fav[+b.dataset.k]; draw(); onInfo("setState(). ", "isFavorite s'inverse : c'est l'état du FavoriteButton."); });
      };
      draw();
      const bar = document.createElement("div"); bar.className = "xf-bar";
      bar.innerHTML = `<button class="xf-btn">r · hot reload</button><button class="xf-btn ghost">R · hot restart</button>`;
      const [r, R] = bar.querySelectorAll("button");
      r.onclick = () => { color = color === "#0f8b8d" ? "#d1495b" : "#0f8b8d"; draw(); onInfo("Hot reload (r). ", "Le nouveau code (couleur du prix) est injecté, mais l'<b>état est conservé</b> : les cœurs restent rouges."); };
      R.onclick = () => { fav = [false, false, false]; draw(); onInfo("Hot restart (R). ", "L'application redémarre depuis <code>main()</code> : l'<b>état est réinitialisé</b>, les cœurs redeviennent gris."); };
      w.appendChild(bar);
      onInfo("Expérience du TP 1. ", "Mettez deux produits en favori, puis testez r et R.");
    },
    setstate(w, d, onInfo) {
      let liked = false, useSet = true, rebuilt = 0;
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<label class="xsw"><input type="checkbox" ${useSet ? "checked" : ""}> entourer la modification par <code>setState()</code></label>` +
          phone(`<div style="text-align:center;padding:30px 0"><button class="xph-heart big ${liked ? "on" : ""}">${liked ? "♥" : "♡"}</button><div class="mut" style="margin-top:8px">build() appelée ${rebuilt} fois</div></div>`, "LikeButton");
        ctr.querySelector("input").onchange = (e) => { useSet = e.target.checked; onInfo(useSet ? "Avec setState(). " : "Sans setState(). ", useSet ? "Flutter est prévenu et rappelle build()." : "La variable change, mais Flutter n'est pas prévenu : l'écran ne bouge pas."); };
        ctr.querySelector(".xph-heart").onclick = () => {
          if (useSet) { liked = !liked; rebuilt++; draw(); onInfo("setState(() { isLiked = !isLiked; }). ", "Appui → setState() modifie isLiked → Flutter rappelle build() → l'écran affiche le nouvel état."); }
          else { liked = !liked; onInfo("isLiked = !isLiked; (sans setState). ", `La variable vaut maintenant <b>${liked}</b>, mais l'écran n'est <b>pas</b> mis à jour.`); }
        };
      };
      draw(); onInfo("Le cycle de setState(). ", "Cochez ou décochez setState(), puis appuyez sur le cœur.");
    },
    axis(w, d, onInfo) {
      let dir = "Row", main = "start", cross = "center";
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const vals = ["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"], css = { start: "flex-start", center: "center", end: "flex-end", spaceBetween: "space-between", spaceAround: "space-around", spaceEvenly: "space-evenly" };
      const draw = () => {
        ctr.innerHTML = `<div class="xctl"><select data-x="dir">${["Row", "Column"].map((v) => `<option ${v === dir ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select data-x="main">${vals.map((v) => `<option ${v === main ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select data-x="cross">${["start", "center", "end"].map((v) => `<option ${v === cross ? "selected" : ""}>${v}</option>`).join("")}</select></div>
          <div class="xax" style="flex-direction:${dir === "Row" ? "row" : "column"};justify-content:${css[main]};align-items:${css[cross]}"><span>1</span><span>2</span><span>3</span></div>
          <pre class="xc-mini">${hl(`${dir}(\n  mainAxisAlignment: MainAxisAlignment.${main},\n  crossAxisAlignment: CrossAxisAlignment.${cross},\n  children: [w1, w2, w3],\n)`)}</pre>`;
        ctr.querySelectorAll("select").forEach((s) => s.onchange = () => { if (s.dataset.x === "dir") dir = s.value; if (s.dataset.x === "main") main = s.value; if (s.dataset.x === "cross") cross = s.value; draw(); onInfo(`${dir} · ${main}. `, dir === "Row" ? "Row : axe principal horizontal, axe secondaire vertical." : "Column : axe principal vertical, axe secondaire horizontal."); });
      };
      draw(); onInfo("Axes de Row et Column. ", "Changez les valeurs : mainAxisAlignment agit sur l'axe principal, crossAxisAlignment sur l'axe secondaire.");
    },
    textstyle(w, d, onInfo) {
      const st = { size: 28, weight: "bold", color: "blue", spacing: 1.5, italic: false, deco: "none" };
      const colors = { blue: "#1e63d6", red: "#d1495b", teal: "#0f8b8d", grey: "#6b7280" };
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<div class="xctl"><label>fontSize <input type="range" min="12" max="40" value="${st.size}" data-x="size"></label>
          <select data-x="weight">${["normal", "w300", "bold"].map((v) => `<option ${v === st.weight ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select data-x="color">${Object.keys(colors).map((v) => `<option ${v === st.color ? "selected" : ""}>${v}</option>`).join("")}</select>
          <label><input type="checkbox" data-x="italic" ${st.italic ? "checked" : ""}> italic</label>
          <select data-x="deco">${["none", "underline", "lineThrough"].map((v) => `<option ${v === st.deco ? "selected" : ""}>${v}</option>`).join("")}</select></div>
          <div class="xprev" style="font-size:${st.size}px;font-weight:${st.weight === "bold" ? 700 : st.weight === "w300" ? 300 : 400};color:${colors[st.color]};letter-spacing:${st.spacing}px;font-style:${st.italic ? "italic" : "normal"};text-decoration:${st.deco === "lineThrough" ? "line-through" : st.deco}">Hello Flutter !</div>
          <pre class="xc-mini">${hl(`Text(\n  'Hello Flutter !',\n  style: TextStyle(\n    fontSize: ${st.size},\n    fontWeight: FontWeight.${st.weight},\n    color: Colors.${st.color},${st.italic ? "\n    fontStyle: FontStyle.italic," : ""}${st.deco !== "none" ? `\n    decoration: TextDecoration.${st.deco},` : ""}\n    letterSpacing: ${st.spacing},\n  ),\n)`)}</pre>`;
        ctr.querySelectorAll("[data-x]").forEach((el) => el.oninput = el.onchange = () => { const k = el.dataset.x; st[k] = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value; draw(); });
      };
      draw(); onInfo("Atelier TextStyle. ", "Modifiez les propriétés : le code Dart se met à jour en dessous.");
    },
    expanded(w, d, onInfo) {
      let mode = "none";
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        const txt = "Un nom très long qui ne tient pas sur une seule ligne";
        const middle = mode === "none" ? `<span class="xex-t nowrap">${txt}</span>` : mode === "expanded" ? `<span class="xex-t" style="flex:1">${txt}</span>` : `<span class="xex-t" style="flex:2;background:#e4f6ec">flex: 2</span><span class="xex-t" style="flex:1;background:#fdf3dc">flex: 1</span>`;
        ctr.innerHTML = `<div class="xctl">${[["none", "sans Expanded"], ["expanded", "Expanded"], ["flex", "flex 2 / 1"]].map(([v, l]) => `<button class="chip ${mode === v ? "sel" : ""}" data-v="${v}">${l}</button>`).join("")}</div>
          <div class="xex ${mode === "none" ? "over" : ""}"><span class="xex-i">👤</span>${middle}<span class="xex-i">♡</span></div>
          ${mode === "none" ? `<div class="xex-msg">A RenderFlex overflowed by 147 pixels on the right.</div>` : ""}`;
        ctr.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => { mode = b.dataset.v; draw(); onInfo(mode === "none" ? "Débordement. " : mode === "expanded" ? "Expanded. " : "flex. ", mode === "none" ? "La somme des enfants dépasse la largeur : bande jaune et noire (erreur de mise en page, pas un plantage)." : mode === "expanded" ? "Le texte prend toute la place restante et passe à la ligne." : "Avec flex: 2 et flex: 1, le premier prend deux fois plus de place que le second."); });
      };
      draw(); onInfo("Partager l'espace. ", "Comparez une Row sans et avec Expanded.");
    },
    lazy(w, d, onInfo) {
      let n = 1000;
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        const visible = Math.min(n, 9);
        ctr.innerHTML = `<div class="xctl"><label>Nombre d'éléments : <b>${n}</b> <input type="range" min="10" max="10000" step="10" value="${n}"></label></div>
          <div class="xlz"><div><div class="xlz-h">Column (dans un SingleChildScrollView)</div><div class="xlz-big bad">${n}</div><div class="mut">widgets construits dès le départ</div></div>
          <div><div class="xlz-h">ListView.builder</div><div class="xlz-big good">${visible + (n > visible ? 2 : 0)}</div><div class="mut">visibles (+ une petite marge), puis à la demande</div></div></div>`;
        ctr.querySelector("input").oninput = (e) => { n = +e.target.value; draw(); };
      };
      draw(); onInfo("Eager vs lazy. ", "ListView.builder / GridView.builder n'appellent itemBuilder que pour les éléments visibles : 10 000 éléments restent aussi rapides que 10.");
    },
    grid(w, d, onInfo) {
      const g = { count: 2, spacing: 12, ratio: 0.75 };
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<div class="xctl"><label>crossAxisCount <input type="range" min="1" max="4" value="${g.count}" data-x="count"> ${g.count}</label>
          <label>spacing <input type="range" min="0" max="24" value="${g.spacing}" data-x="spacing"> ${g.spacing}</label>
          <label>childAspectRatio <input type="range" min="0.5" max="1.5" step="0.05" value="${g.ratio}" data-x="ratio"> ${g.ratio}</label></div>
          <div class="xgr" style="grid-template-columns:repeat(${g.count},1fr);gap:${g.spacing / 2}px">${Array.from({ length: 6 }, (_, k) => `<div style="aspect-ratio:${g.ratio}">${["Tunis", "Sfax", "Sousse", "Bizerte", "Gabès", "Nabeul"][k]}</div>`).join("")}</div>
          <pre class="xc-mini">${hl(`gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(\n  crossAxisCount: ${g.count},\n  mainAxisSpacing: ${g.spacing},\n  crossAxisSpacing: ${g.spacing},\n  childAspectRatio: ${g.ratio},\n),`)}</pre>`;
        ctr.querySelectorAll("[data-x]").forEach((el) => el.oninput = () => { g[el.dataset.x] = +el.value; draw(); onInfo("gridDelegate. ", g.ratio < 1 ? "Ratio < 1 : cases plus hautes que larges (utile si le contenu déborde)." : g.ratio === 1 ? "Ratio 1 : cases carrées." : "Ratio > 1 : cases plus larges que hautes."); });
      };
      draw(); onInfo("Configurer la grille. ", "childAspectRatio = largeur / hauteur d'une case.");
    },
    navstack(w, d, onInfo) {
      let stack = ["Accueil"], result = null;
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<div class="xns">${stack.map((s, k) => `<div class="xns-s ${k === stack.length - 1 ? "top" : ""}" style="z-index:${k}">${s}${k === stack.length - 1 ? " <i>(visible)</i>" : ""}</div>`).reverse().join("")}</div>
          <div class="xf-bar"><button class="xf-btn" data-a="push">Navigator.push(Détail)</button><button class="xf-btn" data-a="choice">await push(ChoixCouleur)</button><button class="xf-btn ghost" data-a="pop">Navigator.pop</button>${stack[stack.length - 1] === "ChoixCouleur" ? `<button class="xf-btn" data-a="red">pop(context, 'Rouge')</button>` : ""}</div>
          <div class="mut">${result !== null ? `Valeur reçue par l'écran appelant : <b>${result}</b>` : ""}</div>`;
        ctr.querySelectorAll("[data-a]").forEach((b) => b.onclick = () => {
          const a = b.dataset.a;
          if (a === "push") { stack.push("Détail"); onInfo("push. ", "Un nouvel écran est posé sur la pile ; la flèche de retour apparaît dans son AppBar."); }
          if (a === "choice") { stack.push("ChoixCouleur"); result = null; onInfo("await Navigator.push. ", "Renvoie un Future : la fonction (async) est en pause jusqu'à la fermeture de l'écran."); }
          if (a === "pop") { if (stack.length > 1) { const top = stack.pop(); if (top === "ChoixCouleur") { result = "null"; onInfo("pop sans valeur. ", "L'utilisateur revient en arrière sans choisir : l'appelant reçoit null (d'où String?)."); } else onInfo("pop. ", "L'écran du dessus est retiré : le précédent réapparaît."); } else onInfo("Pile. ", "Accueil est la base : rien à retirer."); }
          if (a === "red") { stack.pop(); result = "'Rouge'"; onInfo("pop(context, 'Rouge'). ", "L'écran se ferme en renvoyant une valeur, récupérée par await."); }
          draw();
        });
      };
      draw(); onInfo("La pile d'écrans. ", "push pose un écran, pop retire celui du dessus.");
    },
    nulllab(w, d, onInfo) {
      let val = "null";
      const exprs = [["utilisateur?.toUpperCase()", (v) => v === null ? "null" : v.toUpperCase()], ["utilisateur ?? 'Invité'", (v) => v ?? "Invité"], ["utilisateur!.length", (v) => { if (v === null) throw 0; return String(v.length); }], ["utilisateur?.length ?? 0", (v) => v === null ? "0" : String(v.length)]];
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        const v = val === "null" ? null : val;
        ctr.innerHTML = `<div class="xctl">String? utilisateur = <select>${["null", "amira"].map((x) => `<option ${x === val ? "selected" : ""}>${x}</option>`).join("")}</select></div>
          <table class="xt">${exprs.map(([e, f]) => { let r; try { r = `<span class="good">${f(v)}</span>`; } catch { r = `<span class="bad">💥 plantage à l'exécution</span>`; } return `<tr><td><code>${esc(e)}</code></td><td>${r}</td></tr>`; }).join("")}</table>`;
        ctr.querySelector("select").onchange = (e) => { val = e.target.value; draw(); onInfo(val === "null" ? "utilisateur vaut null. " : "utilisateur vaut 'amira'. ", val === "null" ? "?. renvoie null sans planter, ?? fournit la valeur de secours, ! plante." : "Tout fonctionne normalement."); };
      };
      draw(); onInfo("Laboratoire de la null safety. ", "Changez la valeur de la variable et observez chaque opérateur.");
    },
    stars(w, d, onInfo) {
      let r = 3.9;
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<div class="xctl"><label>rating <input type="range" min="0" max="5" step="0.1" value="${r}"> <b>${r.toFixed(1)}</b></label></div>
          <div class="xst">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= r ? "on" : ""}">${i <= r ? "★" : "☆"}</span>`).join("")} <small>${r.toFixed(1)}</small></div>
          <pre class="xc-mini">${hl("for (int i = 1; i <= 5; i++)\n  Icon(i <= r ? Icons.star : Icons.star_border),")}</pre>`;
        ctr.querySelector("input").oninput = (e) => { r = +e.target.value; draw(); onInfo(`${Math.floor(r)} étoile(s) pleine(s). `, "Une étoile i est pleine seulement si i <= rating : pas d'arrondi, cela revient à la partie entière."); };
      };
      draw(); onInfo("RatingStars (TP 3). ", "Pour 3.9 : 1, 2 et 3 ≤ 3.9 mais 4 > 3.9 → 3 étoiles pleines.");
    },
    button(w, d, onInfo) {
      let stock = 12, snack = false;
      const ctr = document.createElement("div"); w.appendChild(ctr);
      const draw = () => {
        ctr.innerHTML = `<div class="xctl"><label>stock <input type="range" min="0" max="20" value="${stock}"> <b>${stock}</b></label></div>` +
          phone(`<div style="padding:14px"><b>Lampe de chevet</b><div class="mut">${stock > 0 ? `En stock (${stock})` : "Rupture de stock"}</div></div>${snack ? `<div class="xph-snack">Lampe de chevet ajouté au panier</div>` : ""}<button class="xph-fill" ${stock > 0 ? "" : "disabled"}>🛒 Ajouter au panier</button>`, "Détail");
        ctr.querySelector("input").oninput = (e) => { stock = +e.target.value; snack = false; draw(); onInfo(stock > 0 ? "onPressed: () {…} " : "onPressed: null ", stock > 0 ? "Le bouton est actif." : "Avec null, le bouton est désactivé et grisé."); };
        ctr.querySelector(".xph-fill").onclick = () => { snack = true; draw(); onInfo("SnackBar. ", "ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('…'))) : message temporaire en bas de l'écran."); setTimeout(() => { snack = false; draw(); }, 2500); };
      };
      draw(); onInfo("Bouton désactivable (TP 3). ", "onPressed: product.inStock ? () { … } : null");
    },
    listtile(w, d, onInfo) {
      const ctr = document.createElement("div"); w.appendChild(ctr);
      ctr.innerHTML = phone(`<div class="xlt"><span data-z="leading" class="xlt-l">A</span><span class="xlt-mid"><b data-z="title">Amira Ben Salah</b><span data-z="subtitle" class="mut">Tunis</span></span><span data-z="trailing" class="xlt-r">›</span></div>`, "Contacts");
      const info = { leading: "leading : icône ou image à gauche (ici un CircleAvatar).", title: "title : le titre de la ligne.", subtitle: "subtitle : le sous-titre, sous le titre.", trailing: "trailing : l'élément à droite (ici Icons.chevron_right)." };
      ctr.querySelectorAll("[data-z]").forEach((el) => el.onclick = () => onInfo(el.dataset.z + ". ", info[el.dataset.z]));
      onInfo("Les zones d'un ListTile. ", "Cliquez sur chaque zone. onTap réagit à l'appui sur toute la ligne.");
    },
    layers(w, d, onInfo) {
      const L = [["Applications", "Les programmes d'application (WhatsApp, votre app Flutter…)."], ["Bibliothèques du SE (OS libraries)", "Les services du système utilisés par les applications."], ["Base du SE et noyau (Kernel)", "Gère processus, mémoire, entrées/sorties et fichiers."], ["Matériel bas niveau et pilotes du constructeur", "Le matériel et ses pilotes."]];
      const ctr = document.createElement("div"); w.appendChild(ctr);
      ctr.innerHTML = `<div class="xly">${L.map((l, k) => `<button data-k="${k}">${l[0]}</button>`).join("")}</div><div class="xf-bar"><button class="xf-btn">▶ Une application accède à la caméra</button></div>`;
      ctr.querySelectorAll(".xly button").forEach((b) => b.onclick = () => onInfo(L[b.dataset.k][0] + ". ", L[b.dataset.k][1]));
      ctr.querySelector(".xf-bar button").onclick = () => { const bs = ctr.querySelectorAll(".xly button"); bs.forEach((b) => b.classList.remove("on")); bs.forEach((b, k) => setTimeout(() => { bs.forEach((x) => x.classList.remove("on")); b.classList.add("on"); }, k * 600)); onInfo("Abstraction. ", "L'application ne dialogue jamais directement avec le matériel : bibliothèques → noyau → pilotes."); };
      onInfo("Architecture en couches. ", "Cliquez sur une couche, ou lancez l'animation.");
    },
  };
  function demo(t, d, { onInfo }) {
    const { wrap, api } = mk(t, "xv-demo");
    head(wrap, d.title, d.sub);
    (DEMOS[d.kind] || (() => {}))(wrap, d, onInfo);
    return api;
  }

  window.__EXTRA_VIS = { code, codeFill, predict, sort, match, compare, tree, demo };
})();
