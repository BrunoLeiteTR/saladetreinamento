(function () {
  var ctx = null;
  function lerBool(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v === "1"; } catch (e) { return d; } }
  function gravar(k, v) { try { localStorage.setItem(k, v ? "1" : "0"); } catch (e) {} }
  var mudo = lerBool("sala-mudo", false);
  var musicaLigada = lerBool("sala-musica", true);

  function garantir() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended" && !document.hidden) ctx.resume();
    return ctx;
  }

  function tom(freq, inicio, dur, tipo, vol) {
    var c = garantir();
    if (!c || mudo) return;
    var t0 = c.currentTime + inicio;
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = tipo || "square";
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function deslizar(f1, f2, inicio, dur, tipo, vol) {
    var c = garantir();
    if (!c || mudo) return;
    var t0 = c.currentTime + inicio;
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = tipo || "sawtooth";
    osc.frequency.setValueAtTime(f1, t0);
    osc.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(vol || 0.09, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  var TEMAS = {
    menu: { bpm: 84, ganho: 0.21, acordes: [[52, 55, 59, 64], [48, 52, 55, 60], [45, 48, 52, 57], [47, 51, 54, 59]], baixo: [40, 36, 33, 35] },
    insegura: { bpm: 88, ganho: 0.3, acordes: [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]], baixo: [45, 41, 36, 43] },
    comparador: { bpm: 106, ganho: 0.32, acordes: [[50, 53, 57, 62], [46, 50, 53, 58], [48, 52, 55, 60], [45, 49, 52, 57]], baixo: [38, 34, 36, 33] },
    apressada: { bpm: 146, ganho: 0.3, acordes: [[52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62], [47, 51, 54, 59]], baixo: [40, 36, 38, 35] },
    curioso: { bpm: 118, ganho: 0.3, acordes: [[55, 59, 62, 67], [52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62]], baixo: [43, 40, 36, 38] },
    relampago: { bpm: 168, ganho: 0.3, acordes: [[57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67], [52, 56, 59, 64]], baixo: [45, 41, 43, 40] },
    duvida: { bpm: 92, ganho: 0.32, acordes: [[57, 60, 64, 69], [58, 62, 65, 70], [57, 60, 64, 69], [56, 59, 64, 68]], baixo: [45, 46, 45, 44] },
    crise: { bpm: 132, ganho: 0.32, acordes: [[45, 48, 52, 57], [46, 49, 53, 58], [45, 48, 52, 57], [44, 47, 52, 56]], baixo: [33, 34, 33, 32] }
  };

  var ruidoBuf = new WeakMap();
  function bufferRuido(c) {
    var b = ruidoBuf.get(c);
    if (!b) {
      b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      var d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      ruidoBuf.set(c, b);
    }
    return b;
  }
  var impulsoBuf = new WeakMap();
  function impulso(c) {
    var b = impulsoBuf.get(c);
    if (!b) {
      var len = Math.floor(c.sampleRate * 1.8);
      b = c.createBuffer(2, len, c.sampleRate);
      for (var ch = 0; ch < 2; ch++) {
        var d = b.getChannelData(ch);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      impulsoBuf.set(c, b);
    }
    return b;
  }

  function sinte(c, bus, freq, t, dur, vol, o) {
    var f = c.createBiquadFilter();
    f.type = "lowpass";
    f.Q.value = o.q || 3;
    f.frequency.setValueAtTime(o.f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(80, o.f1), t + dur * (o.fdur || 0.8));
    var g = c.createGain();
    var atk = o.atk || 0.006;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + atk);
    if (o.sustenta) g.gain.setValueAtTime(vol, t + Math.max(atk, dur - (o.rel || 0.3)));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    f.connect(g);
    g.connect(bus);
    [-1, 1].forEach(function (lado) {
      var os = c.createOscillator();
      os.type = o.tipo || "sawtooth";
      os.frequency.setValueAtTime(freq, t);
      os.detune.value = lado * (o.det || 8);
      os.connect(f);
      os.start(t);
      os.stop(t + dur + 0.05);
    });
  }

  function nota(c, bus, tipo, freq, t, dur, vol) {
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  function bumbo(c, bus, t, vol) {
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.1);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + 0.25);
  }

  function ruido(c, bus, t, dur, vol, tipoFiltro, freqFiltro) {
    var s = c.createBufferSource();
    s.buffer = bufferRuido(c);
    var f = c.createBiquadFilter();
    f.type = tipoFiltro;
    f.frequency.value = freqFiltro;
    var g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(bus);
    s.start(t, Math.random());
    s.stop(t + dur + 0.02);
  }

  function sirene(c, bus, t, dur, vol) {
    var o = c.createOscillator();
    var f = c.createBiquadFilter();
    var g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(520, t);
    o.frequency.linearRampToValueAtTime(860, t + dur * 0.5);
    o.frequency.linearRampToValueAtTime(520, t + dur);
    f.type = "lowpass";
    f.frequency.value = 1800;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.05);
    g.gain.setValueAtTime(vol, t + dur - 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function criarBus(c, destino, tema) {
    var entrada = c.createGain();
    var filtro = c.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.value = 5200;
    var master = c.createGain();
    var atraso = c.createDelay(1.5);
    atraso.delayTime.value = (60 / TEMAS[tema].bpm) * 0.75;
    var realim = c.createGain();
    realim.gain.value = 0.3;
    var wetAtraso = c.createGain();
    wetAtraso.gain.value = 0.26;
    var conv = c.createConvolver();
    conv.buffer = impulso(c);
    var wetConv = c.createGain();
    wetConv.gain.value = 0.3;
    entrada.connect(filtro);
    filtro.connect(master);
    filtro.connect(atraso);
    atraso.connect(realim);
    realim.connect(atraso);
    atraso.connect(wetAtraso);
    wetAtraso.connect(master);
    filtro.connect(conv);
    conv.connect(wetConv);
    wetConv.connect(master);
    master.connect(destino);
    return { entrada: entrada, filtro: filtro, gain: master, nos: [entrada, filtro, master, atraso, realim, wetAtraso, conv, wetConv] };
  }

  function agendarPasso(c, bus, tema, passo, t, dp) {
    var T = TEMAS[tema];
    var G = T.ganho;
    var s = passo % 16;
    var compasso = Math.floor(passo / 16) % 4;
    var acorde = T.acordes[compasso];
    var raiz = T.baixo[compasso];
    var b = bus.entrada;
    var barra = dp * 16;

    if (tema === "menu") {
      if (s === 0) {
        [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.05 * G, { f0: 700, f1: 1500, fdur: 1, q: 1, atk: 0.9, rel: 0.8, sustenta: true, det: 9 }); });
        sinte(c, b, hz(raiz), t, barra, 0.17 * G, { f0: 260, f1: 200, q: 1, atk: 0.05, rel: 0.6, sustenta: true, det: 5 });
        bumbo(c, b, t, 0.16 * G);
      }
      if (s % 2 === 0) {
        var idx = [0, 1, 2, 3, 2, 1, 3, 2][s / 2];
        sinte(c, b, hz(acorde[idx] + 12), t, dp * 3.2, (s % 8 === 0 ? 0.095 : 0.07) * G, { f0: 2600, f1: 520, fdur: 0.7, q: 5, det: 7 });
      }
    } else if (tema === "insegura") {
      if (s === 0) {
        [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.045 * G, { f0: 600, f1: 1300, fdur: 1, q: 1, atk: 0.8, rel: 0.8, sustenta: true, det: 7 }); });
        sinte(c, b, hz(raiz), t, barra, 0.2 * G, { tipo: "triangle", f0: 420, f1: 300, q: 1, atk: 0.04, rel: 0.6, sustenta: true, det: 3 });
        bumbo(c, b, t, 0.22 * G);
      }
      if (s === 10) bumbo(c, b, t, 0.14 * G);
      if (s % 2 === 0) {
        var i2 = [0, 2, 1, 3, 2, 1, 3, 2][s / 2];
        sinte(c, b, hz(acorde[i2] + 12), t, dp * 3, 0.07 * G, { tipo: "triangle", f0: 1900, f1: 500, fdur: 0.7, q: 2, det: 5 });
      }
      if (s === 4 || s === 12) ruido(c, b, t, 0.08, 0.08 * G, "bandpass", 1300);
      if (s % 4 === 2) ruido(c, b, t, 0.03, 0.02 * G, "highpass", 8000);
      if (compasso % 2 === 1 && s === 8) nota(c, b, "sine", hz(acorde[3] + 24), t, dp * 6, 0.04 * G);
    } else if (tema === "comparador") {
      if (s === 0) [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.03 * G, { f0: 900, f1: 1700, fdur: 1, q: 1, atk: 0.12, rel: 0.4, sustenta: true, det: 10 }); });
      if ([0, 3, 6, 8, 11, 14].indexOf(s) >= 0) sinte(c, b, hz(raiz + (s === 6 || s === 14 ? 12 : 0)), t, dp * 1.6, 0.24 * G, { f0: 620, f1: 160, fdur: 0.6, q: 7, atk: 0.004, det: 4 });
      var chamada = compasso % 2 === 0 ? { 0: 3, 2: 2, 4: 1, 6: 2, 10: 0 } : { 0: 0, 3: 1, 6: 2, 8: 1 };
      if (chamada[s] !== undefined) sinte(c, b, hz(acorde[chamada[s]] + (compasso % 2 === 0 ? 24 : 12)), t, dp * 1.8, 0.06 * G, { tipo: "square", f0: 2600, f1: 900, fdur: 0.6, q: 3, det: 6 });
      if (s % 4 === 0) bumbo(c, b, t, (s % 8 === 0 ? 0.34 : 0.26) * G);
      if (s === 4 || s === 12) { ruido(c, b, t, 0.18, 0.16 * G, "bandpass", 1800); nota(c, b, "triangle", 190, t, 0.12, 0.09 * G); }
      if (s % 2 === 0) ruido(c, b, t, 0.04, 0.03 * G, "highpass", 8000);
    } else if (tema === "apressada") {
      sinte(c, b, hz(raiz + (s % 4 === 2 ? 12 : 0)), t, dp * 0.9, 0.17 * G, { f0: 900, f1: 200, fdur: 0.6, q: 6, atk: 0.003, det: 3 });
      sinte(c, b, hz(acorde[s % 4] + (s >= 8 ? 24 : 12)), t, dp * 0.9, 0.04 * G, { f0: 3500, f1: 800, fdur: 0.5, q: 4, det: 6 });
      if (s === 0) [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.025 * G, { f0: 900, f1: 1600, fdur: 1, q: 1, atk: 0.1, rel: 0.3, sustenta: true, det: 9 }); });
      if (s % 4 === 0) bumbo(c, b, t, 0.32 * G);
      if (s === 4 || s === 12) ruido(c, b, t, 0.14, 0.14 * G, "bandpass", 1900);
      ruido(c, b, t, 0.025, (s % 2 ? 0.015 : 0.03) * G, "highpass", 8500);
      if (s % 4 === 0) nota(c, b, "square", s % 8 === 0 ? 2600 : 2000, t, 0.014, 0.025 * G);
    } else if (tema === "curioso") {
      if ([0, 6, 8, 14].indexOf(s) >= 0) sinte(c, b, hz(raiz + (s === 6 || s === 14 ? 12 : 0)), t, dp * 1.4, 0.22 * G, { tipo: "square", f0: 700, f1: 180, fdur: 0.5, q: 5, atk: 0.003, det: 3 });
      var mel = compasso % 2 === 0 ? { 0: 0, 2: 2, 3: 1, 5: 3, 8: 2, 10: 1, 11: 2, 13: 0 } : { 0: 3, 2: 2, 4: 1, 7: 2, 8: 0, 12: 1, 14: 2 };
      if (mel[s] !== undefined) sinte(c, b, hz(acorde[mel[s]] + 12), t, dp * 1.1, 0.075 * G, { tipo: "square", f0: 3200, f1: 900, fdur: 0.4, q: 3, det: 4 });
      if (s === 0) [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.022 * G, { f0: 800, f1: 1500, fdur: 1, q: 1, atk: 0.2, rel: 0.4, sustenta: true, det: 8 }); });
      if (s % 8 === 0) bumbo(c, b, t, 0.3 * G);
      if (s === 4 || s === 12) ruido(c, b, t, 0.1, 0.13 * G, "bandpass", 2200);
      if (s === 2 || s === 10 || s === 15) nota(c, b, "triangle", s === 15 ? 1760 : 1320, t, 0.05, 0.05 * G);
      if (s % 2 === 0) ruido(c, b, t, 0.03, 0.02 * G, "highpass", 8000);
    } else if (tema === "relampago") {
      sinte(c, b, hz(raiz + (s % 2 === 1 ? 12 : 0)), t, dp * 0.8, 0.16 * G, { f0: 1100, f1: 220, fdur: 0.5, q: 7, atk: 0.002, det: 3 });
      var arp = [0, 1, 2, 3, 2, 1, 2, 3][s % 8];
      sinte(c, b, hz(acorde[arp] + (s >= 8 ? 24 : 12)), t, dp * 0.85, 0.055 * G, { tipo: "square", f0: 4200, f1: 1200, fdur: 0.4, q: 4, det: 5 });
      if (s % 4 === 0) bumbo(c, b, t, 0.36 * G);
      if (s === 4 || s === 12) ruido(c, b, t, 0.12, 0.16 * G, "bandpass", 2000);
      ruido(c, b, t, 0.02, (s % 2 ? 0.02 : 0.035) * G, "highpass", 9000);
      if (s === 0 && compasso === 3) deslizar(300, 1800, 0, 0.4, "sawtooth", 0.012);
    } else if (tema === "duvida") {
      if (s === 0) {
        [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k]), t, barra * 1.02, 0.04 * G, { f0: 500, f1: 900, fdur: 1, q: 1, atk: 0.6, rel: 0.7, sustenta: true, det: 12 }); });
        sinte(c, b, hz(raiz - 12), t, barra, 0.2 * G, { tipo: "triangle", f0: 300, f1: 220, q: 1, atk: 0.05, rel: 0.5, sustenta: true, det: 2 });
      }
      if ([0, 3, 6, 8, 11].indexOf(s) >= 0) sinte(c, b, hz(acorde[[0, 2, 1, 3, 2][[0, 3, 6, 8, 11].indexOf(s)]] + 12), t, dp * 1.6, 0.07 * G, { tipo: "triangle", f0: 2400, f1: 600, fdur: 0.4, q: 3, det: 3 });
      if (s % 4 === 0) nota(c, b, "square", s % 8 === 0 ? 1900 : 1500, t, 0.012, 0.03 * G);
      if (s === 8) bumbo(c, b, t, 0.18 * G);
      if (s === 14 && compasso % 2 === 1) { nota(c, b, "sine", hz(acorde[3] + 24), t, dp * 2, 0.05 * G); nota(c, b, "sine", hz(acorde[3] + 26), t + dp * 1.5, dp * 3, 0.05 * G); }
    } else if (tema === "crise") {
      if (s % 2 === 0) sinte(c, b, hz(raiz + (s % 8 === 6 ? 12 : 0)), t, dp * 1.5, 0.24 * G, { f0: 520, f1: 140, fdur: 0.6, q: 8, atk: 0.003, det: 5 });
      if (s === 0) [0, 1, 2].forEach(function (k) { sinte(c, b, hz(acorde[k] + 12), t, barra * 1.02, 0.035 * G, { f0: 700, f1: 2000, fdur: 1, q: 2, atk: 0.3, rel: 0.4, sustenta: true, det: 14 }); });
      if (s % 4 === 0) bumbo(c, b, t, 0.4 * G);
      if (s === 4 || s === 12) ruido(c, b, t, 0.2, 0.2 * G, "bandpass", 1500);
      if (s % 2 === 1) ruido(c, b, t, 0.03, 0.03 * G, "highpass", 7000);
      if (s === 0 || s === 8) nota(c, b, "square", hz(acorde[3] + 24), t, dp * 2, 0.04 * G);
    }

    if (M.crise && s % 8 === 0) sirene(c, b, t, dp * 7, 0.05 * G);
  }

  var M = { tema: null, pedido: null, bus: null, passo: 0, proximo: 0, timer: null, crise: false, humor: 1, volume: 0.4 };

  function duracaoPasso(tema) {
    var bpm = TEMAS[tema].bpm * (M.crise ? 1.08 : 1);
    return 60 / bpm / 4;
  }

  function tique() {
    if (!ctx || !M.bus || !M.tema || ctx.state !== "running") return;
    while (M.proximo < ctx.currentTime + 0.3) {
      var dp = duracaoPasso(M.tema);
      agendarPasso(ctx, M.bus, M.tema, M.passo, M.proximo, dp);
      M.proximo += dp;
      M.passo++;
    }
  }

  function aplicarFiltro() {
    if (!M.bus || !ctx) return;
    var alvo = M.crise ? 2400 : 1100 + M.humor * 4300;
    M.bus.filtro.frequency.setTargetAtTime(alvo, ctx.currentTime, 0.5);
  }

  function pararMusica() {
    if (M.timer) { clearInterval(M.timer); M.timer = null; }
    if (M.bus && ctx) {
      var antigo = M.bus;
      var agora = ctx.currentTime;
      antigo.gain.gain.cancelScheduledValues(agora);
      antigo.gain.gain.setValueAtTime(antigo.gain.gain.value, agora);
      antigo.gain.gain.linearRampToValueAtTime(0.0001, agora + 0.5);
      setTimeout(function () { antigo.nos.forEach(function (n) { try { n.disconnect(); } catch (e) {} }); }, 1000);
    }
    M.bus = null;
    M.tema = null;
  }

  function iniciarMusica(tema) {
    var c = ctx;
    if (!c || !musicaLigada) return;
    pararMusica();
    M.bus = criarBus(c, c.destination, tema);
    M.bus.gain.gain.setValueAtTime(0.0001, c.currentTime);
    M.bus.gain.gain.linearRampToValueAtTime(M.volume, c.currentTime + 0.8);
    M.tema = tema;
    M.passo = 0;
    M.proximo = c.currentTime + 0.06;
    M.timer = setInterval(tique, 40);
    aplicarFiltro();
    tique();
  }

  function aplicarTema() {
    if (!ctx || ctx.state !== "running") return;
    if (!musicaLigada) { pararMusica(); return; }
    if (M.pedido && M.pedido !== M.tema) iniciarMusica(M.pedido);
  }

  var amb = { src: null, gain: null, ligado: false };
  function ligarAmbiente() {
    var c = garantir();
    if (!c || amb.src || mudo) return;
    var s = c.createBufferSource();
    s.buffer = bufferRuido(c);
    s.loop = true;
    var f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 380;
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.linearRampToValueAtTime(0.05, c.currentTime + 1.2);
    s.connect(f); f.connect(g); g.connect(c.destination);
    s.start();
    amb.src = s; amb.gain = g;
  }
  function desligarAmbiente() {
    if (!amb.src || !ctx) return;
    var s = amb.src, g = amb.gain;
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    setTimeout(function () { try { s.stop(); } catch (e) {} }, 800);
    amb.src = null; amb.gain = null;
  }

  var VOZES = {
    insegura: { tipo: "sine", min: 380, max: 470, dur: 0.06, vol: 0.05, f: 2200 },
    comparador: { tipo: "square", min: 150, max: 205, dur: 0.055, vol: 0.03, f: 1300 },
    apressada: { tipo: "triangle", min: 470, max: 600, dur: 0.035, vol: 0.05, f: 3000 },
    curioso: { tipo: "sine", min: 290, max: 420, dur: 0.05, vol: 0.055, f: 2600 },
    tecnico: { tipo: "triangle", min: 260, max: 320, dur: 0.045, vol: 0.035, f: 1800 }
  };

  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume().then(aplicarTema);
  });

  window.SalaAudio = {
    destravar: function () {
      var c = garantir();
      if (c && c.state !== "running") c.resume().then(aplicarTema);
      else aplicarTema();
    },
    estaMudo: function () { return mudo; },
    alternarMudo: function () {
      mudo = !mudo;
      gravar("sala-mudo", mudo);
      if (mudo) desligarAmbiente(); else if (amb.ligado) ligarAmbiente();
      if (!mudo) this.clique();
      return mudo;
    },
    musicaLigada: function () { return musicaLigada; },
    alternarMusica: function () {
      musicaLigada = !musicaLigada;
      gravar("sala-musica", musicaLigada);
      garantir();
      if (musicaLigada) aplicarTema(); else pararMusica();
      return musicaLigada;
    },
    tema: function (nome) { M.pedido = nome; aplicarTema(); },
    crise: function (sim) { M.crise = !!sim; aplicarFiltro(); },
    humor: function (h) { M.humor = Math.max(0, Math.min(1, h)); aplicarFiltro(); },
    ambiente: function (sim) { amb.ligado = !!sim; if (sim) ligarAmbiente(); else desligarAmbiente(); },
    voz: function (perfil) {
      var v = VOZES[perfil] || VOZES.tecnico;
      var c = garantir();
      if (!c || mudo) return;
      var t = c.currentTime;
      var o = c.createOscillator();
      var f = c.createBiquadFilter();
      var g = c.createGain();
      o.type = v.tipo;
      o.frequency.setValueAtTime(v.min + Math.random() * (v.max - v.min), t);
      f.type = "lowpass";
      f.frequency.value = v.f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v.vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + v.dur);
      o.connect(f); f.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + v.dur + 0.02);
    },
    clique: function () { tom(660, 0, 0.06, "square", 0.05); },
    marcar: function () { tom(880, 0, 0.05, "square", 0.05); tom(1320, 0.05, 0.06, "square", 0.04); },
    desmarcar: function () { tom(520, 0, 0.06, "square", 0.04); },
    ping: function () { tom(1568, 0, 0.09, "sine", 0.06); tom(2093, 0.07, 0.14, "sine", 0.05); },
    chamando: function () {
      [0, 1.2].forEach(function (t0) {
        tom(784, t0, 0.18, "sine", 0.07); tom(988, t0 + 0.2, 0.18, "sine", 0.07);
        tom(784, t0 + 0.4, 0.18, "sine", 0.07); tom(988, t0 + 0.6, 0.22, "sine", 0.07);
      });
    },
    entrou: function () { tom(523, 0, 0.12, "triangle", 0.08); tom(784, 0.1, 0.12, "triangle", 0.08); tom(1047, 0.2, 0.25, "triangle", 0.08); },
    iniciar: function () { tom(392, 0, 0.1, "square", 0.07); tom(523, 0.1, 0.1, "square", 0.07); tom(784, 0.2, 0.18, "square", 0.07); },
    bom: function (combo) {
      var base = 523 + Math.min(combo || 0, 6) * 40;
      tom(base, 0, 0.1, "square", 0.08); tom(base * 1.25, 0.09, 0.1, "square", 0.08); tom(base * 1.5, 0.18, 0.22, "square", 0.08);
    },
    ok: function () { tom(440, 0, 0.12, "triangle", 0.08); tom(494, 0.12, 0.18, "triangle", 0.08); },
    armadilha: function () { deslizar(300, 110, 0, 0.35, "sawtooth", 0.1); },
    tempoEsgotado: function () { deslizar(420, 160, 0, 0.18, "sawtooth", 0.08); deslizar(320, 90, 0.2, 0.3, "sawtooth", 0.08); },
    tique: function () { tom(880, 0, 0.04, "triangle", 0.06); },
    alarme: function () {
      deslizar(600, 900, 0, 0.25, "square", 0.05); deslizar(900, 600, 0.25, 0.25, "square", 0.05);
      deslizar(600, 900, 0.5, 0.25, "square", 0.05); deslizar(900, 600, 0.75, 0.3, "square", 0.05);
    },
    evitada: function () { [659, 784, 988, 1319].forEach(function (f, i) { tom(f, i * 0.09, 0.14, "square", 0.06); }); },
    sobe: function () { tom(988, 0, 0.05, "square", 0.035); tom(1319, 0.05, 0.07, "square", 0.035); },
    desce: function () { tom(330, 0, 0.07, "square", 0.04); tom(262, 0.06, 0.09, "square", 0.04); },
    vitoria: function () { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { tom(f, i * 0.12, 0.16, "square", 0.07); }); },
    fimFraco: function () { tom(392, 0, 0.18, "triangle", 0.08); tom(330, 0.2, 0.18, "triangle", 0.08); tom(262, 0.4, 0.3, "triangle", 0.08); },
    saiu: function () { tom(784, 0, 0.12, "triangle", 0.07); tom(523, 0.12, 0.2, "triangle", 0.07); },
    momento: function (tipo) {
      if (tipo === "relampago") {
        [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { tom(f, i * 0.05, 0.07, "square", 0.06); });
        deslizar(180, 2600, 0.3, 0.35, "sawtooth", 0.05);
        tom(2093, 0.66, 0.2, "square", 0.05);
      } else if (tipo === "duvida") {
        tom(440, 0, 0.16, "sine", 0.08);
        deslizar(520, 760, 0.18, 0.32, "sine", 0.07);
        tom(1319, 0.55, 0.3, "sine", 0.04);
      } else if (tipo === "crise") {
        this.alarme();
        deslizar(900, 120, 1.05, 0.5, "sawtooth", 0.06);
      } else {
        [523, 659, 784].forEach(function (f, i) { tom(f, i * 0.1, 0.22, "triangle", 0.08); });
        tom(1568, 0.32, 0.25, "sine", 0.04);
      }
    },
    relBom: function (combo) { var b = 880 + Math.min(combo || 0, 8) * 60; tom(b, 0, 0.06, "square", 0.06); tom(b * 1.5, 0.05, 0.1, "square", 0.06); },
    relErro: function () { tom(200, 0, 0.14, "square", 0.07); tom(150, 0.12, 0.2, "square", 0.07); }
  };
})();
