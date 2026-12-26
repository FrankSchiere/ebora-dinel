/* Samen kijken (Frank 26-12-2026): klant en medewerker zien dezelfde stappen, gekoppeld met een Meekijk-ID van 4 cijfers.
   Doorgeefpunt: twee openbare MQTT-diensten tegelijk (valt er een uit, dan loopt het door). Pas verbinding na een klik; er gaan alleen
   keuzes uit de configurator overheen en er wordt niets bewaard (geen 'retain'). Iedereen kan meelezen of iets sturen: app.js
   accepteert daarom alleen waarden die in de configurator bestaan. Ander doorgeefpunt: alleen ADRESSEN (en zo nodig dit bestand) wijzigen. */
window.DINEL_KANAAL = function (nummer, opBericht, opStand) {
  "use strict";
  const ADRESSEN = ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"];
  const onderwerp = "cfgkijk/v1/dnl/" + nummer, enc = new TextEncoder(), dec = new TextDecoder(), open = new Set(), gezien = new Set();
  let gestopt = false;
  const tekst = (s) => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pakket = (soort, inhoud) => { let n = inhoud.length; const l = []; do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; l.push(d); } while (n); return new Uint8Array([soort, ...l, ...inhoud]); };
  const stand = () => { if (!gestopt) opStand(open.size > 0); };
  function verbind(adres, poging) {
    if (gestopt) return;
    let ws, klok = 0, laatst = Date.now(), buffer = new Uint8Array(0), klaar = false;
    const opnieuw = () => {
      if (klaar) return;
      klaar = true; clearInterval(klok);
      if (open.delete(ws)) { poging = 0; stand(); }
      if (!gestopt) setTimeout(() => verbind(adres, poging + 1), Math.min(15000, 1000 * Math.pow(2, poging)));
    };
    try { ws = new WebSocket(adres, "mqtt"); } catch (e) { return opnieuw(); }
    ws.binaryType = "arraybuffer";
    ws.onopen = () => { if (gestopt) return ws.close(); ws.send(pakket(0x10, [...tekst("MQTT"), 4, 2, 0, 30, ...tekst("k" + Math.random().toString(36).slice(2, 14))])); };
    ws.onclose = opnieuw;
    ws.onerror = () => { try { ws.close(); } catch (e) { /* al dicht */ } opnieuw(); };
    klok = setInterval(() => { if (gestopt || Date.now() - laatst > 40000) { ws.close(); return opnieuw(); } if (ws.readyState === 1) ws.send(new Uint8Array([0xc0, 0])); }, 12000);
    ws.onmessage = (ev) => {
      laatst = Date.now();
      const nieuw = new Uint8Array(ev.data), alles = new Uint8Array(buffer.length + nieuw.length);
      alles.set(buffer); alles.set(nieuw, buffer.length); buffer = alles;
      for (;;) {                       // een bericht kan in stukken komen, of met meer tegelijk
        let n = 0, p = 1, f = 1, b;
        do { if (p >= buffer.length) return; b = buffer[p++]; n += (b & 127) * f; f *= 128; } while (b & 128 && p < 5);
        if (n > 8000) return ws.close();
        if (buffer.length < p + n) return;
        const soort = buffer[0], inhoud = buffer.slice(p, p + n);
        buffer = buffer.slice(p + n);
        if (soort === 0x20) { if (inhoud[1]) return ws.close(); ws.send(pakket(0x82, [0, 1, ...tekst(onderwerp), 0])); }
        else if (soort === 0x90) { if (gestopt) return ws.close(); open.add(ws); stand(); }
        else if (soort >> 4 === 3) {
          let d;
          try { d = JSON.parse(dec.decode(inhoud.slice(2 + inhoud[0] * 256 + inhoud[1]))); } catch (e) { continue; }
          if (!d || typeof d !== "object" || typeof d.u !== "string" || gezien.has(d.u)) continue;      // zelfde bericht via de andere dienst
          gezien.add(d.u);
          if (gezien.size > 500) gezien.delete(gezien.values().next().value);
          if (!gestopt) opBericht(d);
        }
      }
    };
  }
  ADRESSEN.forEach((a) => verbind(a, 0));
  return {
    stuur(d) {
      const u = Math.random().toString(36).slice(2, 12);
      gezien.add(u);
      const p = pakket(0x30, [...tekst(onderwerp), ...enc.encode(JSON.stringify(Object.assign({ u }, d)))]);
      open.forEach((ws) => { if (ws.readyState === 1) ws.send(p); });
    },
    stop() { gestopt = true; open.forEach((ws) => { try { ws.send(new Uint8Array([0xe0, 0])); ws.close(); } catch (e) { /* al dicht */ } }); },
  };
};
