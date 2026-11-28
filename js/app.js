(function () {
  "use strict";
  var A = window.SalaAudio;
  var GRADE = window.GRADE, CONT = window.CONTEUDO, CLI = window.CLIENTES;
  var app = document.getElementById("app");
  var SESSAO = 105;
  var estado = null;
  var token = 0;
  var selModulo = "folha";

  var MOM = {
    grade: { ico: "📋", nome: "TREINAMENTO", sub: "Tópico da grade · conduza do jeito certo para este cliente" },
    relampago: { ico: "⚡", nome: "CAMINHO RELÂMPAGO", sub: "Perguntas rápidas · onde fica no Domínio?" },
    duvida: { ico: "❓", nome: "DÚVIDA DO CLIENTE", sub: "O cliente interrompeu · responda antes que ele perca a paciência" },
    crise: { ico: "🚨", nome: "CRISE AO VIVO", sub: "Algo deu errado na tela do cliente" },
    evitada: { ico: "🛡️", nome: "CRISE EVITADA", sub: "O pré-requisito que você conferiu salvou a sessão" }
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function clamp(v) { return Math.max(0, Math.min(100, Math.round(v))); }
  function fmtPts(n) { return n.toLocaleString("pt-BR"); }
  function fmtHora(m) { m = Math.max(0, Math.round(m)); return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function embaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sortear(a) { return a[Math.floor(Math.random() * a.length)]; }
  function lerNome() { try { return localStorage.getItem("sala-nome") || ""; } catch (e) { return ""; } }
  function gravarNome(n) { try { localStorage.setItem("sala-nome", n); } catch (e) {} }
  function lerRecorde(id) { try { return parseInt(localStorage.getItem("sala-recorde-" + id) || "0", 10); } catch (e) { return 0; } }
  function gravarRecorde(id, v) { try { if (v > lerRecorde(id)) localStorage.setItem("sala-recorde-" + id, String(v)); } catch (e) {} }
  function depois(fn, ms) { var t = token; return setTimeout(function () { if (t === token) fn(); }, ms); }
  function iniciais(n) { var p = n.trim().split(/\s+/); return ((p[0] || "?")[0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase(); }
  function treino(id) { return GRADE.filter(function (g) { return g.id === id; })[0]; }
  function modInfo(id) { return window.MODULOS_GRADE.filter(function (m) { return m.id === id; })[0]; }
  function rotuloTopico(t) { return t.rev ? "Revisão · " + t.rev + " · " + t.t : "Tópico " + t.n + " · " + t.t; }
  function caminhoBonito(c) { return String(c).split(" > ").join(" › "); }

  function rotuloHumor(h, g) {
    var f = g !== "m";
    return {
      feliz: "😄 " + (f ? "SATISFEITA" : "SATISFEITO"),
      neutra: "😐 " + (f ? "ATENTA" : "ATENTO"),
      confusa: "😟 " + (f ? "INSEGURA" : "INSEGURO"),
      irritada: "😤 IMPACIENTE",
      surpresa: "😱 " + (f ? "ASSUSTADA" : "ASSUSTADO")
    }[h] || "";
  }

  /* ---------- Som ---------- */
  var btnSom = $("#btn-som"), btnMus = $("#btn-musica");
  function atualizarBotoesSom() {
    btnSom.textContent = A.estaMudo() ? "🔇" : "🔊";
    btnSom.classList.toggle("desligado", A.estaMudo());
    btnMus.classList.toggle("desligado", !A.musicaLigada());
  }
  btnSom.addEventListener("click", function () { A.destravar(); A.alternarMudo(); atualizarBotoesSom(); });
  btnMus.addEventListener("click", function () { A.destravar(); A.alternarMusica(); atualizarBotoesSom(); });
  document.addEventListener("pointerdown", function () { A.destravar(); }, { once: true });
  atualizarBotoesSom();

  /* ---------- Confete ---------- */
  function confete() {
    var cv = $("#confete"), cx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    var cores = ["#ffe14d", "#ff7a00", "#ff2bd6", "#00e5ff", "#22d37a"];
    var ps = [];
    for (var i = 0; i < 180; i++) ps.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, c: cores[i % cores.length], w: 6 + Math.random() * 6 });
    var t0 = performance.now();
    (function quadro(t) {
      cx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -3, p.w, 6); cx.restore(); });
      if (t - t0 < 4200) requestAnimationFrame(quadro); else cx.clearRect(0, 0, cv.width, cv.height);
    })(t0);
  }

  function limparCorpo() {
    document.body.classList.remove("na-reuniao", "em-crise", "m-grade", "m-relampago", "m-duvida", "m-crise", "m-evitada");
  }

  /* ---------- Início ---------- */
  function logoHtml() {
    return '<div class="logo"><svg class="logo-raio" viewBox="0 0 64 64"><polygon points="36,2 10,36 28,36 22,62 54,24 34,24" fill="#ff8a00" stroke="#ffe14d" stroke-width="2"/></svg>' +
      '<h1 class="logo-titulo"><span class="p">SALA DE</span><span>TREINAMENTO</span></h1><p class="logo-sub">SUPER TÉCNICO</p></div>';
  }
  function legendaMomentos() {
    return '<div class="legenda-momentos">' + ["grade", "relampago", "duvida", "crise"].map(function (k) {
      return '<div class="mom-card mom-' + k + '"><span>' + MOM[k].ico + '</span><b>' + MOM[k].nome + '</b><em>' + esc(MOM[k].sub) + '</em></div>';
    }).join("") + '</div>';
  }

  function telaInicio() {
    token++;
    limparCorpo();
    A.ambiente(false); A.crise(false); A.tema("menu");
    app.innerHTML = '<section class="tela inicio">' + logoHtml() +
      '<div class="painel painel-nome"><label class="rotulo" for="nome">SEU NOME</label><input id="nome" class="campo" maxlength="24" autocomplete="off" placeholder="Digite seu nome" value="' + esc(lerNome()) + '"><p class="msg-erro" id="erro-nome"></p></div>' +
      '<h2 class="subtitulo">1 · Escolha o módulo e o treinamento</h2>' +
      '<div class="abas-mod">' + window.MODULOS_GRADE.map(function (m) {
        return '<button class="aba-mod' + (m.id === selModulo ? " on" : "") + '" data-mod="' + m.id + '" style="--cor:' + m.cor + '"><span>' + m.icone + '</span>' + esc(m.nome.toUpperCase()) + '<small>' + GRADE.filter(function (g) { return g.modulo === m.id; }).length + ' treinamentos</small></button>';
      }).join("") + '</div>' +
      '<div class="grade-treinos" id="grade-treinos"></div>' +
      '<h2 class="subtitulo">Os 4 momentos da reunião</h2>' + legendaMomentos() +
      '<p class="rodape-info">Personagens e empresas fictícios · Tópicos da Grade Oficial · Dúvidas e crises baseadas na base do Super Técnico (8.369 treinamentos).' + (window.SALA_VERSAO ? ' · Conteúdo ' + esc(window.SALA_VERSAO) : '') + '</p>' +
      '</section>';
    app.querySelectorAll(".aba-mod").forEach(function (b) {
      b.addEventListener("click", function () {
        A.destravar(); A.clique();
        selModulo = b.dataset.mod;
        app.querySelectorAll(".aba-mod").forEach(function (x) { x.classList.toggle("on", x === b); });
        listarTreinos();
      });
    });
    listarTreinos();
  }

  function listarTreinos() {
    var m = modInfo(selModulo);
    var box = $("#grade-treinos");
    box.style.setProperty("--cor", m.cor);
    box.innerHTML = GRADE.filter(function (g) { return g.modulo === selModulo; }).map(function (g) {
      var rec = window.CLIENTES_ORDEM.reduce(function (mx, c) { return Math.max(mx, lerRecorde(g.id + "-" + c)); }, 0);
      var temD = CONT[g.id] ? CONT[g.id].duvidas.length : 0;
      return '<button class="card-treino" data-id="' + g.id + '"><span class="ct-nivel">' + esc(g.nivel) + '</span><strong>' + esc(g.nome) + '</strong>' +
        '<span class="ct-info">📋 ' + g.topicos.length + ' tópicos · ❓ ' + temD + ' dúvidas · ⏱ 1h45</span>' +
        '<span class="ct-rec">' + (rec ? "🏆 " + fmtPts(rec) : "▶ JOGAR") + '</span></button>';
    }).join("");
    box.querySelectorAll(".card-treino").forEach(function (b) {
      b.addEventListener("mouseenter", function () { A.destravar(); });
      b.addEventListener("click", function () {
        var inp = $("#nome"), n = inp.value.trim();
        if (n.length < 2) { $("#erro-nome").textContent = "Digite seu nome para entrar na sala."; inp.focus(); A.armadilha(); return; }
        gravarNome(n);
        A.destravar(); A.clique();
        telaClientes(b.dataset.id);
      });
    });
  }

  function telaClientes(treinoId) {
    token++;
    limparCorpo();
    A.tema("menu");
    var tr = treino(treinoId), m = modInfo(tr.modulo);
    app.innerHTML = '<section class="tela inicio clientes">' +
      '<div class="cl-topo" style="--cor:' + m.cor + '"><button class="btn-voltar" id="btn-voltar">◀ VOLTAR</button><div><small>' + m.icone + ' ' + esc(m.nome.toUpperCase()) + '</small><b>' + esc(tr.nome) + '</b><em>' + tr.topicos.length + ' tópicos da grade · sessão de 1h45</em></div></div>' +
      '<h2 class="subtitulo">2 · Escolha o cliente</h2>' +
      '<div class="grade-clientes quatro">' + window.CLIENTES_ORDEM.map(function (id) {
        var c = CLI[id], rec = lerRecorde(treinoId + "-" + id);
        return '<button class="card-cliente" data-id="' + id + '" style="--cor:' + c.cor + '">' +
          '<div class="cc-foto">' + Avatares.svg(c.avatar, "feliz") + '<span class="cc-perfil">' + c.rotulo + '</span></div>' +
          '<div class="cc-info"><strong>' + esc(c.nome) + '</strong><em>' + esc(c.descricao) + '</em>' +
          '<span class="cc-origem">Vem do <b>' + esc(c.origem) + '</b> · ⏱ ' + c.tempoDecisao + 's · ⚡ ' + c.tempoRelampago + 's</span>' +
          '<span class="cc-dica">💡 ' + esc(c.dica) + '</span>' +
          '<span class="cc-recorde">' + (rec ? "🏆 RECORDE " + fmtPts(rec) : "🎵 TEMA PRÓPRIO") + '</span></div></button>';
      }).join("") + '</div></section>';
    $("#btn-voltar").addEventListener("click", function () { A.clique(); selModulo = tr.modulo; telaInicio(); });
    app.querySelectorAll(".card-cliente").forEach(function (b) {
      b.addEventListener("mouseenter", function () { A.destravar(); });
      b.addEventListener("click", function () { A.destravar(); A.iniciar(); iniciarJogo(treinoId, b.dataset.id); });
    });
  }

  /* ---------- Montagem da sessão ---------- */
  function proximoTreino(tr) {
    var lista = GRADE.filter(function (g) { return g.modulo === tr.modulo; });
    var k = lista.indexOf(tr);
    var prox = lista[k + 1];
    if (!prox || /acomp/.test(prox.id) && !/acomp/.test(tr.id) && lista[k + 2] && false) return "próximo acompanhamento";
    return prox ? "treinamento " + prox.nome : "próximo acompanhamento";
  }

  function preencher(v, extra) {
    if (typeof v === "string") {
      var cli = estado.cli;
      var mapa = { nome: cli.nome, origem: cli.origem, treino: estado.tr.nome, proximo: estado.proximo };
      if (extra) for (var k in extra) mapa[k] = extra[k];
      return v.replace(/\{(\w+)\}/g, function (m, k) { return mapa[k] !== undefined ? mapa[k] : m; });
    }
    if (Array.isArray(v)) return v.map(function (x) { return preencher(x, extra); });
    if (v && typeof v === "object") { var o = {}; for (var k2 in v) o[k2] = preencher(v[k2], extra); return o; }
    return v;
  }

  function modTopico(t) { return (t && t.mod) || estado.tr.modulo; }

  function montarRoteiro() {
    var tr = estado.tr, ct = estado.ct, cli = estado.cli;
    var tops = tr.topicos;
    var criseN = ct.crise ? ct.crise.n : -1;
    var porN = {};
    ct.duvidas.forEach(function (d) {
      if (d.origem && d.origem !== cli.origem) return;
      if (d.n === criseN) return;
      (porN[d.n] = porN[d.n] || []).push(d);
    });
    var pequeno = tops.length <= 4;
    var maxD = pequeno ? 4 : Math.min(6, Math.max(3, Math.round(tops.length * 0.38)));
    var ns = Object.keys(porN).map(Number);
    var especificos = ns.filter(function (n) { return porN[n].some(function (d) { return d.origem; }); });
    var outros = embaralhar(ns.filter(function (n) { return especificos.indexOf(n) < 0; }));
    var escolhidos = especificos.concat(outros).slice(0, maxD);
    var porTopico = {};
    escolhidos.forEach(function (n) {
      var lista = porN[n];
      var esp = lista.filter(function (d) { return d.origem; });
      var base = esp.length ? esp : embaralhar(lista);
      porTopico[n] = pequeno ? base.slice(0, Math.max(1, Math.ceil(maxD / Math.max(1, escolhidos.length)))) : [base[0]];
    });
    if (pequeno) {
      var total = 0; Object.keys(porTopico).forEach(function (n) { total += porTopico[n].length; });
      Object.keys(porN).forEach(function (n) {
        if (total >= maxD) return;
        var resto = porN[n].filter(function (d) { return (porTopico[n] || []).indexOf(d) < 0; });
        resto.forEach(function (d) { if (total < maxD) { (porTopico[n] = porTopico[n] || []).push(d); total++; } });
      });
    }
    var seq = [{ tipo: "grade", sub: "abertura", cena: cli.abertura }];
    var buffer = [], nGrade = 0, rodadas = 0;
    function descarregar() {
      if (!buffer.length) return;
      if (buffer.length === 1) { seq.push({ tipo: "grade", topico: buffer[0] }); nGrade++; }
      else { seq.push({ tipo: "relampago", topicos: buffer.slice() }); rodadas++; }
      buffer = [];
    }
    tops.forEach(function (t) {
      if (t.n === criseN) { descarregar(); seq.push({ tipo: "crise", topico: t, cena: ct.crise }); return; }
      if (porTopico[t.n]) {
        descarregar();
        porTopico[t.n].forEach(function (d, i) { seq.push({ tipo: "duvida", topico: t, cena: d, extra: i > 0 }); });
        return;
      }
      var paraGrade = t.rel === false || !t.cam || nGrade === 0 || (rodadas >= 2 && nGrade <= rodadas / 2 && Math.random() < 0.5);
      if (paraGrade) { descarregar(); seq.push({ tipo: "grade", topico: t }); nGrade++; return; }
      buffer.push(t);
      if (buffer.length === 3) { seq.push({ tipo: "relampago", topicos: buffer }); buffer = []; rodadas++; }
    });
    descarregar();
    if (!rodadas) {
      var elig = [];
      seq.forEach(function (m, i) { if (m.tipo === "grade" && m.topico && m.topico.cam && m.topico.rel !== false) elig.push(i); });
      if (elig.length >= 2) {
        var j = 0;
        for (var q = 1; q < elig.length - 1; q++) if (elig[q + 1] - elig[q] < elig[j + 1] - elig[j]) j = q;
        var grupo = [elig[j], elig[j + 1]];
        if (elig.length >= 5 && elig[j + 2] !== undefined && elig[j + 2] - elig[j + 1] <= 2) grupo.push(elig[j + 2]);
        var rel = { tipo: "relampago", topicos: grupo.map(function (i) { return seq[i].topico; }) };
        for (var r = grupo.length - 1; r > 0; r--) seq.splice(grupo[r], 1);
        seq[grupo[0]] = rel;
        rodadas++;
      }
    }
    if (!rodadas) {
      var lista = GRADE.filter(function (g) { return g.modulo === tr.modulo; });
      var anteriores = lista.slice(0, lista.indexOf(tr)).filter(function (g) { return g.id.indexOf("acomp") < 0; });
      var revs = [];
      anteriores.forEach(function (g) { g.topicos.forEach(function (t) { if (t.cam && t.rel !== false) revs.push({ n: t.n, t: t.t, cam: t.cam, dica: t.dica, mod: t.mod || g.modulo, rev: g.nome, min: 1 }); }); });
      if (revs.length >= 3) seq.push({ tipo: "relampago", revisao: true, topicos: embaralhar(revs).slice(0, 3) });
    }
    var pos = Math.max(2, Math.round(seq.length * 0.5));
    seq.splice(pos, 0, { tipo: "duvida", sub: "comportamento", cena: cli.comportamento });
    seq.push({ tipo: "grade", sub: "fechamento", cena: cli.fechamento });
    return seq;
  }

  function iniciarJogo(treinoId, cliId) {
    token++;
    var tr = treino(treinoId);
    var somaP = tr.topicos.reduce(function (s, t) { return s + (t.p || 1); }, 0);
    tr.topicos.forEach(function (t) { t.min = 80 * (t.p || 1) / somaP; });
    estado = {
      tr: tr, ct: CONT[treinoId], cli: CLI[cliId], mod: modInfo(tr.modulo),
      nome: lerNome() || "Técnico", conf: 50, ent: 30, usado: 0, pontos: 0, combo: 0,
      status: {}, respostas: [], ck: null, criseEvitada: false, i: -1, roteiro: [],
      telaAtual: null, fase: "", typeId: null, typeFim: null, timer: null, ultimoTipo: null,
      pausado: false, encerramento: null, tempoEsgotado: false, avisoTempo: false
    };
    estado.proximo = proximoTreino(tr);
    tr.topicos.forEach(function (t) { estado.status[t.n] = "pendente"; });
    estado.roteiro = montarRoteiro();
    telaChecklist();
  }

  /* ---------- Checklist pré-reunião ---------- */
  function telaChecklist() {
    var tr = estado.tr, cli = estado.cli, ck = estado.ct.checklist;
    A.tema(cli.tema);
    var itens = embaralhar(ck.itens);
    var marcados = [];
    var fala = "Faltam 10 minutos para o " + tr.nome + " com " + (cli.genero === "f" ? "a " : "o ") + cli.nome + ", que vem do " + cli.origem + ". Dá tempo de conferir só 3 itens.";
    app.innerHTML = '<section class="tela checklist"><div class="painel">' +
      '<div class="ck-topo"><div class="ck-quem" style="--cor:' + cli.cor + '"><div class="mini-av">' + Avatares.svg(cli.avatar, "neutra") + '</div><div><b>' + esc(cli.nome) + ' · ' + esc(cli.rotulo) + '</b><span>' + esc(tr.nome) + ' · vem do ' + esc(cli.origem) + '</span></div></div>' +
      '<span class="ck-relogio" id="ck-relogio">10:00</span></div>' +
      '<h2 class="titulo-tela">⏰ PRÉ-REUNIÃO</h2>' +
      '<p class="ck-fala">' + esc(fala) + '</p>' +
      '<p class="ck-instrucao">Escolha <b>3</b> itens · <span id="ck-cont">0/3</span></p>' +
      '<div class="ck-lista">' + itens.map(function (it) { return '<button class="ck-item" data-id="' + it.id + '"><span class="ck-box"></span><span class="ck-txt">' + esc(it.texto) + '</span></button>'; }).join("") + '</div>' +
      '<p class="ck-resumo" id="ck-resumo" hidden></p>' +
      '<button class="btn btn-grande" id="ck-ok" disabled>CONFERIR ✔</button>' +
      '</div></section>';
    var total = 45000, ini = performance.now(), ultimoSeg = -1, encerrado = false;
    var rel = $("#ck-relogio");
    estado.timer = setInterval(function () {
      var rest = Math.max(0, total - (performance.now() - ini));
      var simul = Math.ceil(rest / total * 600);
      rel.textContent = String(Math.floor(simul / 60)).padStart(2, "0") + ":" + String(simul % 60).padStart(2, "0");
      var seg = Math.ceil(rest / 1000);
      if (seg <= 10) { rel.classList.add("urgente"); if (seg !== ultimoSeg) { ultimoSeg = seg; A.tique(); } }
      if (rest <= 0) confirmar();
    }, 100);
    app.querySelectorAll(".ck-item").forEach(function (b) {
      b.addEventListener("click", function () {
        if (encerrado) return;
        var id = b.dataset.id, k = marcados.indexOf(id);
        if (k >= 0) { marcados.splice(k, 1); b.classList.remove("on"); A.desmarcar(); }
        else if (marcados.length < 3) { marcados.push(id); b.classList.add("on"); A.marcar(); }
        else { A.desmarcar(); b.animate([{ transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 220 }); }
        $("#ck-cont").textContent = marcados.length + "/3";
        $("#ck-ok").disabled = marcados.length !== 3;
      });
    });
    $("#ck-ok").addEventListener("click", function () { if (!encerrado) confirmar(); else telaChamada(); });

    function confirmar() {
      if (encerrado) return;
      encerrado = true;
      clearInterval(estado.timer);
      rel.classList.remove("urgente");
      var acertos = 0, erros = 0;
      app.querySelectorAll(".ck-item").forEach(function (b) {
        var it = ck.itens.filter(function (x) { return x.id === b.dataset.id; })[0];
        var m = marcados.indexOf(it.id) >= 0;
        b.disabled = true;
        var cls = "", tag = "";
        if (m && it.certo) { cls = "r-certo"; tag = "✔ PRIORIDADE CERTA"; acertos++; }
        else if (m && !it.certo) { cls = "r-errado"; tag = "✖ NÃO ERA PRIORIDADE"; erros++; }
        else if (!m && it.certo) { cls = "r-faltou"; tag = "⚠ FICOU DE FORA"; }
        if (cls) b.classList.add(cls);
        else b.style.opacity = ".45";
        b.querySelector(".ck-txt").insertAdjacentHTML("beforeend", (tag ? '<br><span class="ck-tag">' + tag + '</span>' : "") + '<small>' + esc(it.explica) + '</small>');
      });
      var pts = acertos * 300 - erros * 100;
      estado.pontos = Math.max(0, estado.pontos + pts);
      estado.ck = { acertos: acertos, marcados: marcados.slice() };
      estado.criseEvitada = marcados.indexOf(ck.crise) >= 0;
      if (acertos === 3) A.bom(0); else if (acertos >= 2) A.ok(); else A.armadilha();
      var r = $("#ck-resumo");
      r.hidden = false;
      r.innerHTML = 'Você priorizou <b>' + acertos + '/3</b> pré-requisitos · <b>' + (pts >= 0 ? "+" : "") + fmtPts(pts) + ' PTS</b><br>' + esc(ck.evidencia);
      var bt = $("#ck-ok");
      bt.disabled = false;
      bt.textContent = "ENTRAR NA REUNIÃO ▶";
      bt.classList.add("btn-pulsa");
    }
  }

  /* ---------- Chamando ---------- */
  function telaChamada() {
    token++;
    var cli = estado.cli;
    app.innerHTML = '<section class="tela chamada" style="--cor:' + cli.cor + '">' +
      '<div class="chamada-av"><span class="onda"></span><span class="onda o2"></span><div class="circ">' + Avatares.svg(cli.avatar, "neutra") + '</div></div>' +
      '<h2 id="ch-tit">CHAMANDO ' + esc(cli.nome.toUpperCase()) + '<span class="pontinhos"></span></h2>' +
      '<p>' + esc(estado.tr.nome) + ' · ' + esc(cli.rotulo) + '</p></section>';
    A.chamando();
    depois(function () { $("#ch-tit").textContent = cli.nome.toUpperCase() + " ENTROU NA REUNIÃO"; A.entrou(); }, 2500);
    depois(telaReuniao, 3400);
  }

  /* ---------- Reunião ---------- */
  function medidor(id, rotulo, valor, largura) {
    return '<div class="medidor ' + id + '" id="' + id + '"><div class="m-lbl">' + rotulo + ' <b>' + valor + '</b></div><div class="barra"><i style="width:' + largura + '%"></i></div></div>';
  }

  function telaReuniao() {
    token++;
    var tr = estado.tr, cli = estado.cli;
    document.body.classList.add("na-reuniao");
    A.ambiente(true);
    A.humor(estado.conf / 100);
    var blocos = tr.topicos.map(function (t) { return '<i data-n="' + t.n + '" title="' + esc(t.n + ". " + t.t) + '"></i>'; }).join("");
    app.innerHTML = '<section class="tela reuniao">' +
      '<div class="topo"><span class="marca">⚡ SALA DE TREINAMENTO</span>' +
      '<span class="momento-chip" id="momento-chip">📋 TREINAMENTO</span>' +
      '<span class="reuniao-tit">' + esc(tr.nome) + '<small>' + esc(cli.nome) + ' · vem do ' + esc(cli.origem) + ' · ' + esc(cli.rotulo) + '</small></span>' +
      '<div class="controles"><span>🎤</span><span>📷</span><span>🖥️</span><span>✋</span></div>' +
      '<span class="rec">● REC</span><span class="relogio" id="relogio">⏱ 00:00 / ' + fmtHora(SESSAO) + '</span>' +
      '<button class="btn-encerrar" id="btn-encerrar" title="Encerrar o treinamento (Esc)">📞 ENCERRAR</button></div>' +
      '<div class="meio"><div class="palco" id="palco">' +
      '<div class="tile cliente" id="tile-cli"><div class="av" id="av"></div><div class="nivel-audio"><i></i><i></i><i></i><i></i><i></i></div><span class="humor-chip" id="humor"></span>' +
      '<div class="legenda" id="legenda"><small>LEGENDA AO VIVO · ' + esc(cli.nome.toUpperCase()) + '</small><span id="leg-txt"></span></div>' +
      '<div class="nome-tag">' + esc(cli.nome) + '<em>Cliente · vem do ' + esc(cli.origem) + '</em></div></div>' +
      '<div class="tile tela"><div class="tela-bar"><b></b> Tela compartilhada · <span id="tela-mod">' + esc(Dominio.modulos[tr.modulo].titulo) + '</span></div><div class="dom-host" id="dom-host"><div class="dom-escala" id="dom-escala"></div></div></div>' +
      '<div class="tile voce" id="tile-voce"><div class="ini">' + esc(iniciais(estado.nome)) + '</div><div class="vc-txt"><b>' + esc(estado.nome) + ' (você)</b><em>Técnico de implantação</em></div></div>' +
      '</div><div class="lateral">' +
      '<div class="caixa medidores"><h3>STATUS DA SESSÃO</h3>' +
      medidor("m-conf", "CONFIANÇA", estado.conf + "%", estado.conf) +
      medidor("m-ent", "ENTENDIMENTO", estado.ent + "%", estado.ent) +
      medidor("m-tempo", "TEMPO RESTANTE", SESSAO + " MIN", 100) +
      '<div class="medidor m-grade" id="m-grade"><div class="m-lbl">PAUTA DA GRADE <b>0/' + tr.topicos.length + '</b></div><div class="grade-cob' + (tr.topicos.length > 14 ? " densa" : "") + '">' + blocos + '</div><div class="pauta-atual" id="pauta-atual">Abertura da sessão</div></div>' +
      '</div>' +
      '<div class="caixa placar"><div><div class="lbl">PONTOS</div><div class="pts" id="pts">' + fmtPts(estado.pontos) + '</div></div><span class="combo-chip off" id="combo">COMBO x2</span></div>' +
      '<div class="caixa chat"><h3>CHAT DA REUNIÃO</h3><div class="chat-lista" id="chat"></div><div class="digitando" id="digitando"></div></div>' +
      '</div></div>' +
      '<div class="decisao" id="decisao"></div></section>';
    var host = $("#dom-host");
    if (window.ResizeObserver) new ResizeObserver(ajustarEscala).observe(host);
    window.addEventListener("resize", ajustarEscala);
    ajustarEscala();
    setHumor("neutra");
    mostrarTela({ menu: null });
    $("#btn-encerrar").addEventListener("click", abrirEncerrar);
    chat("ok", "SISTEMA", cli.nome + " entrou na reunião.");
    chat("sis", "PAUTA", tr.nome + ": " + tr.topicos.length + " tópicos em 1h45.");
    if (estado.ck) chat(estado.ck.acertos === 3 ? "ok" : "sis", "PRÉ-REUNIÃO", "Você conferiu " + estado.ck.acertos + " de 3 pré-requisitos.");
    depois(proximoMomento, 700);
  }

  function ajustarEscala() {
    var host = $("#dom-host"), esc2 = $("#dom-escala");
    if (!host || !esc2) return;
    var w = host.clientWidth, h = host.clientHeight;
    var s = Math.min(w / 640, h / 420);
    esc2.style.transform = "translate(" + ((w - 640 * s) / 2) + "px," + ((h - 420 * s) / 2) + "px) scale(" + s + ")";
  }

  function setHumor(h) {
    var av = $("#av");
    if (!av) return;
    var falando = av.classList.contains("falando");
    av.className = "av " + h + (falando ? " falando" : "");
    av.innerHTML = Avatares.svg(estado.cli.avatar, h, "cli");
    var chip = $("#humor");
    chip.className = "humor-chip " + h;
    chip.textContent = rotuloHumor(h, estado.cli.genero);
  }

  function chat(tipo, quem, texto) {
    var l = $("#chat");
    if (!l) return;
    l.insertAdjacentHTML("beforeend", '<div class="msg ' + tipo + '"><small>' + esc(quem) + '</small>' + esc(texto) + '</div>');
    l.scrollTop = l.scrollHeight;
  }

  function mostrarTela(spec, modulo) {
    modulo = modulo || estado.tr.modulo;
    estado.telaAtual = spec;
    var alvoEsc = $("#dom-escala");
    if (!alvoEsc) return;
    alvoEsc.innerHTML = Dominio.render(modulo, spec);
    var tm = $("#tela-mod");
    if (tm) tm.textContent = Dominio.modulos[modulo].titulo;
    var dom = alvoEsc.querySelector(".dom");
    var cursor = dom.querySelector(".dom-cursor"), clique = dom.querySelector(".dom-clique");
    var espera = (spec.janelas || []).length > 1 ? 950 : spec.cascata ? 300 + spec.cascata.length * 350 : 450;
    depois(function () {
      var alvo = dom.querySelector("[data-alvo]") || dom.querySelector(".dom-menu .ativo");
      if (!alvo) { cursor.style.left = "560px"; cursor.style.top = "290px"; return; }
      var r = alvo.getBoundingClientRect(), d = dom.getBoundingClientRect();
      var s = d.width / 640 || 1;
      var x = (r.left - d.left + Math.min(r.width * 0.72, 120 * s)) / s, y = (r.top - d.top + r.height * 0.62) / s;
      cursor.style.left = x + "px"; cursor.style.top = y + "px";
      depois(function () {
        clique.style.left = x + "px"; clique.style.top = y + "px";
        clique.classList.add("on");
        alvo.classList.add("alvo-on");
      }, 820);
    }, espera);
  }

  function typewriter(el, texto, vel, perfil, fim) {
    if (estado.typeId) clearInterval(estado.typeId);
    var i = 0;
    el.textContent = "";
    var terminar = function () {
      clearInterval(estado.typeId);
      estado.typeId = null; estado.typeFim = null;
      el.textContent = texto;
      if (fim) fim();
    };
    estado.typeFim = terminar;
    estado.typeId = setInterval(function () {
      i++;
      el.textContent = texto.slice(0, i);
      var ch = texto.charAt(i - 1);
      if (i % 2 === 0 && /[A-Za-zÀ-ú0-9]/.test(ch)) A.voz(perfil);
      if (i >= texto.length) terminar();
    }, vel);
  }

  function clienteFala(texto, fim, rapido) {
    var cli = estado.cli, tile = $("#tile-cli"), av = $("#av"), leg = $("#legenda");
    if (!tile) return;
    tile.classList.add("falando"); av.classList.add("falando"); leg.classList.add("on");
    typewriter($("#leg-txt"), texto, Math.round(cli.velocidadeFala * (rapido ? 0.65 : 1)), cli.perfil, function () {
      var t = $("#tile-cli"), a = $("#av");
      if (t) t.classList.remove("falando");
      if (a) a.classList.remove("falando");
      if (fim) fim();
    });
  }

  function tecnicoFala(texto) {
    if (!texto) return;
    chat("eu", "VOCÊ", texto);
    var v = $("#tile-voce");
    v.classList.add("falando");
    var n = 0;
    var id = setInterval(function () { A.voz("tecnico"); if (++n > 7) clearInterval(id); }, 75);
    depois(function () { var x = $("#tile-voce"); if (x) x.classList.remove("falando"); }, 1300);
  }

  /* ---------- Pauta ---------- */
  function marcarTopico(n, st) {
    if (n == null) return;
    if (st === "ok" || estado.status[n] !== "ok") estado.status[n] = st;
    atualizarPauta();
  }
  function cobertos() { var c = 0; for (var n in estado.status) if (estado.status[n] === "ok") c++; return c; }
  function atualizarPauta(atuais) {
    var mg = $("#m-grade");
    if (!mg) return;
    mg.querySelector(".m-lbl b").textContent = cobertos() + "/" + estado.tr.topicos.length;
    mg.querySelectorAll(".grade-cob i").forEach(function (b) {
      var n = parseInt(b.dataset.n, 10);
      b.className = estado.status[n] === "pendente" ? "" : estado.status[n];
      if (atuais && atuais.indexOf(n) >= 0) b.classList.add("atual");
    });
  }
  function rotuloPauta(m) {
    if (m.sub === "abertura") return "Abertura da sessão";
    if (m.sub === "fechamento") return "Fechamento e próximos passos";
    if (m.sub === "comportamento") return "Receio do cliente";
    if (m.revisao) return "Revisão relâmpago dos treinamentos anteriores";
    if (m.topicos) return "Tópicos " + m.topicos.map(function (t) { return t.n; }).join(", ") + " · rodada relâmpago";
    return "Tópico " + m.topico.n + " · " + m.topico.t;
  }

  /* ---------- Momentos ---------- */
  function tipoEfetivo(m) { return m.tipo === "crise" && estado.criseEvitada ? "evitada" : m.tipo; }
  function musicaMomento(tipo) {
    if (tipo === "relampago") return "relampago";
    if (tipo === "duvida") return "duvida";
    if (tipo === "crise") return "crise";
    return estado.cli.tema;
  }

  function proximoMomento() {
    token++;
    clearInterval(estado.timer);
    estado.i++;
    var m = estado.roteiro[estado.i];
    if (!m) return telaFinal();
    if (estado.usado >= SESSAO && m.sub !== "fechamento") {
      estado.tempoEsgotado = true;
      chat("sis", "⏰ TEMPO", "Acabou a 1h45 da sessão. Os tópicos que faltaram ficam para o próximo atendimento.");
      estado.i = estado.roteiro.length - 1;
      m = estado.roteiro[estado.i];
    }
    var tipo = tipoEfetivo(m);
    ["m-grade", "m-relampago", "m-duvida", "m-crise", "m-evitada"].forEach(function (c) { document.body.classList.remove(c); });
    document.body.classList.add("m-" + tipo);
    var chip = $("#momento-chip");
    if (chip) chip.innerHTML = MOM[tipo].ico + " " + MOM[tipo].nome;
    var atuais = m.topicos ? m.topicos.filter(function (t) { return !t.rev; }).map(function (t) { return t.n; }) : m.topico ? [m.topico.n] : [];
    atualizarPauta(atuais);
    var pa = $("#pauta-atual");
    if (pa) pa.textContent = rotuloPauta(m);
    A.tema(musicaMomento(tipo));
    var mudou = tipo !== estado.ultimoTipo;
    estado.ultimoTipo = tipo;
    var seguir = function () { if (m.tipo === "relampago") iniciarRelampago(m); else cena(m); };
    if (mudou || tipo !== "grade") splash(tipo, m, seguir);
    else { A.momento("leve"); depois(seguir, 250); }
  }

  function splash(tipo, m, fim) {
    estado.fase = "splash";
    var cfg = MOM[tipo];
    var sub = tipo === "relampago" ? (m.revisao ? "Revisão · " : "") + m.topicos.length + " perguntas rápidas · " + estado.cli.tempoRelampago + "s cada · onde fica no Domínio?" : cfg.sub;
    if (m.sub === "abertura") sub = "Abertura da sessão · " + estado.tr.topicos.length + " tópicos na pauta";
    if (m.sub === "fechamento") sub = estado.tempoEsgotado ? "Deu o horário! Feche a sessão" : "Hora de fechar com próximos passos";
    var d = $("#decisao");
    d.className = "decisao m-" + tipo;
    d.innerHTML = '<div class="lado-pergunta"><div class="pergunta-lbl">' + cfg.ico + " " + cfg.nome + '</div></div><div class="lado-opcoes"></div>';
    var palco = $("#palco");
    palco.insertAdjacentHTML("beforeend", '<div class="splash s-' + tipo + '"><div class="sp-ico">' + cfg.ico + '</div><div class="sp-tit">' + cfg.nome + '</div><div class="sp-sub">' + esc(sub) + '</div></div>');
    if (tipo === "evitada") A.evitada(); else A.momento(tipo);
    depois(function () { var s = $(".splash"); if (s) s.classList.add("sai"); }, 1500);
    depois(function () { var s = $(".splash"); if (s) s.remove(); fim(); }, 1850);
  }

  function rotuloMomento(m, tipo) {
    var tr = estado.tr, cfg = MOM[tipo];
    if (m.sub === "abertura") return cfg.ico + " " + cfg.nome + "<br>ABERTURA";
    if (m.sub === "fechamento") return cfg.ico + " " + cfg.nome + "<br>FECHAMENTO";
    if (m.sub === "comportamento") return cfg.ico + " " + cfg.nome + "<br>RECEIO DO CLIENTE";
    return cfg.ico + " " + cfg.nome + "<br>TÓPICO " + m.topico.n + " DE " + tr.topicos.length;
  }

  function painelEspera(c, m, tipo) {
    var d = $("#decisao");
    d.className = "decisao m-" + tipo;
    d.innerHTML = '<div class="lado-pergunta"><div class="pergunta-lbl">' + rotuloMomento(m, tipo) + '</div>' +
      '<div class="pergunta-txt">' + esc(c.pergunta) + '</div><span class="pergunta-tag">' + esc(c.tag) + '</span></div>' +
      '<div class="lado-opcoes" id="lado-opcoes"><div class="aguarde"><span class="pontinhos">' + esc(estado.cli.nome) + ' está falando</span><button class="btn-pular" id="btn-pular">⏩ PULAR</button></div></div>';
    $("#btn-pular").addEventListener("click", function () { if (estado.typeFim) estado.typeFim(); });
  }

  function cenaGrade(t) {
    var cli = estado.cli, g = cli.grade;
    var onde = t.cam ? "em " + caminhoBonito(t.cam) : "na tela";
    var ex = { t: t.t, onde: onde };
    var b = sortear(g.bom), o = sortear(g.ok), a = sortear(g.armadilha);
    function mk(nivel, x, ef, humor) {
      return { nivel: nivel, texto: preencher(x.texto, ex), reacao: preencher(x.reacao, ex), feedback: preencher(x.feedback, ex), pratica: x.pratica, evidencia: x.evidencia, efeitos: x.efeitos || ef, humor: humor, pula: x.pula };
    }
    return {
      tag: "Tópico " + t.n + " · " + t.t,
      contexto: "Agora o tópico " + t.n + " da grade: " + t.t + ".",
      fala: preencher(sortear(g.falas), ex),
      humorInicial: cli.perfil === "comparador" || cli.perfil === "apressada" ? "neutra" : cli.perfil === "insegura" ? "confusa" : "feliz",
      pergunta: "Como você conduz este tópico?",
      pratica: b.pratica, caminho: t.cam, dica: t.dica,
      evidencia: "Grade Oficial: " + estado.tr.nome + ", item " + t.n + " · " + b.evidencia,
      tela: Dominio.caminho(modTopico(t), t.cam, t.t, t.dica),
      opcoes: [mk("bom", b, { conf: 6, ent: 8, tempo: 0 }, "feliz"), mk("ok", o, { conf: 0, ent: 3, tempo: 5 }, "neutra"), mk("armadilha", a, { conf: -6, ent: -8, tempo: -1 }, "confusa")]
    };
  }

  function montarCena(m) {
    var c;
    if (m.sub) {
      c = preencher(m.cena);
      c.tela = { menu: null };
      if (m.sub === "fechamento" && estado.tempoEsgotado) {
        c.contexto = "Chegamos ao limite de 1h45.";
        c.fala = "Deu o horário! Preciso sair agora. O que fica pra mim até a próxima?";
        c.humorInicial = "irritada";
      }
      if (m.sub === "abertura" && estado.tr.id.indexOf("acomp") >= 0) c.contexto = preencher("Olá, {nome}! Vamos ao acompanhamento do que vimos até aqui?");
    } else if (m.tipo === "grade") {
      c = cenaGrade(m.topico);
    } else {
      c = preencher(m.cena, { t: m.topico.t });
      var t = m.topico;
      if (m.tipo === "duvida" && !m.cena.origem) c.fala = preencher(sortear(estado.cli.prefixos)) + c.fala;
      if (!c.contexto) c.contexto = m.extra ? null : "Tópico " + t.n + " da grade: " + t.t + ".";
      if (!c.tela) c.tela = Dominio.caminho(modTopico(t), t.cam, t.t, t.dica);
      c.tag = "Tópico " + t.n + " · " + (m.tipo === "crise" ? t.t : c.tag);
      if (m.tipo === "duvida") c.pergunta = c.pergunta || "O que você responde?";
    }
    return c;
  }

  function minutosBase(m) {
    if (m.sub === "abertura") return 2;
    if (m.sub === "fechamento") return 3;
    if (m.sub === "comportamento") return 0;
    if (m.extra) return 1;
    return m.topico ? m.topico.min : 0;
  }

  function cena(m) {
    token++;
    clearInterval(estado.timer);
    document.body.classList.remove("em-crise");
    A.crise(false);
    var alerta = $(".alerta-crise");
    if (alerta) alerta.remove();
    var c = montarCena(m);
    estado.c = c; estado.m = m;
    var crise = m.tipo === "crise";
    var modTela = (m.cena && m.cena.modTela) || modTopico(m.topico);
    if (crise && estado.criseEvitada) return cenaEvitada(c, m, modTela);
    estado.fase = "falando";
    painelEspera(c, m, tipoEfetivo(m));
    tecnicoFala(c.contexto);
    mostrarTela(c.tela, modTela);
    if (crise) {
      depois(function () {
        document.body.classList.add("em-crise");
        A.crise(true);
        if (c.alerta) $("#palco").insertAdjacentHTML("beforeend", '<div class="alerta-crise"><b>🚨 CRISE AO VIVO</b>' + esc(c.alerta) + '</div>');
        chat("sis", "🚨 ALERTA", c.alerta || "Algo deu errado na tela do cliente.");
      }, 500);
    }
    depois(function () {
      setHumor(c.humorInicial || "neutra");
      clienteFala(c.fala, function () {
        chat("cli", estado.cli.nome.toUpperCase() + " · CLIENTE", c.fala);
        A.ping();
        mostrarOpcoes(c);
      });
    }, crise ? 1300 : 900);
  }

  function iniciarTimer(segundos, aoEsgotar) {
    var total = segundos * 1000;
    estado.inicioDecisao = performance.now(); estado.totalDecisao = total;
    var bt = $("#bt"), barra = bt.querySelector(".bt"), seg = $("#seg"), ult = -1;
    estado.timer = setInterval(function () {
      if (estado.pausado) return;
      var rest = Math.max(0, total - (performance.now() - estado.inicioDecisao));
      var f = rest / total;
      barra.style.width = (f * 100) + "%";
      var s = Math.ceil(rest / 1000);
      seg.textContent = s + "s";
      bt.classList.toggle("alerta", f < 0.5 && f >= 0.25);
      bt.classList.toggle("urgente", f < 0.25);
      if (s <= 5 && s !== ult) { ult = s; A.tique(); }
      if (rest <= 0) aoEsgotar();
    }, 100);
  }

  function mostrarOpcoes(c) {
    var cli = estado.cli;
    var ops = embaralhar(c.opcoes);
    estado.ops = ops;
    estado.fase = "decidir";
    estado.escolhido = false;
    var lado = $("#lado-opcoes");
    lado.innerHTML = '<div class="barra-tempo" id="bt"><div class="bt"></div><span class="seg" id="seg">' + cli.tempoDecisao + 's</span></div>' +
      '<div class="opcoes">' + ops.map(function (o, k) { return '<button class="opcao o' + k + '" data-k="' + k + '"><b>' + "ABC"[k] + '</b><span>' + esc(o.texto) + '</span></button>'; }).join("") + '</div>';
    lado.querySelectorAll(".opcao").forEach(function (b) { b.addEventListener("click", function () { escolher(parseInt(b.dataset.k, 10)); }); });
    iniciarTimer(cli.tempoDecisao, function () { escolher(null); });
  }

  function escolher(k) {
    if (estado.escolhido || estado.fase !== "decidir") return;
    estado.escolhido = true;
    estado.fase = "reacao";
    clearInterval(estado.timer);
    var cli = estado.cli, c = estado.c, m = estado.m;
    var op = k === null ? null : estado.ops[k];
    var nivel = op ? op.nivel : "tempo";
    var frac = Math.max(0, 1 - (performance.now() - estado.inicioDecisao) / estado.totalDecisao);
    document.querySelectorAll(".opcao").forEach(function (b, idx) {
      b.disabled = true;
      var o = estado.ops[idx];
      if (idx === k) b.classList.add("escolhida-" + nivel);
      else if (o.nivel === "bom") b.classList.add("melhor");
      else b.classList.add("apagada");
    });
    var pts = 0;
    if (nivel === "bom") { estado.combo++; pts = 1000 + Math.round(300 * frac) + (estado.combo - 1) * 150; }
    else { estado.combo = 0; if (nivel === "ok") pts = 400; }
    estado.pontos += pts;
    var ef = op ? op.efeitos : { conf: -10, ent: -4, tempo: 3 };
    if (m.topico && !m.extra) {
      var st = nivel === "bom" || nivel === "ok" ? "ok" : op && op.pula ? "pulou" : "erro";
      marcarTopico(m.topico.n, st);
    } else if (m.topico && m.extra && (nivel === "armadilha" || nivel === "tempo") && estado.status[m.topico.n] === "ok") {
      estado.status[m.topico.n] = "erro"; atualizarPauta();
    }
    estado.respostas.push({ m: m, c: c, op: op, nivel: nivel, pts: pts });
    if (nivel === "bom") A.bom(estado.combo); else if (nivel === "ok") A.ok(); else if (nivel === "armadilha") A.armadilha(); else A.tempoEsgotado();
    document.body.classList.remove("em-crise");
    A.crise(false);
    var alerta = $(".alerta-crise");
    if (alerta) alerta.remove();
    chat("eu", "VOCÊ", op ? op.texto : "(silêncio... você demorou para responder)");
    var gasto = aplicarEfeitos(ef, true, minutosBase(m));
    var humor = op ? op.humor : cli.humorEspera;
    var reacao = op ? op.reacao : cli.espera;
    setHumor(humor);
    var t = token;
    depois(function () {
      clienteFala(reacao, function () { if (t === token) chat("cli", cli.nome.toUpperCase() + " · CLIENTE", reacao); });
    }, 250);
    depois(function () { mostrarFeedback(c, op, nivel, pts, ef, gasto); }, 750);
  }

  function aplicarEfeitos(ef, comSom, base) {
    var cli = estado.cli, mu = cli.mult;
    var antesConf = estado.conf, antesEnt = estado.ent;
    var dt = ef.tempo || 0;
    if (dt > 0) dt *= mu.tempo;
    var gasto = Math.max(0, Math.round((base || 0) + dt + (base > 0 ? cli.extraTempo : 0)));
    estado.conf = clamp(estado.conf + (ef.conf || 0) * mu.conf);
    estado.ent = clamp(estado.ent + (ef.ent || 0) * mu.ent);
    estado.usado += gasto;
    atualizarMedidor("m-conf", estado.conf + "%", estado.conf, estado.conf - antesConf);
    atualizarMedidor("m-ent", estado.ent + "%", estado.ent, estado.ent - antesEnt);
    var rest = SESSAO - estado.usado;
    var mt = $("#m-tempo");
    atualizarMedidor("m-tempo", (rest >= 0 ? rest + " MIN" : "ESTOUROU " + (-rest) + " MIN"), Math.max(0, rest) / SESSAO * 100, -gasto, " min");
    if (mt) mt.classList.toggle("alerta", rest < SESSAO * 0.2);
    var rel = $("#relogio");
    if (rel) {
      rel.textContent = "⏱ " + fmtHora(estado.usado) + " / " + fmtHora(SESSAO);
      rel.classList.toggle("estourou", rest < 0);
      rel.classList.toggle("alerta", rest >= 0 && rest < 15);
    }
    if (rest < 15 && rest > 0 && !estado.avisoTempo) { estado.avisoTempo = true; chat("sis", "⏰ RELÓGIO", "Faltam " + rest + " minutos de sessão. Priorize a pauta."); }
    $("#pts").textContent = fmtPts(estado.pontos);
    var cb = $("#combo");
    cb.classList.toggle("off", estado.combo < 2);
    cb.textContent = "COMBO x" + estado.combo;
    A.humor(estado.conf / 100);
    if (comSom) depois(function () { var soma = (ef.conf || 0) + (ef.ent || 0); if (soma > 0) A.sobe(); else if (soma < 0) A.desce(); }, 380);
    return gasto;
  }

  function atualizarMedidor(id, txt, largura, delta, unidade) {
    var m = $("#" + id);
    if (!m) return;
    m.querySelector(".m-lbl b").textContent = txt;
    m.querySelector(".barra i").style.width = Math.max(0, Math.min(100, largura)) + "%";
    if (delta) {
      var f = document.createElement("span");
      f.className = "flutua " + (delta > 0 ? "mais" : "menos");
      f.textContent = (delta > 0 ? "+" : "") + delta + (unidade || "");
      m.appendChild(f);
      setTimeout(function () { f.remove(); }, 1400);
    }
  }

  function chipsEfeitos(ef, gasto) {
    var mu = estado.cli.mult;
    function chip(n, rot) { n = Math.round(n); if (!n) return ""; return '<span class="' + (n > 0 ? "mais" : "menos") + '">' + rot + " " + (n > 0 ? "+" : "") + n + '</span>'; }
    return chip((ef.conf || 0) * mu.conf, "Confiança") + chip((ef.ent || 0) * mu.ent, "Entendimento") + '<span>⏱ ' + gasto + ' min</span>';
  }

  function ehUltimo() { return estado.i >= estado.roteiro.length - 1; }

  function mostrarFeedback(c, op, nivel, pts, ef, gasto) {
    estado.fase = "feedback";
    var titulos = { bom: "ÓTIMA CONDUÇÃO!", ok: "DÁ PRA MELHORAR", armadilha: "ARMADILHA!", tempo: "O CLIENTE ESPEROU DEMAIS!" };
    var melhor = c.opcoes.filter(function (o) { return o.nivel === "bom"; })[0];
    var expl = op ? op.feedback : "Você demorou para responder e o cliente perdeu a paciência. " + melhor.feedback;
    var html = '<div class="feedback fb-' + nivel + '">' +
      '<div class="fb-esq"><div class="fb-titulo">' + titulos[nivel] + '</div><div class="fb-pts">+' + fmtPts(pts) + '</div><div class="fb-efeitos">' + chipsEfeitos(ef, gasto) + '</div></div>' +
      '<div class="fb-meio"><p class="fb-expl">' + esc(expl) + '</p>' +
      (nivel !== "bom" ? '<p class="fb-certa">✅ Melhor condução: ' + esc(melhor.texto) + '</p>' : "") +
      (c.caminho ? '<p class="fb-caminho"><span>NO DOMÍNIO</span>' + esc(caminhoBonito(c.caminho)) + '</p>' : "") +
      (c.dica ? '<p class="fb-caminho fb-grade"><span>A GRADE PEDE</span>' + esc(c.dica) + '</p>' : "") +
      '<p class="fb-fonte">📚 ' + esc((op && op.evidencia) || c.evidencia) + '</p></div>' +
      '<div class="fb-dir"><button class="btn btn-grande btn-pulsa" id="btn-seguir">' + (ehUltimo() ? "ENCERRAR REUNIÃO ▶" : "CONTINUAR ▶") + '</button><small>ou pressione Enter</small></div></div>';
    $("#decisao").insertAdjacentHTML("beforeend", html);
    $("#decisao").classList.add("com-feedback");
    $("#btn-seguir").addEventListener("click", avancar);
  }

  function avancar() {
    if (estado.fase !== "feedback") return;
    estado.fase = "";
    A.clique();
    proximoMomento();
  }

  function cenaEvitada(c, m, modTela) {
    var e = c.evitada;
    estado.fase = "falando";
    painelEspera({ pergunta: "Tudo funcionando na tela do cliente.", tag: "🛡️ Pré-requisito conferido · Tópico " + m.topico.n }, m, "evitada");
    $(".lado-opcoes .aguarde span").textContent = estado.cli.nome + " está testando";
    tecnicoFala(c.contexto);
    mostrarTela(e.tela, modTela);
    depois(function () {
      setHumor("feliz");
      clienteFala(e.fala, function () {
        chat("cli", estado.cli.nome.toUpperCase() + " · CLIENTE", e.fala);
        chat("ok", "🛡️ CRISE EVITADA", e.texto);
        estado.pontos += 800;
        marcarTopico(m.topico.n, "ok");
        estado.respostas.push({ m: m, c: c, op: null, nivel: "evitada", pts: 800 });
        var gasto = aplicarEfeitos(e.efeitos, false, minutosBase(m));
        estado.fase = "feedback";
        $("#decisao").classList.add("com-feedback");
        $("#decisao").insertAdjacentHTML("beforeend", '<div class="feedback fb-evitada">' +
          '<div class="fb-esq"><div class="fb-titulo">🛡️ CRISE EVITADA!</div><div class="fb-pts">+800</div><div class="fb-efeitos">' + chipsEfeitos(e.efeitos, gasto) + '</div></div>' +
          '<div class="fb-meio"><p class="fb-expl">' + esc(e.texto) + '</p>' + (c.caminho ? '<p class="fb-caminho"><span>SE TIVESSE ACONTECIDO</span>' + esc(caminhoBonito(c.caminho)) + '</p>' : "") + '<p class="fb-fonte">📚 ' + esc(estado.ct.checklist.evidencia) + '</p></div>' +
          '<div class="fb-dir"><button class="btn btn-grande btn-pulsa" id="btn-seguir">' + (ehUltimo() ? "ENCERRAR REUNIÃO ▶" : "CONTINUAR ▶") + '</button><small>ou pressione Enter</small></div></div>');
        $("#btn-seguir").addEventListener("click", avancar);
      });
    }, 1000);
  }

  /* ---------- Caminho Relâmpago ---------- */
  var POOL = null;
  function poolCaminhos(mod) {
    POOL = POOL || {};
    if (POOL[mod]) return POOL[mod];
    var lista = [];
    GRADE.forEach(function (tr) { tr.topicos.forEach(function (t) { if (t.cam && (t.mod || tr.modulo) === mod && lista.indexOf(t.cam) < 0) lista.push(t.cam); }); });
    POOL[mod] = lista;
    return lista;
  }
  function distratores(t, mod) {
    var certo = t.cam;
    var pool = poolCaminhos(mod).filter(function (c) { return c !== certo && certo.indexOf(c) !== 0 && c.indexOf(certo) !== 0; });
    var raiz = certo.split(" > ")[0];
    var mesmo = embaralhar(pool.filter(function (c) { return c.split(" > ")[0] === raiz; }));
    var outro = embaralhar(pool.filter(function (c) { return c.split(" > ")[0] !== raiz; }));
    var r = [];
    if (mesmo.length) r.push(mesmo[0]);
    (outro.concat(mesmo.slice(1))).forEach(function (c) { if (r.length < 2 && r.indexOf(c) < 0) r.push(c); });
    return r;
  }

  function iniciarRelampago(m) {
    estado.rel = { m: m, k: 0, res: [] };
    perguntaRelampago();
  }

  function perguntaRelampago() {
    token++;
    clearInterval(estado.timer);
    var R = estado.rel, t = R.m.topicos[R.k];
    if (!t) return resumoRelampago();
    var cli = estado.cli, mod = modTopico(t);
    var fala = preencher(sortear(cli.relampago), { t: "\"" + t.t + "\"" });
    if (mod !== estado.tr.modulo) fala = "Lá no " + Dominio.modulos[mod].titulo.replace("Domínio ", "") + ": " + fala;
    if (t.rev) fala = "Revisando o " + t.rev + ": " + fala;
    var ops = embaralhar([{ cam: t.cam, certo: true }].concat(distratores(t, mod).map(function (c) { return { cam: c, certo: false }; })));
    estado.relOps = ops; estado.relT = t;
    estado.fase = "falando";
    var d = $("#decisao");
    d.className = "decisao m-relampago";
    d.innerHTML = '<div class="lado-pergunta"><div class="pergunta-lbl">⚡ CAMINHO RELÂMPAGO<br>PERGUNTA ' + (R.k + 1) + ' DE ' + R.m.topicos.length + '</div>' +
      '<div class="pergunta-txt">Onde fica no Domínio?</div><span class="pergunta-tag">' + esc(rotuloTopico(t)) + '</span>' +
      '<div class="rel-pips">' + R.m.topicos.map(function (x, i) { var r = R.res[i]; return '<i class="' + (r ? (r.certo ? "ok" : "erro") : i === R.k ? "atual" : "") + '"></i>'; }).join("") + '</div></div>' +
      '<div class="lado-opcoes" id="lado-opcoes"><div class="aguarde"><span class="pontinhos">' + esc(cli.nome) + ' está perguntando</span><button class="btn-pular" id="btn-pular">⏩ PULAR</button></div></div>';
    $("#btn-pular").addEventListener("click", function () { if (estado.typeFim) estado.typeFim(); });
    mostrarTela({ menu: null }, mod);
    atualizarPauta(t.rev ? [] : [t.n]);
    $("#pauta-atual").textContent = rotuloTopico(t);
    setHumor(cli.perfil === "insegura" ? "confusa" : "neutra");
    depois(function () {
      clienteFala(fala, function () {
        chat("cli", cli.nome.toUpperCase() + " · CLIENTE", fala);
        mostrarOpcoesRel(ops);
      }, true);
    }, 300);
  }

  function mostrarOpcoesRel(ops) {
    var cli = estado.cli;
    estado.fase = "decidir-rel";
    estado.escolhido = false;
    var lado = $("#lado-opcoes");
    lado.innerHTML = '<div class="barra-tempo" id="bt"><div class="bt"></div><span class="seg" id="seg">' + cli.tempoRelampago + 's</span></div>' +
      '<div class="opcoes opcoes-cam">' + ops.map(function (o, k) {
        return '<button class="opcao cam o' + k + '" data-k="' + k + '"><b>' + "ABC"[k] + '</b><span>' + o.cam.split(" > ").map(function (p) { return "<em>" + esc(p) + "</em>"; }).join("<i>›</i>") + '</span></button>';
      }).join("") + '</div>';
    lado.querySelectorAll(".opcao").forEach(function (b) { b.addEventListener("click", function () { escolherRel(parseInt(b.dataset.k, 10)); }); });
    iniciarTimer(cli.tempoRelampago, function () { escolherRel(null); });
  }

  function escolherRel(k) {
    if (estado.escolhido || estado.fase !== "decidir-rel") return;
    estado.escolhido = true;
    estado.fase = "relpausa";
    clearInterval(estado.timer);
    var cli = estado.cli, R = estado.rel, t = estado.relT, ops = estado.relOps;
    var certo = k !== null && ops[k].certo;
    var frac = Math.max(0, 1 - (performance.now() - estado.inicioDecisao) / estado.totalDecisao);
    document.querySelectorAll(".opcao").forEach(function (b, idx) {
      b.disabled = true;
      if (idx === k) b.classList.add(certo ? "escolhida-bom" : "escolhida-armadilha");
      else if (ops[idx].certo) b.classList.add("melhor");
      else b.classList.add("apagada");
    });
    var pts = 0;
    if (certo) { estado.combo++; pts = 500 + Math.round(300 * frac) + (estado.combo - 1) * 100; A.relBom(estado.combo); }
    else { estado.combo = 0; A.relErro(); }
    estado.pontos += pts;
    if (!t.rev) marcarTopico(t.n, certo ? "ok" : "erro");
    var nivel = certo ? "bom" : k === null ? "tempo" : "armadilha";
    R.res[R.k] = { t: t, certo: certo, escolha: k === null ? null : ops[k].cam, pts: pts };
    estado.respostas.push({ m: R.m, rel: true, t: t, nivel: nivel, escolha: k === null ? null : ops[k].cam, pts: pts });
    chat("eu", "VOCÊ", k === null ? "(sem resposta)" : caminhoBonito(ops[k].cam));
    aplicarEfeitos(certo ? { conf: 2, ent: 3 } : { conf: -3, ent: -3 }, false, (t.rev ? 0.4 : t.min * 0.85) + (certo ? 0 : 2));
    var reacao = k === null ? cli.espera : sortear(certo ? cli.relBom : cli.relErro);
    setHumor(certo ? "feliz" : k === null ? cli.humorEspera : "confusa");
    clienteFala(reacao, null, true);
    mostrarTela(Dominio.caminho(modTopico(t), t.cam, t.t, t.dica), modTopico(t));
    var lado = $("#lado-opcoes");
    lado.insertAdjacentHTML("afterbegin", '<div class="rel-flash ' + (certo ? "ok" : "erro") + '">' + (certo ? "✔ CERTO! +" + fmtPts(pts) + (estado.combo > 1 ? " · COMBO x" + estado.combo : "") : "✖ " + (k === null ? "TEMPO!" : "ERROU!") + " Era: " + esc(caminhoBonito(t.cam))) + '</div>');
    var bt = $("#bt"); if (bt) bt.remove();
    estado.relProx = function () { estado.relProx = null; R.k++; perguntaRelampago(); };
    depois(function () { if (estado.relProx) estado.relProx(); }, certo ? 1700 : 3000);
  }

  function resumoRelampago() {
    var R = estado.rel, acertos = R.res.filter(function (r) { return r.certo; }).length, pts = R.res.reduce(function (s, r) { return s + r.pts; }, 0);
    var nivel = acertos === R.res.length ? "bom" : acertos > 0 ? "ok" : "armadilha";
    if (acertos === R.res.length && R.res.length >= 2) { estado.pontos += 300; pts += 300; A.evitada(); $("#pts").textContent = fmtPts(estado.pontos); }
    estado.fase = "feedback";
    var d = $("#decisao");
    d.className = "decisao m-relampago";
    d.innerHTML = '<div class="lado-pergunta"><div class="pergunta-lbl">⚡ CAMINHO RELÂMPAGO<br>FIM DA RODADA</div></div><div class="lado-opcoes"></div>' +
      '<div class="feedback fb-' + nivel + ' fb-rel"><div class="fb-esq"><div class="fb-titulo">' + (nivel === "bom" ? "RODADA PERFEITA!" : "RODADA " + acertos + "/" + R.res.length) + '</div><div class="fb-pts">+' + fmtPts(pts) + '</div>' +
      (nivel === "bom" && R.res.length >= 2 ? '<div class="fb-efeitos"><span class="mais">BÔNUS +300</span></div>' : "") + '</div>' +
      '<div class="fb-meio"><div class="rel-lista">' + R.res.map(function (r) {
        return '<div class="rel-item ' + (r.certo ? "ok" : "erro") + '"><b>' + (r.certo ? "✔" : "✖") + '</b><div><strong>' + esc(r.t.rev ? r.t.t + " (" + r.t.rev + ")" : r.t.n + ". " + r.t.t) + '</strong><span>' + esc(caminhoBonito(r.t.cam)) + '</span>' + (r.t.dica ? '<small>' + esc(r.t.dica) + '</small>' : "") + '</div></div>';
      }).join("") + '</div><p class="fb-fonte">📚 Caminhos da Grade Oficial · ' + esc(estado.tr.nome) + '</p></div>' +
      '<div class="fb-dir"><button class="btn btn-grande btn-pulsa" id="btn-seguir">' + (ehUltimo() ? "ENCERRAR REUNIÃO ▶" : "CONTINUAR ▶") + '</button><small>ou pressione Enter</small></div></div>';
    d.classList.add("com-feedback");
    $("#btn-seguir").addEventListener("click", avancar);
  }

  /* ---------- Encerrar ---------- */
  function abrirEncerrar() {
    if (!estado || $(".modal-encerrar") || !$(".reuniao")) return;
    A.clique();
    estado.pausado = true; estado.pausaIni = performance.now();
    var falta = estado.tr.topicos.length - cobertos();
    app.insertAdjacentHTML("beforeend", '<div class="modal-encerrar"><div class="painel">' +
      '<h2 class="titulo-tela">📞 ENCERRAR O TREINAMENTO?</h2>' +
      '<p>Você cobriu <b>' + cobertos() + ' de ' + estado.tr.topicos.length + '</b> tópicos da grade em <b>' + fmtHora(estado.usado) + '</b>.' + (falta ? ' Os ' + falta + ' tópicos restantes entram no relatório como <b>pendentes para o próximo atendimento</b>.' : '') + '</p>' +
      '<div class="acoes"><button class="btn btn-sec" id="enc-nao">CONTINUAR</button><button class="btn btn-perigo" id="enc-sim">ENCERRAR AGORA</button></div>' +
      '<small>Esc para voltar</small></div></div>');
    $("#enc-nao").addEventListener("click", fecharEncerrar);
    $("#enc-sim").addEventListener("click", function () { $(".modal-encerrar").remove(); estado.pausado = false; estado.encerramento = "encerrado"; A.saiu(); telaFinal(); });
  }
  function fecharEncerrar() {
    var md = $(".modal-encerrar");
    if (!md) return;
    md.remove();
    A.clique();
    if (estado.pausado) { estado.inicioDecisao += performance.now() - estado.pausaIni; estado.pausado = false; }
  }

  /* ---------- Resultado ---------- */
  function telaFinal() {
    token++;
    clearInterval(estado.timer);
    if (estado.typeId) clearInterval(estado.typeId);
    var tr = estado.tr, cli = estado.cli, ct = estado.ct;
    limparCorpo();
    window.removeEventListener("resize", ajustarEscala);
    A.ambiente(false); A.crise(false);
    if (estado.encerramento !== "encerrado") A.saiu();
    var total = tr.topicos.length, cob = cobertos();
    var gradePct = cob / Math.max(1, total);
    var tempoScore = estado.usado <= SESSAO ? 100 : Math.max(0, 100 - (estado.usado - SESSAO) * 4);
    if (estado.encerramento === "encerrado") tempoScore = Math.min(tempoScore, gradePct * 100);
    var nota = Math.round(estado.conf * 0.3 + estado.ent * 0.3 + gradePct * 100 * 0.3 + tempoScore * 0.1) / 10;
    var est = nota >= 9 ? 5 : nota >= 7.5 ? 4 : nota >= 6 ? 3 : nota >= 4 ? 2 : 1;
    var pat = nota >= 8.5 ? ["ouro", "LENDA DA IMPLANTAÇÃO", cli.nome + " saiu confiante, entendeu tudo e quer a próxima sessão."]
      : nota >= 7 ? ["prata", "SUPER TÉCNICO", "Sessão sólida. Alguns ajustes de condução e você chega no topo."]
      : nota >= 5 ? ["bronze", "TÉCNICO EM EVOLUÇÃO", "O conteúdo passou, mas a condução deixou pontas soltas."]
      : ["ferro", "PRECISA DE REFORÇO", cli.nome + " saiu com mais dúvidas do que entrou. Revise abaixo e tente de novo."];
    gravarRecorde(tr.id + "-" + cli.id, estado.pontos);

    var fortes = [], melhorar = [];
    estado.respostas.forEach(function (r) {
      var p = r.rel ? "Domínio dos caminhos do sistema (Caminho Relâmpago)" : (r.op && r.op.pratica) || r.c.pratica;
      if (!p) return;
      if (r.nivel === "bom" || r.nivel === "evitada") { if (fortes.indexOf(p) < 0) fortes.push(p); }
      else if (melhorar.indexOf(p) < 0) melhorar.push(p);
    });
    if (estado.ck) {
      var pc = ct.checklist.pratica;
      if (estado.ck.acertos === 3) { if (fortes.indexOf(pc) < 0) fortes.push(pc); }
      else if (melhorar.indexOf(pc) < 0) melhorar.push(pc);
    }
    fortes = fortes.filter(function (p) { return melhorar.indexOf(p) < 0; });

    var motivo = estado.encerramento === "encerrado" ? '<div class="motivo enc">📞 Treinamento encerrado por você em ' + fmtHora(estado.usado) + '.</div>'
      : estado.tempoEsgotado ? '<div class="motivo tempo">⏰ O tempo de 1h45 acabou antes da pauta. A gestão do tempo pesou na nota.</div>' : "";

    var passouCrise = estado.respostas.some(function (r) { return r.m && r.m.tipo === "crise"; });
    var itemCrise = ct.checklist.itens.filter(function (x) { return x.id === ct.checklist.crise; })[0];
    var criseHtml = !passouCrise ? "" : estado.criseEvitada
      ? '<div class="crise-res evitada">🛡️ <b>Crise evitada.</b> Você conferiu "' + esc(itemCrise.texto) + '" antes da reunião, e isso salvou a sessão.</div>'
      : '<div class="crise-res aconteceu">🚨 <b>A crise aconteceu</b>, e dava para evitar: no pré-reunião, o item "' + esc(itemCrise.texto) + '" teria impedido o problema.</div>';

    var ROT = { ok: ["✔", "DADO"], erro: ["✖", "COM ERRO"], pulou: ["⏭", "PULADO"], pendente: ["⏸", "NÃO DADO"] };
    var ata = tr.topicos.map(function (t) {
      var s = estado.status[t.n], r = ROT[s];
      return '<li class="ata-' + s + '"><b>' + r[0] + '</b><span>' + t.n + '. ' + esc(t.t) + '</span><em>' + r[1] + '</em></li>';
    }).join("");
    var pend = tr.topicos.filter(function (t) { return estado.status[t.n] !== "ok"; });
    var tarefas = pend.length ? '<p class="ata-tarefa">📌 <b>Próximo atendimento:</b> retomar ' + pend.map(function (t) { return t.n; }).join(", ") + '.</p>' : '<p class="ata-tarefa ok">🎉 Pauta completa!</p>';

    var revisao = estado.respostas.filter(function (r) { return r.nivel !== "bom" && r.nivel !== "evitada"; }).map(function (r) {
      var rot = { ok: "MELHORAR", armadilha: r.rel ? "ERROU" : "ARMADILHA", tempo: "TEMPO" }[r.nivel];
      if (r.rel) {
        return '<details class="rev-item"><summary><span class="rev-nivel ' + r.nivel + '">' + rot + '</span>⚡ Caminho Relâmpago · ' + esc(rotuloTopico(r.t)) + '</summary>' +
          '<p>Você: ' + esc(r.escolha ? caminhoBonito(r.escolha) : "não respondeu a tempo") + '</p><p><b>Certo:</b> ' + esc(caminhoBonito(r.t.cam)) + '</p>' + (r.t.dica ? '<p>' + esc(r.t.dica) + '</p>' : "") + '</details>';
      }
      var melhor = r.c.opcoes.filter(function (o) { return o.nivel === "bom"; })[0];
      var ico = r.m.tipo === "crise" ? "🚨" : r.m.tipo === "duvida" ? "❓" : "📋";
      return '<details class="rev-item"><summary><span class="rev-nivel ' + r.nivel + '">' + rot + '</span>' + ico + ' ' + esc(r.c.tag) + '</summary>' +
        '<p>' + esc(r.c.fala) + '</p><p>Você: ' + esc(r.op ? r.op.texto : "não respondeu a tempo") + '</p><p><b>Melhor:</b> ' + esc(melhor.texto) + '</p><p>' + esc(melhor.feedback) + '</p>' +
        (r.c.caminho ? '<p>🧭 ' + esc(caminhoBonito(r.c.caminho)) + '</p>' : "") + '</details>';
    }).join("");

    var li = function (arr, vazio) { return arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="vazio">' + vazio + '</p>'; };
    app.innerHTML = '<section class="tela resultado">' +
      '<div class="res-topo" style="--cor:' + cli.cor + '"><div class="mini-av">' + Avatares.svg(cli.avatar, nota >= 7 ? "feliz" : nota >= 5 ? "neutra" : "confusa") + '</div><div class="res-quem"><b>RELATÓRIO DE AUDITORIA</b><span>' + esc(tr.nome) + ' · ' + esc(cli.nome) + ', ' + esc(cli.rotulo.toLowerCase()) + ' · ' + esc(estado.nome) + '</span></div></div>' +
      motivo +
      '<div class="nota-final">' + nota.toFixed(1).replace(".", ",") + '<small>/10</small></div>' +
      '<div class="estrelas">' + [1, 2, 3, 4, 5].map(function (n) { return '<span class="estrela' + (n <= est ? " on" : "") + '" style="animation-delay:' + (n * 0.12) + 's">★</span>'; }).join("") + '</div>' +
      '<div class="patente ' + pat[0] + '">' + pat[1] + '</div><p class="patente-msg">' + esc(pat[2]) + '</p>' +
      '<div class="stats"><div class="stat"><b>' + fmtPts(estado.pontos) + '</b><span>PONTOS</span></div><div class="stat"><b>' + estado.conf + '%</b><span>CONFIANÇA</span></div><div class="stat"><b>' + estado.ent + '%</b><span>ENTENDIMENTO</span></div>' +
      '<div class="stat"><b>' + cob + '/' + total + '</b><span>GRADE</span></div><div class="stat"><b>' + fmtHora(estado.usado) + '</b><span>DE ' + fmtHora(SESSAO) + '</span></div></div>' +
      criseHtml +
      '<div class="ata"><h3>📋 ATA DA SESSÃO · PAUTA DA GRADE</h3><ul class="ata-lista">' + ata + '</ul>' + tarefas + '</div>' +
      '<div class="colunas"><div class="coluna fortes"><h3>✅ PONTOS FORTES</h3>' + li(fortes, "Nenhum ponto forte consolidado nesta sessão.") + '</div>' +
      '<div class="coluna melhorar"><h3>🎯 OPORTUNIDADES</h3>' + li(melhorar, "Nenhuma. Condução impecável!") + '</div></div>' +
      (revisao ? '<h2 class="subtitulo">Revise os momentos</h2><div class="revisao">' + revisao + '</div>' : "") +
      '<div class="acoes tres"><button class="btn btn-grande" id="btn-denovo">JOGAR DE NOVO ↻</button><button class="btn btn-grande btn-sec" id="btn-outro">OUTRO CLIENTE</button><button class="btn btn-grande btn-sec" id="btn-menu">OUTRO TREINAMENTO</button></div>' +
      '</section>';
    window.scrollTo(0, 0);
    $("#btn-denovo").addEventListener("click", function () { A.iniciar(); iniciarJogo(tr.id, cli.id); });
    $("#btn-outro").addEventListener("click", function () { A.clique(); telaClientes(tr.id); });
    $("#btn-menu").addEventListener("click", function () { A.clique(); selModulo = tr.modulo; telaInicio(); });
    A.tema("menu");
    estado.fase = "fim";
    setTimeout(function () { if (nota >= 7) A.vitoria(); else A.fimFraco(); }, 500);
    if (nota >= 8.5) confete();
  }

  /* ---------- Teclado ---------- */
  document.addEventListener("keydown", function (e) {
    if (!estado) return;
    if (e.target && e.target.tagName === "INPUT") return;
    var k = e.key.toLowerCase();
    if (k === "escape") {
      if ($(".modal-encerrar")) fecharEncerrar(); else if ($(".reuniao")) abrirEncerrar();
      return;
    }
    if ($(".modal-encerrar")) return;
    var idx = { "1": 0, "2": 1, "3": 2, a: 0, b: 1, c: 2 }[k];
    if (estado.fase === "decidir" && idx !== undefined) { e.preventDefault(); escolher(idx); }
    else if (estado.fase === "decidir-rel" && idx !== undefined) { e.preventDefault(); escolherRel(idx); }
    else if (estado.fase === "falando" && (k === " " || k === "enter")) { e.preventDefault(); if (estado.typeFim) estado.typeFim(); }
    else if (estado.fase === "relpausa" && k === "enter") { e.preventDefault(); if (estado.relProx) estado.relProx(); }
    else if (estado.fase === "feedback" && k === "enter") { e.preventDefault(); avancar(); }
  });

  telaInicio();
})();
