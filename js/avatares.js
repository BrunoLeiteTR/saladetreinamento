(function () {
  var SOBRANCELHAS = {
    feliz: '<path d="M70 80 Q80 73 90 79"/><path d="M110 79 Q120 73 130 80"/>',
    neutra: '<path d="M70 79 L90 78"/><path d="M110 78 L130 79"/>',
    confusa: '<path d="M70 83 L90 76"/><path d="M130 83 L110 76"/>',
    irritada: '<path d="M70 75 L91 82"/><path d="M130 75 L109 82"/>',
    surpresa: '<path d="M70 72 Q80 65 90 72"/><path d="M110 72 Q120 65 130 72"/>'
  };
  var BOCAS = {
    feliz: '<path d="M83 125 Q100 144 117 125 Q100 133 83 125 Z" fill="#7a1f2c" stroke="#7a1f2c" stroke-width="3" stroke-linejoin="round"/>',
    neutra: '<path d="M88 130 L112 130" fill="none" stroke="#9b2d3a" stroke-width="4" stroke-linecap="round"/>',
    confusa: '<path d="M85 131 Q92 124 100 131 Q108 138 115 131" fill="none" stroke="#9b2d3a" stroke-width="4" stroke-linecap="round"/>',
    irritada: '<path d="M86 135 Q100 124 114 135" fill="none" stroke="#9b2d3a" stroke-width="4" stroke-linecap="round"/>',
    surpresa: '<ellipse cx="100" cy="132" rx="7" ry="9" fill="#5a1a22"/>'
  };

  function cabeloAtras(a) {
    if (a.estilo === "longo") return '<path d="M42 122 Q40 50 100 42 Q160 50 158 122 L160 172 L40 172 Z" fill="' + a.cabelo + '"/>';
    if (a.estilo === "coque") return '<circle cx="100" cy="38" r="22" fill="' + a.cabelo + '"/><path d="M62 96 Q60 56 100 52 Q140 56 138 96 Z" fill="' + a.cabelo + '"/>';
    return '<path d="M60 100 Q58 54 100 50 Q142 54 140 100 Z" fill="' + a.cabelo + '"/>';
  }

  function cabeloFrente(a) {
    if (a.estilo === "longo") return '<path d="M58 92 Q60 52 100 50 Q142 52 142 92 Q128 66 100 70 Q78 70 58 92 Z" fill="' + a.cabeloFrente + '"/>';
    if (a.estilo === "coque") return '<path d="M60 88 Q62 54 100 52 Q140 54 140 88 Q132 66 104 64 Q86 64 78 70 Q68 76 60 88 Z" fill="' + a.cabeloFrente + '"/>';
    return '<path d="M60 86 Q62 50 100 48 Q140 50 140 86 Q136 70 124 66 Q100 58 78 66 Q64 72 60 86 Z" fill="' + a.cabeloFrente + '"/><rect x="58" y="80" width="6" height="22" rx="3" fill="' + a.cabeloFrente + '"/><rect x="136" y="80" width="6" height="22" rx="3" fill="' + a.cabeloFrente + '"/>';
  }

  function svg(a, humor, id) {
    humor = humor || "neutra";
    var u = id || ("a" + Math.random().toString(36).slice(2, 7));
    var grande = humor === "surpresa" ? 1.18 : 1;
    var olhos =
      '<ellipse cx="81" cy="96" rx="' + (7 * grande) + '" ry="' + (8 * grande) + '" fill="#fff"/>' +
      '<ellipse cx="119" cy="96" rx="' + (7 * grande) + '" ry="' + (8 * grande) + '" fill="#fff"/>' +
      '<g class="pupilas"><circle cx="82" cy="97" r="4.3" fill="#1a1030"/><circle cx="120" cy="97" r="4.3" fill="#1a1030"/>' +
      '<circle cx="83.5" cy="95.3" r="1.3" fill="#fff"/><circle cx="121.5" cy="95.3" r="1.3" fill="#fff"/></g>' +
      '<g class="palpebras"><ellipse cx="81" cy="96" rx="9" ry="10" fill="' + a.pele + '"/><ellipse cx="119" cy="96" rx="9" ry="10" fill="' + a.pele + '"/></g>';
    var oculos = a.oculos ? '<g fill="none" stroke="' + a.oculos + '" stroke-width="3"><rect x="67" y="84" width="28" height="23" rx="8"/><rect x="105" y="84" width="28" height="23" rx="8"/><path d="M95 93 L105 93"/></g>' : "";
    var barba = a.barba ? '<path d="M62 110 Q63 152 100 154 Q137 152 138 110 Q131 136 100 138 Q69 136 62 110 Z" fill="' + a.cabelo + '" opacity=".92"/><path d="M84 121 Q100 114 116 121 Q100 126 84 121 Z" fill="' + a.cabelo + '"/>' : "";
    var brinco = a.brinco ? '<circle cx="60" cy="114" r="3.5" fill="#ffe14d"/><circle cx="140" cy="114" r="3.5" fill="#ffe14d"/>' : "";
    var gola = a.gola ? '<path d="M82 150 L100 170 L94 150 Z M118 150 L100 170 L106 150 Z" fill="#e8ecff"/>' : '<circle cx="76" cy="170" r="3" fill="#fff" opacity=".75"/><circle cx="124" cy="170" r="3" fill="#fff" opacity=".75"/>';
    var bochecha = humor === "feliz" ? ".7" : ".4";
    return '' +
      '<svg class="av-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="f' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a.fundo[0] + '"/><stop offset="1" stop-color="' + a.fundo[1] + '"/></linearGradient>' +
      '<linearGradient id="r' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a.roupa[0] + '"/><stop offset="1" stop-color="' + a.roupa[1] + '"/></linearGradient></defs>' +
      '<rect width="200" height="200" fill="url(#f' + u + ')"/>' +
      '<g class="respira">' +
      cabeloAtras(a) +
      '<path d="M28 200 Q32 156 78 148 L122 148 Q168 156 172 200 Z" fill="url(#r' + u + ')"/>' + gola +
      '<rect x="88" y="132" width="24" height="22" rx="6" fill="' + a.sombra + '"/>' +
      '<g class="cabeca">' +
      '<ellipse cx="60" cy="102" rx="6" ry="10" fill="' + a.sombra + '"/><ellipse cx="140" cy="102" rx="6" ry="10" fill="' + a.sombra + '"/>' +
      '<ellipse cx="100" cy="98" rx="40" ry="48" fill="' + a.pele + '"/>' +
      cabeloFrente(a) + brinco +
      '<g fill="none" stroke="#2a1a10" stroke-width="4.5" stroke-linecap="round">' + SOBRANCELHAS[humor] + '</g>' +
      olhos + oculos +
      '<ellipse cx="72" cy="116" rx="7" ry="4" fill="#f08a8a" opacity="' + bochecha + '"/><ellipse cx="128" cy="116" rx="7" ry="4" fill="#f08a8a" opacity="' + bochecha + '"/>' +
      '<path d="M97 103 Q100 113 104 111" fill="none" stroke="' + a.sombra + '" stroke-width="3" stroke-linecap="round"/>' +
      barba +
      '<g class="boca-fechada">' + BOCAS[humor] + '</g>' +
      '<g class="boca-aberta"><ellipse cx="100" cy="131" rx="10" ry="7.5" fill="#5a1a22"/><path d="M92 126.5 Q100 124.5 108 126.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>' +
      '</g></g></svg>';
  }

  window.Avatares = { svg: svg };
})();
