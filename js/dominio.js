(function () {
  var I = {
    predio: '<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
    pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7"/>',
    pessoaMais: '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4.5 3-7 7-7M18 13v6M15 16h6"/>',
    pessoaBusca: '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4.5 3-7 7-7"/><circle cx="17" cy="17" r="3"/><path d="M19.5 19.5L22 22"/>',
    docs: '<rect x="7" y="3" width="12" height="15"/><path d="M5 6v15h11"/>',
    doc: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4"/>',
    docEntra: '<path d="M8 2h8l4 4v16H8z"/><path d="M2 12h9M8 9l3 3-3 3"/>',
    docSai: '<path d="M4 2h8l4 4v16H4z"/><path d="M13 12h9M19 9l3 3-3 3"/>',
    docCifrao: '<path d="M6 2h8l4 4v16H6z"/><path d="M12 9v8M14 10.5c-.5-1-3.5-1.3-3.5.6 0 1.8 3.5 1 3.5 2.9 0 1.6-3 1.6-3.7.4"/>',
    impressora: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8"/><path d="M7 14h10v7H7z"/>',
    tabela: '<rect x="3" y="4" width="18" height="16"/><path d="M3 10h18M3 15h18M10 4v16"/>',
    setas: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
    aviao: '<path d="M2 14l20-8-6 16-4-7z"/><path d="M12 15l4-4"/>',
    lupa: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',
    pastaBusca: '<path d="M3 6h6l2 2h10v11H3z"/><circle cx="14" cy="14" r="2.5"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    calc: '<rect x="5" y="2" width="14" height="20" rx="1"/><path d="M8 6h8M8 11h1M12 11h1M15 11h1M8 15h1M12 15h1M15 15h1M8 19h1M12 19h1M15 19h1"/>',
    grafico: '<path d="M4 20V12M9 20V8M14 20v-6M19 20V5"/>',
    porta: '<path d="M6 2h11v20H6z"/><circle cx="14" cy="12" r=".6" fill="#fff"/>'
  };
  var LATERAL = [
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/><path d="M12 16v-5M10 13l2-2 2 2"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    '<path d="M5 13a7 7 0 0 1 14 0v3H5z"/><path d="M8 16v4M16 16v4"/>',
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
    '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>'
  ];
  var MODULOS = {
    folha: {
      titulo: "Domínio Folha", ico: "#22d37a",
      menus: ["Controle", "Arquivo", "Processos", "Relatórios", "Utilitários", "Favoritos", "Ajuda"],
      icones: ["predio", "pessoa", "pessoaMais", "pessoaBusca", "docSai", "tabela", "setas", "docCifrao", "aviao", "lupa", "download", "calc", "grafico", "porta"],
      comp: "NOV/2026",
      rodape: ["Onvio", "Processos", "Suporte", "eSocial", "OnBalance", "Docs Fiscais"]
    },
    fiscal: {
      titulo: "Domínio Escrita Fiscal", ico: "#ff2bd6",
      menus: ["Controle", "Arquivos", "Movimentos", "Relatórios", "Utilitários", "Favoritos", "Ajuda"],
      icones: ["predio", "docEntra", "docSai", "docCifrao", "impressora", "tabela", "lupa", "download", "calc", "grafico", "porta"],
      comp: "NOV/2026",
      rodape: ["Onvio", "Processos", "Suporte", "eSocial", "OnBalance", "Docs Fiscais"]
    },
    contabil: {
      titulo: "Domínio Contabilidade", ico: "#22d37a",
      menus: ["Controle", "Arquivos", "Movimentos", "Relatórios", "Utilitários", "Favoritos", "Ajuda"],
      icones: ["predio", "docs", "doc", "lupa", "pastaBusca", "download", "calc", "grafico", "porta"],
      comp: "",
      rodape: ["Onvio", "Processos", "Suporte", "eSocial", "OnBalance", "Lanctos Contábeis"]
    },
    honorarios: {
      titulo: "Domínio Honorários", ico: "#ffb000",
      menus: ["Controle", "Arquivos", "Processos", "Ajuda"],
      icones: ["predio", "pessoa", "docCifrao", "calc", "grafico", "porta"],
      comp: "",
      rodape: ["Onvio", "Processos", "Suporte", "eSocial", "OnBalance", "Docs Fiscais"]
    }
  };

  var INDICE = null;
  function segmentos(cam) {
    var segs = String(cam).split(" > ").map(function (x) { return x.trim(); });
    var corte = segs.length;
    for (var i = 1; i < segs.length; i++) if (/^(aba|guia|botão) /i.test(segs[i])) { corte = i; break; }
    return { menu: segs.slice(0, corte), resto: segs.slice(corte) };
  }
  function indice() {
    if (INDICE) return INDICE;
    INDICE = {};
    (window.GRADE || []).forEach(function (tr) {
      tr.topicos.forEach(function (t) {
        if (!t.cam) return;
        var mod = t.mod || tr.modulo;
        var no = INDICE[mod] = INDICE[mod] || {};
        var segs = segmentos(t.cam).menu, chave = "";
        segs.forEach(function (sg) {
          var lista = no[chave] = no[chave] || [];
          if (lista.indexOf(sg) < 0) lista.push(sg);
          chave += "|" + sg;
        });
      });
    });
    return INDICE;
  }
  function caminho(modulo, cam, titulo, dica) {
    var m = MODULOS[modulo];
    if (!cam) return { menu: null, janelas: [{ titulo: titulo || "Tópico", x: 40, y: 30, w: 380, corpo: [{ txt: dica || "Demonstração do tópico na tela do cliente." }] }] };
    var sg = segmentos(cam), segs = sg.menu;
    if (!m || m.menus.indexOf(segs[0]) < 0) return { menu: null, janelas: [{ titulo: titulo || "Tópico", x: 40, y: 30, w: 380, corpo: [{ txt: cam }] }] };
    var idx = indice()[modulo] || {};
    if (sg.resto.length) {
      var tit = segs.length > 1 ? segs[segs.length - 1] : segs[0];
      return { menu: segs[0], janelas: [{ titulo: tit, x: 40, y: 18, w: 400, abas: [sg.resto[0].replace(/^(aba|guia) /i, "")], aba: sg.resto[0].replace(/^(aba|guia) /i, ""), corpo: [{ txt: cam }], botoes: [{ t: "Gravar", pri: true, alvo: true }] }] };
    }
    var cascata = [], chave = "|" + segs[0];
    for (var i = 1; i < segs.length; i++) {
      var itens = (idx[chave] || []).slice();
      if (itens.indexOf(segs[i]) < 0) itens.push(segs[i]);
      if (itens.length > 9) {
        var keep = itens.filter(function (x) { return x !== segs[i]; }).slice(0, 8);
        keep.splice(Math.min(keep.length, 3), 0, segs[i]);
        itens = keep;
      }
      cascata.push({ itens: itens, sel: itens.indexOf(segs[i]) });
      chave += "|" + segs[i];
    }
    return { menu: segs[0], cascata: cascata };
  }
  function cascataHtml(m, tela) {
    if (!tela.cascata || !tela.cascata.length) return "";
    var mi = m.menus.indexOf(tela.menu), left = 4;
    for (var k = 0; k < mi; k++) left += m.menus[k].length * 6.9 + 11;
    var top = 0, h = "", W = 188;
    tela.cascata.forEach(function (nv, i) {
      var l = Math.min(left, 640 - W - 4);
      h += '<div class="dd" style="left:' + l + 'px;top:' + top + 'px;animation-delay:' + (0.25 + i * 0.35) + 's">' + nv.itens.map(function (it, j) {
        var ult = i === tela.cascata.length - 1;
        return '<div class="dd-i' + (j === nv.sel ? " sel" : "") + (j === nv.sel && !ult ? " sub" : "") + '"' + (j === nv.sel && ult ? ' data-alvo="1"' : "") + '>' + esc(it) + (j === nv.sel && !ult ? "<i>▸</i>" : "") + "</div>";
      }).join("") + "</div>";
      top += nv.sel * 22 + 2;
      left = l + W - 14;
    });
    return h;
  }

  function s(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function linha(l) {
    var alvo = l.alvo ? ' data-alvo="1"' : "";
    if (l.c !== undefined) {
      var cls = "inp" + (l.foco ? " foco" : "") + (l.erro ? " erro" : "");
      var w = l.w ? ' style="width:' + l.w + 'px"' : "";
      return '<div class="dl-lin"><b>' + esc(l.c) + '</b><div class="dl-val"><div class="' + cls + '"' + w + alvo + '><span>' + esc(l.v) + '</span>' + (l.lista ? "<i>▾</i>" : "") + '</div>' + (l.nota ? '<em>' + esc(l.nota) + '</em>' : "") + '</div></div>';
    }
    if (l.chk !== undefined) return '<div class="dl-chk' + (l.foco ? " foco" : "") + '"' + alvo + '><i class="' + (l.on ? "on" : "") + '"></i><span>' + esc(l.chk) + '</span></div>';
    if (l.txt !== undefined) return '<div class="dl-txt">' + esc(l.txt) + '</div>';
    if (l.tab) {
      var t = l.tab;
      var h = '<table class="dl-tab' + (t.aviso ? " aviso" : "") + '"><thead><tr>' + t.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + '</tr></thead><tbody>';
      t.rows.forEach(function (r, i) {
        h += '<tr' + (t.sel === i ? ' class="sel"' : "") + '>' + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
      });
      return h + "</tbody></table>";
    }
    return "";
  }

  function janela(j) {
    var estilo = 'left:' + (j.x || 20) + 'px;top:' + (j.y || 20) + 'px;width:' + (j.w || 400) + 'px';
    var botoes = (j.botoes || []).map(function (b) {
      return '<span class="dl-bt' + (b.pri ? " pri" : "") + '"' + (b.alvo ? ' data-alvo="1"' : "") + '>' + esc(b.t) + '</span>';
    }).join("");
    if (j.tipo === "erro") {
      return '<div class="dl dl-erro" style="' + estilo + '"><div class="dl-tit"><span>' + esc(j.titulo) + '</span><span>✕</span></div>' +
        '<div class="dl-corpo"><div class="dl-msg"><span class="dl-msg-ico">!</span><span>' + esc(j.msg) + '</span></div>' +
        '<div class="dl-bots">' + botoes + '</div></div></div>';
    }
    var abas = j.abas ? '<div class="dl-abas">' + j.abas.map(function (a) { return '<span class="' + (a === j.aba ? "on" : "") + '">' + esc(a) + "</span>"; }).join("") + "</div>" : "";
    var corpo = "";
    if (j.arv) {
      corpo = '<div class="dl-arv' + (j.tipo === "explorer" ? " explorer" : "") + '">' + j.arv.map(function (n) {
        return '<div class="dl-no' + (n.s ? " sint" : "") + (n.sel ? " sel" : "") + (n.ruim ? " ruim" : "") + '" style="padding-left:' + (8 + n.n * 16) + 'px"' + (n.alvo ? ' data-alvo="1"' : "") + '>' + esc(n.t) + "</div>";
      }).join("") + "</div>";
    } else {
      corpo = (j.corpo || []).map(linha).join("");
    }
    return '<div class="dl' + (j.tipo === "explorer" ? " dl-exp" : "") + '" style="' + estilo + '"><div class="dl-tit"><span>' + esc(j.titulo) + '</span><span>✕</span></div>' + abas +
      '<div class="dl-corpo">' + corpo + (j.rodape ? '<div class="dl-rod">' + esc(j.rodape) + "</div>" : "") + (botoes ? '<div class="dl-bots">' + botoes + "</div>" : "") + "</div></div>";
  }

  function render(modulo, tela) {
    var m = MODULOS[modulo];
    tela = tela || {};
    var menus = m.menus.map(function (x) { return '<span class="' + (x === tela.menu ? "ativo" : "") + '"><u>' + x.charAt(0) + "</u>" + x.slice(1) + "</span>"; }).join("");
    var icones = m.icones.map(function (k) { return "<i>" + s(I[k]) + "</i>"; }).join("");
    var lateral = LATERAL.map(s).join("");
    var rodape = m.rodape.map(function (r, i) { return "<span>" + r + ' <i class="' + (i === 3 || i === 1 ? "on" : "") + '"></i><i></i></span>'; }).join("") + '<span class="ag">Agente <i class="on"></i></span>';
    var janelas = (tela.janelas || []).map(janela).join("") + cascataHtml(m, tela);
    return '' +
      '<div class="dom">' +
      '<div class="dom-titulo"><span class="ico" style="background:' + m.ico + ';box-shadow:0 0 6px ' + m.ico + '"></span>' + m.titulo + ' <em>· Versão 10.6A</em><span class="jan"><span>—</span><span>□</span><span>✕</span></span></div>' +
      '<div class="dom-topo"><div class="dom-logo">DOMÍNIO</div><div class="dom-nav"><div class="dom-menu">' + menus + '</div><div class="dom-icones">' + icones + '</div></div>' +
      '<div class="dom-user">GERENTE ✉<br>EMPRESA 0001' + (m.comp ? "<br>" + m.comp : "") + '</div></div>' +
      '<div class="dom-area"><div class="dom-lateral">' + lateral + '</div>' + janelas +
      '<div class="dom-clique"></div><svg class="dom-cursor" viewBox="0 0 20 28"><path d="M1 1 L1 22 L6.5 17 L10 26 L13.5 24.5 L10 16 L17 16 Z" fill="#fff" stroke="#0a0828" stroke-width="1.6" stroke-linejoin="round"/></svg></div>' +
      '<div class="dom-rodape">' + rodape + '</div>' +
      '</div>';
  }

  window.Dominio = { render: render, modulos: MODULOS, caminho: caminho };
})();
