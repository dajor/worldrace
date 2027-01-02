// @ts-nocheck
import voiceDeSprite from '../data/voiceDeSprite.json';

const LANGS = {
  de: { label: 'Deutsch', bcp: 'de-DE', prefix: 'de' },
  fr: { label: 'Français', bcp: 'fr-FR', prefix: 'fr' },
  it: { label: 'Italiano', bcp: 'it-IT', prefix: 'it' },
  es: { label: 'Español', bcp: 'es-ES', prefix: 'es' },
  en: { label: 'English', bcp: 'en-GB', prefix: 'en' },
};

const ORDER = ['de', 'fr', 'it', 'es', 'en'];

// Non-corner phrases (exact base keys from audio voice manifest and common call keys)
const PHRASES = {
  caution: ['Vorsicht', 'Attention', 'Precaución', 'Attenzione'],
  doublecaution: ['Doppelte Vorsicht', 'Double attention', 'Doble precaución', 'Doppia attenzione'],
  triplecaution: ['Dreifache Vorsicht', 'Triple attention', 'Triple precaución', 'Tripla attenzione'],
  dontcut: ['nicht schneiden', 'ne pas couper', 'no cortar', 'non tagliare'],
  cut: ['schneiden', 'couper', 'cortar', 'tagliare'],
  long: ['lang', 'longue', 'larga', 'lunga'],
  verylong: ['sehr lang', 'très longue', 'muy larga', 'molto lunga'],
  short: ['kurz', 'courte', 'corta', 'corta'],
  tightens: ['zieht zu', 'se resserre', 'se cierra', 'stringe'],
  opens: ['öffnet', 's’ouvre', 'se abre', 'si apre'],
  overcrest: ['über den Kamm', 'sur la crête', 'sobre la cresta', 'sul crinale'],
  flatovercrest: ['Vollgas über den Kamm', 'plein sur la crête', 'a fondo sobre la cresta', 'a tavoletta sul crinale'],
  flat: ['Vollgas', 'à fond', 'a fondo', 'a tavoletta'],
  unseen: ['ungefähr', 'non vue', 'no vista', 'non vista'],
  'over finish': ['über das Ziel', 'après l’arrivée', 'sobre meta', 'dopo il traguardo'],
  overfinish: ['über das Ziel', 'après l’arrivée', 'sobre meta', 'dopo il traguardo'],
  slippery: ['rutschig', 'glissant', 'resbaladizo', 'scivoloso'],
  loosegravel: ['loser Schotter', 'gravier meuble', 'grava suelta', 'ghiaia smossa'],
  ice: ['Eis', 'verglas', 'hielo', 'ghiaccio'],
  snow: ['Schnee', 'neige', 'nieve', 'neve'],
  ruts: ['Spurrillen', 'ornières', 'rodadas', 'solchi'],
  bumps: ['Buckel', 'bosses', 'baches', 'dossi'],
  jump: ['Sprung', 'saut', 'salto', 'salto'],
  bigjump: ['großer Sprung', 'grand saut', 'gran salto', 'grande salto'],
  jumpmaybe: ['kleiner Sprung', 'petit saut', 'posible salto', 'forse salto'],
  bridge: ['Brücke', 'pont', 'puente', 'ponte'],
  crest: ['Kuppe', 'crête', 'cresta', 'cresta'],
  dip: ['Senke', 'creux', 'hundimiento', 'buca'],
  downhill: ['bergab', 'descente', 'bajada', 'discesa'],
  uphill: ['bergauf', 'montée', 'subida', 'salita'],
  water: ['Wasser', 'eau', 'agua', 'acqua'],
  watersplash: ['Wasserdurchfahrt', 'gué', 'charco', 'guado'],
  chicane: ['Schikane', 'chicane', 'chicana', 'chicane'],
  junction: ['Kreuzung', 'croisement', 'cruce', 'incrocio'],
  gate: ['Tor', 'portail', 'puerta', 'cancello'],
  narrows: ['eng wird’s', 'se rétrécit', 'se estrecha', 'si stringe'],
  tunnel: ['Tunnel', 'tunnel', 'túnel', 'galleria'],
  logs: ['Stämme am Weg', 'bûches', 'troncos', 'tronchi'],
  rocks: ['Steine', 'cailloux', 'piedras', 'pietre'],
  trees: ['Bäume', 'arbres', 'árboles', 'alberi'],
  asphalt: ['Asphalt', 'asphalte', 'asfalto', 'asfalto'],
  keepmiddle: ['Mitte halten', 'rester au milieu', 'mantener centro', 'tieni il centro'],
  keepleft: ['links halten', 'rester à gauche', 'mantener izquierda', 'tieni sinistra'],
  keepright: ['rechts halten', 'rester à droite', 'mantener derecha', 'tieni destra'],
  brake: ['bremsen', 'freine', 'frena', 'frena'],
  brakes: ['Bremsen', 'freins', 'frenos', 'freni'],
  slow: ['langsam', 'ralentis', 'despacio', 'rallenta'],
  slowdown: ['langsamer', 'ralentis', 'más despacio', 'più piano'],
  straight: ['Gerade', 'ligne droite', 'recta', 'rettilineo'],
  'into': ['in', 'dans', 'en', 'in'],
  'and': ['und', 'et', 'y', 'e'],
  // Countdown & race events
  ready: ['bereit', 'prêt', 'preparados', 'pronti'],
  go: ['Los!', 'Partez!', 'Sal!', 'Via!'],
  gogogo: ['Los, los, los!', 'Allez, allez!', 'Vamos, vamos!', 'Dai, dai, dai!'],
  finish: ['Ziel', 'Arrivée', 'Meta', 'Traguardo'],
  finishbest: ['Ziel, Bestzeit!', 'Arrivée, meilleur temps!', 'Meta, ¡mejor tiempo!', 'Traguardo, miglior tempo!'],
  evensplit: ['Zeit wie Referenz', 'temps égal', 'tiempo igual', 'tempo uguale'],
  wrongway: ['Falsche Richtung!', 'Mauvais sens!', 'Dirección equivocada!', 'Senso sbagliato!'],
  falsestart: ['Fehlstart!', 'Départ anticipé!', 'Salida falsa!', 'Partenza anticipata!'],
  reset: ['Zurück auf die Strecke', 'retour en piste', 'vuelta a pista', 'torna in pista'],
  missed: ['Kontrolle verpasst', 'contrôle manqué', 'control perdido', 'controllo mancato'],
  stalled: ['Motor abgestallt', 'moteur calé', 'motor parado', 'motore spento'],
  stuck: ['festgefahren', 'bloqué', 'atascado', 'bloccato'],
  puncture: ['Reifenpanne', 'crevaison', 'pinchazo', 'foratura'],
  damage: ['Schaden', 'dégâts', 'daños', 'danni'],
  crash: ['Unfall', 'accrochage', 'choque', 'incidente'],
  rolling: ['überschlagen', ' tonneaux', 'vuelco', 'ribaltamento'],
  roll: ['Rolle', ' tonneau', 'vuelco', 'capottamento'],
  lights: ['Licht an', 'phares', 'luces', 'fari'],
};

const EVENT_STEMS = {
  battery: ['Batterie schwach', 'batterie faible', 'batería baja', 'batteria scarica'],
  bent: ['Fahrwerk verbogen', 'train voilé', 'tren torcido', 'treno storto'],
  boil: ['Motor überhitzt', 'moteur chauffe', 'motor caliente', 'motore surriscaldato'],
  bonnet: ['Haube offen', 'capot ouvert', 'capó abierto', 'cofano aperto'],
  brakes: ['Bremsen schwach', 'freins faibles', 'frenos flojos', 'freni deboli'],
  damage: ['Schaden am Auto', 'dégâts', 'daños', 'danni'],
  dead: ['Antrieb defekt', 'transmission HS', 'transmisión rota', 'trasmissione rotta'],
  dry: ['Trockene Bedingung', 'surface sèche', 'seco', 'asciutto'],
  encourage: ['Weiter so, gut gemacht!', 'Continue comme ça!', '¡Sigue así!', 'Continua così!'],
  finishbad: ['Hartes Ende, wir schaffen es.', 'Arrivée difficile.', 'Meta dura.', 'Traguardo duro.'],
  finishgood: ['Stark gefahren!', 'Belle course!', '¡Gran carrera!', 'Bella gara!'],
  fuel: ['Benzin wird knapp', 'carburant bas', 'combustible bajo', 'carburante basso'],
  goodsplit: ['Gute Zwischenzeit!', 'Bon intermédiaire!', 'Buen parcial!', 'Buon parziale!'],
  hit: ['Kollision!', 'impact!', 'choque!', 'urto!'],
  hot: ['Bremsen heiß', 'freins chauds', 'frenos calientes', 'freni caldi'],
  huge: ['Riesiger Schaden', 'gros dégâts', 'daños enormes', 'danni enormi'],
  knock: ['Schlägt an', 'cogne', 'golpea', 'batte'],
  landing: ['Harte Landung', 'atterrissage dur', 'aterrizaje duro', 'atterraggio duro'],
  lastkm: ['Letzter Kilometer!', 'Dernier kilomètre!', 'Último kilómetro!', 'Ultimo chilometro!'],
  lost: ['Wir verlieren Zeit', 'on perd du temps', 'perdemos tiempo', 'perdiamo tempo'],
  offroad: ['Neben der Strecke', 'hors piste', 'fuera de pista', 'fuori pista'],
  oil: ['Öl auf der Straße', 'huile sur la piste', 'aceite en pista', 'olio in pista'],
  parked: ['Auto parkt im Weg', 'voiture garée', 'coche aparcado', 'auto parcheggiata'],
  puncture: ['Reifenplatt', 'pneu crevé', 'pinchazo', 'ruota a terra'],
  roll: ['überschlagen', ' tonneau', 'vuelco', 'capottamento'],
  running: ['Weiterfahren, läuft!', 'Ça roule!', 'Seguimos!', 'Andiamo!'],
  slowsplit: ['Zu langsam', 'trop lent', 'demasiado lento', 'troppo lento'],
  smallhit: ['Kleiner Kontakt', 'petit contact', 'toque pequeño', 'piccolo tocco'],
  spin: ['Gedreht', 'tête-à-queue', 'giro', 'testacoda'],
  stuck: ['Festgefahren!', 'Bloqué!', 'Atascados!', 'Bloccati!'],
};

const DIR_WORD = {
  left: ['links', 'gauche', 'izquierda', 'sinistra'],
  right: ['rechts', 'droite', 'derecha', 'destra'],
};

function langIdx(lang) {
  return lang === 'fr' ? 1 : lang === 'es' ? 2 : lang === 'it' ? 3 : 0;
}

function normWord(w) {
  return String(w || '').toLowerCase().replace(/[_~]/g, ' ').replace(/\d+$/, (m) => (m && /c\d+/.test(w) ? m : m));
}

function flattenTokens(input) {
  const arr = Array.isArray(input) ? input : String(input == null ? '' : input).split(/\s+/);
  const out = [];
  for (const part of arr) {
    const clean = String(part || '').toLowerCase().replace(/[_]/g, ' ').replace(/~.*$/g, '').trim();
    if (!clean) continue;
    for (const w of clean.split(/\s+/)) if (w) out.push(w);
  }
  return out;
}

function isCornerChunk(tokens) {
  return tokens.some((w) => w === 'left' || w === 'right' || w === 'hairpin' || w === 'square');
}

function translateCornerChunk(tokens, lang) {
  const li = langIdx(lang);
  let dist = null, dir = null, kind = null, sev = null;
  const mods = [];
  for (let i = 0; i < tokens.length; i++) {
    const w = tokens[i], next = tokens[i + 1];
    if (/^d\d+$/.test(w)) { dist = +w.slice(1); continue; }
    if (/^\d+$/.test(w) && (tokens[i - 1] === 'tightens' || tokens[i - 1] === 'opens')) continue;
    if (w === 'left' || w === 'right') { dir = dir || w; continue; }
    if (w === 'hairpin') { kind = 'hairpin'; continue; }
    if (w === 'square') { kind = 'square'; continue; }
    if (/^[1-6]$/.test(w) && sev == null && (dir || kind)) { sev = w; continue; }
    if (w === 'verylong') { mods.push('verylong'); continue; }
    if (w === 'very' && next === 'long') { mods.push('verylong'); i++; continue; }
    if (w === 'tightens' || w === 'opens') {
      let m = w;
      if (next && /^\d$/.test(next)) { m += ':' + next; i++; }
      mods.push(m);
      continue;
    }
    if (w === 'to' || w === 'into' || w === 'and' || w === 'over') {
      if (w === 'over' && next === 'crest') { mods.push('overcrest'); i++; }
      continue;
    }
    if (w === 'dont' && next === 'cut') { mods.push('dontcut'); i++; continue; }
    if (w === 'flat' && next === 'out') { mods.push('flat'); i++; continue; }
    if (w === 'crest') { mods.push('overcrest'); continue; }
    mods.push(w);
  }

  const units = lang === 'de' ? 'Meter' : lang === 'fr' ? 'mètres' : lang === 'es' ? 'metros' : 'metri';
  const prefix = dist != null ? `${dist} ${units} ` : '';

  let head = '';
  if (lang === 'de') {
    if (kind === 'hairpin') head = `${DIR_WORD[dir || 'left'][li] || 'links'} Haarnadel`;
    else if (kind === 'square') head = `${DIR_WORD[dir || 'left'][li] || 'links'} Quadrat`;
    else head = `${DIR_WORD[dir || 'left'][li] || 'links'} ${sev || '3'}`;
  } else if (lang === 'fr') {
    if (kind === 'hairpin') head = `épingle à ${dir === 'right' ? 'droite' : 'gauche'}`;
    else if (kind === 'square') head = `${dir === 'right' ? 'droite' : 'gauche'} carrée`;
    else head = `${dir === 'right' ? 'droite' : 'gauche'} ${sev || '3'}`;
  } else if (lang === 'es') {
    if (kind === 'hairpin') head = `horquilla ${dir === 'right' ? 'derecha' : 'izquierda'}`;
    else if (kind === 'square') head = `${dir === 'right' ? 'derecha' : 'izquierda'} cuadrada`;
    else head = `${dir === 'right' ? 'derecha' : 'izquierda'} ${sev || '3'}`;
  } else {
    if (kind === 'hairpin') head = `forcina a ${dir === 'right' ? 'destra' : 'sinistra'}`;
    else if (kind === 'square') head = `${dir === 'right' ? 'destra' : 'sinistra'} quadra`;
    else head = `${dir === 'right' ? 'destra' : 'sinistra'} ${sev || '3'}`;
  }

  const tail = [];
  for (const m of mods) {
    const [base, arg] = m.split(':');
    const tr = PHRASES[base] ? PHRASES[base][li] : null;
    if (tr) {
      tail.push(arg ? `${tr} ${arg}` : tr);
    } else if (base === 'loosegravel' || base === 'loose') {
      if (tokens.includes('loose') && base === 'loose') continue;
      tail.push(tr || PHRASES.loosegravel[li]);
    }
  }
  // Handle 'loose gravel' two-word sequence
  if (tokens.includes('loose') && tokens.includes('gravel')) {
    const lg = lang === 'de' ? 'loser Schotter' : lang === 'fr' ? 'gravier meuble' : lang === 'es' ? 'grava suelta' : 'ghiaia smossa';
    if (!tail.includes(lg)) tail.unshift(lg);
  }
  return [prefix + head, ...tail].filter(Boolean).join(', ');
}

function translateSingleNonCornerPhrase(tokens, lang) {
  const li = langIdx(lang);
  const key = tokens.join(' ');
  if (PHRASES[key]) return PHRASES[key][li];
  if (key === 'loose gravel' || key === 'loosegravel') return PHRASES.loosegravel[li];
  if (key === 'dont cut') return PHRASES.dontcut[li];
  if (key === 'very long') return PHRASES.verylong[li];
  if (key === 'keep left') return PHRASES.keepleft[li];
  if (key === 'keep right') return PHRASES.keepright[li];
  if (key === 'keep middle') return PHRASES.keepmiddle[li];
  if (key === 'flat out') return PHRASES.flat[li];
  if (key === 'over crest') return PHRASES.overcrest[li];
  if (key === 'big jump') return PHRASES.bigjump[li];

  // Event stems like crash~0 -> crash, encourage~1 -> encourage, puncture2 -> puncture
  const stem = tokens[0].replace(/\d+$/, '');
  if (EVENT_STEMS[stem]) {
    const base = EVENT_STEMS[stem][li];
    // keep additional modifiers if any (e.g. puncture left front)
    const extra = tokens.slice(1).map((t) => (PHRASES[t] ? PHRASES[t][li] : t)).join(' ');
    return extra ? `${base} ${extra}` : base;
  }

  // cN countdown numbers (c5, c10, c30)
  if (/^c\d+$/.test(tokens[0])) return tokens[0].slice(1);

  // Mixed modifier-only calls like 'tightens 3' or 'opens 4' or 'long tightens'
  const out = [];
  for (let i = 0; i < tokens.length; i++) {
    const w = tokens[i], nx = tokens[i + 1];
    if (w === 'loose' && nx === 'gravel') { out.push(PHRASES.loosegravel[li]); i++; continue; }
    if (w === 'tightens' || w === 'opens') {
      let m = w;
      if (nx && /^\d$/.test(nx)) { m += ':' + nx; i++; }
      const [b, a] = m.split(':');
      out.push(a ? `${PHRASES[b][li]} ${a}` : PHRASES[b][li]);
      continue;
    }
    if (PHRASES[w]) { out.push(PHRASES[w][li]); continue; }
    if (w === 'd' || /^d\d+$/.test(w)) { out.push(`${w.slice(1)} ${li === 0 ? 'Meter' : li === 1 ? 'mètres' : li === 2 ? 'metros' : 'metri'}`); continue; }
    if (/^\d+$/.test(w)) { out.push(w); continue; }
    out.push(w);
  }
  return out.join(' ').trim() || tokens.join(' ');
}

export function translateCall(input, lang): string {
  if (!input || lang === 'en') return '';
  const flat = flattenTokens(input);
  if (!flat.length) return '';

  // Split by connectors into / and while keeping connectors
  const segments = [];
  let cur = [];
  for (const w of flat) {
    if (w === 'into' || w === 'and') {
      if (cur.length) { segments.push({ type: 'seg', words: cur }); cur = []; }
      segments.push({ type: 'link', word: w });
    } else cur.push(w);
  }
  if (cur.length) segments.push({ type: 'seg', words: cur });

  const parts = [];
  for (const s of segments) {
    if (s.type === 'link') {
      const tr = s.word === 'into'
        ? (lang === 'de' ? 'dann' : lang === 'fr' ? 'dans' : lang === 'es' ? 'en' : 'in')
        : (lang === 'de' ? 'und' : lang === 'fr' ? 'et' : lang === 'es' ? 'y' : 'e');
      parts.push(tr);
    } else {
      parts.push(isCornerChunk(s.words) ? translateCornerChunk(s.words, lang) : translateSingleNonCornerPhrase(s.words, lang));
    }
  }
  const joined = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  return lang === 'de' ? joined.replace(/ dann /g, ', dann ') : joined;
}

// UI string dictionary (exact English strings -> translations)
const UI_DICT = {
  'Single stage': ['Einzelrennen', 'Course unique', 'Carrera individual', 'Gara singola'],
  'Rally weekend': ['Rallye-Wochenende', 'Week-end rallye', 'Fin de semana rallye', 'Rally weekend'],
  'Garage': ['Garage', 'Garage', 'Garaje', 'Garage'],
  'Settings': ['Einstellungen', 'Réglages', 'Ajustes', 'Impostazioni'],
  'Controls': ['Steuerung', 'Commandes', 'Controles', 'Comandi'],
  'Paused': ['Pausiert', 'Pause', 'Pausado', 'In pausa'],
  'Continue': ['Weiter', 'Continuer', 'Continuar', 'Continua'],
  'Restart stage': ['Prüfung neu starten', 'Recommencer la spéciale', 'Reiniciar tramo', 'Riparti prova'],
  'Watch replay': ['Wiederholung ansehen', 'Voir le replay', 'Ver repetición', 'Guarda replay'],
  'Photo mode': ['Fotomodus', 'Mode photo', 'Modo foto', 'Modalità foto'],
  'Abandon stage': ['Prüfung aufgeben', 'Abandonner la spéciale', 'Abandonar tramo', 'Abbandona prova'],
  'Stage result': ['Ergebnis', 'Résultat', 'Resultado', 'Risultato'],
  'Drive this stage': ['Strecke fahren', 'Conduire cette spéciale', 'Correr este tramo', 'Corri questa prova'],
  'Drive to the start': ['Zum Start fahren', 'Rouler au départ', 'Conducir a salida', 'Vai al via'],
  'Direction': ['Richtung', 'Sens', 'Dirección', 'Direzione'],
  'Course': ['Strecke', 'Parcours', 'Recorrido', 'Tracciato'],
  'Conditions': ['Bedingungen', 'Conditions', 'Condiciones', 'Condizioni'],
  'Car': ['Auto', 'Voiture', 'Coche', 'Auto'],
  'Tyres': ['Reifen', 'Pneus', 'Neumáticos', 'Gomme'],
  'Rivals': ['Gegner', 'Rivaux', 'Rivales', 'Avversari'],
  'Forwards': ['Vorwärts', 'Avant', 'Hacia adelante', 'Avanti'],
  'Reverse': ['Rückwärts', 'Inverse', 'Reversa', 'Inverso'],
  'Your best': ['Deine Bestzeit', 'Ton meilleur', 'Tu mejor', 'Tuo miglior'],
  'None yet': ['Noch keine', 'Aucun', 'Ninguno', 'Nessuno'],
  'Change': ['Ändern', 'Changer', 'Cambiar', 'Cambia'],
  'Select': ['Auswählen', 'Choisir', 'Elegir', 'Scegli'],
  'Back': ['Zurück', 'Retour', 'Volver', 'Indietro'],
  'Move': ['Bewegen', 'Bouger', 'Mover', 'Muovi'],
  'Start': ['Start', 'Départ', 'Salida', 'Partenza'],
  'Time so far': ['Zeit bisher', 'Temps écoulé', 'Tiempo actual', 'Tempo finora'],
  'Time': ['Zeit', 'Temps', 'Tiempo', 'Tempo'],
  'Gap': ['Rückstand', 'Écart', 'Diferencia', 'Distacco'],
  'Crew': ['Crew', 'Équipage', 'Tripulación', 'Equipaggio'],
  'Place': ['Platz', 'Place', 'Puesto', 'Posizione'],
  'Information': ['Information', 'Information', 'Información', 'Informazione'],
  'Keyboard and gamepad': ['Tastatur und Gamepad', 'Clavier et manette', 'Teclado y mando', 'Tastiera e gamepad'],
  'Driving, co-driver, picture, sound': ['Fahren, Beifahrer, Grafik, Ton', 'Conduite, copilote, image, son', 'Conducción, copiloto, imagen, sonido', 'Guida, copilota, grafica, audio'],
  'Six stages, both courses, service in between': ['Sechs Prüfungen, beide Strecken, Service dazwischen', 'Six spéciales, deux parcours, assistance entre les spéciales', 'Seis tramos, dos recorridos, servicio entre medias', 'Sei prove, due tracciati, assistenza in mezzo'],
  'Six stages, both courses': ['Sechs Prüfungen, beide Strecken', 'Six spéciales, deux parcours', 'Seis tramos, dos recorridos', 'Sei prove, due tracciati'],
  'One run, your choice of car and course': ['Eine Fahrt, deine Wahl von Auto und Strecke', 'Une course, ton choix de voiture et de parcours', 'Una carrera, tu elección de coche y recorrido', 'Una gara, scegli auto e tracciato'],
  'Keyboard and gamepad': ['Tastatur und Gamepad', 'Clavier et manette', 'Teclado y mando', 'Tastiera e gamepad'],
  'Gravel, medium': ['Schotter, medium', 'Gravier, moyenne', 'Grava, media', 'Ghiaia, media'],
  'Tarmac, medium': ['Asphalt, medium', 'Goudron, moyenne', 'Asfalto, media', 'Asfalto, media'],
  'Gravel, soft': ['Schotter, weich', 'Gravier, tendre', 'Grava, blanda', 'Ghiaia, morbida'],
  'Gravel, hard': ['Schotter, hart', 'Gravier, dur', 'Grava, dura', 'Ghiaia, dura'],
  'Tarmac, soft': ['Asphalt, weich', 'Goudron, tendre', 'Asfalto, blando', 'Asfalto, morbida'],
  'Tarmac, hard': ['Asphalt, hart', 'Goudron, dur', 'Asfalto, duro', 'Asfalto, dura'],
  'Driving': ['Fahren', 'Conduite', 'Conducción', 'Guida'],
  'Co-driver': ['Beifahrer', 'Copilote', 'Copiloto', 'Copilota'],
  'Picture': ['Grafik', 'Image', 'Imagen', 'Grafica'],
  'Sound': ['Ton', 'Son', 'Sonido', 'Audio'],
  'Manual': ['Schaltgetriebe', 'Manuelle', 'Manual', 'Manuale'],
  'Automatic': ['Automatik', 'Automatique', 'Automático', 'Automatico'],
  'On': ['An', 'Oui', 'Sí', 'Sì'],
  'Off': ['Aus', 'Non', 'No', 'No'],
  'Low': ['Niedrig', 'Bas', 'Bajo', 'Bassa'],
  'High': ['Hoch', 'Haut', 'Alto', 'Alta'],
  'Medium': ['Mittel', 'Moyen', 'Medio', 'Media'],
  'Full': ['Voll', 'Complet', 'Completo', 'Completa'],
  'Steering help': ['Lenkhilfe', 'Aide à la direction', 'Ayuda de dirección', 'Aiuto sterzo'],
  'Stability control': ['Stabilitätskontrolle', 'Contrôle de stabilité', 'Control de estabilidad', 'Controllo stabilità'],
  'Traction control': ['Traktionskontrolle', 'Contrôle de traction', 'Control de tracción', 'Controllo trazione'],
  'Gears': ['Gänge', 'Boîte de vitesses', 'Marchas', 'Cambio'],
  'Ghost car': ['Geisterauto', 'Voiture fantôme', 'Coche fantasma', 'Auto fantasma'],
  'Damage': ['Schaden', 'Dégâts', 'Daños', 'Danni'],
  'Defaults for this page': ['Standard für diese Seite', 'Valeurs par défaut', 'Valores por defecto', 'Predefiniti'],
  'Manual: E shifts up, Q shifts down.': ['Schalten: E hoch, Q runter.', 'Boîte : E monter, Q descendre.', 'Cambio: E subir, Q bajar.', 'Cambio: E su, Q giù.'],
  'Average': ['Durchschnitt', 'Moyenne', 'Media', 'Media'],
  'Top speed': ['Höchstgeschwindigkeit', 'Vitesse max', 'Velocidad punta', 'Velocità max'],
  'Split times against': ['Vergleich der Zwischenzeiten', 'Temps intermédiaires', 'Parciales contra', 'Tempi parziali'],
  'Fastest sector': ['Schnellster Sektor', 'Secteur le plus rapide', 'Sector más rápido', 'Settore più veloce'],
  'Another stage': ['Nächste Prüfung', 'Autre spéciale', 'Otro tramo', 'Altra prova'],
  'Drive it again': ['Nochmal fahren', 'Recommencer', 'Repetir', 'Rifai'],
  'You': ['Du', 'Toi', 'Tú', 'Tu'],
  'Your best run': ['Deine beste Fahrt', 'Ta meilleure course', 'Tu mejor carrera', 'Tua gara migliore'],
  'Your first time here': ['Deine erste Fahrt hier', 'Ta première fois ici', 'Tu primera vez aquí', 'Prima volta qui'],
  'Stage leader': ['Führender', 'Leader', 'Líder', 'Leader'],
  'To leader': ['Zum Führenden', 'Au leader', 'Al líder', 'Al leader'],
  'Split 1': ['Sektor 1', 'Secteur 1', 'Sector 1', 'Settore 1'],
  'Split 2': ['Sektor 2', 'Secteur 2', 'Sector 2', 'Settore 2'],
  'Split 3': ['Sektor 3', 'Secteur 3', 'Sector 3', 'Settore 3'],
  'Hide interface': ['Anzeige ausblenden', 'Masquer l’interface', 'Ocultar interfaz', 'Nascondi interfaccia'],
  'No.': ['Nr.', 'N°', 'N.º', 'N.'],
  'Tropical sunshine': ['Sonne am Meer', 'Soleil tropical', 'Sol tropical', 'Sole tropicale'],
  'Golden evening': ['Goldener Abend', 'Soleil couchant doré', 'Tarde dorada', 'Sera dorata'],
  'Clear alpine sun': ['Klarer Alpensonne', 'Soleil alpin clair', 'Sol alpino claro', 'Sole alpino limpido'],
  'All-wheel drive': ['Allradantrieb', 'Transmission intégrale', 'Tracción total', 'Trazione integrale'],
  'Difficulty': ['Schwierigkeit', 'Difficulté', 'Dificultad', 'Difficoltà'],
  'Livery': ['Lackierung', 'Livrée', 'Pintura', 'Livrea'],
  'Halden RX4 is ready': ['Halden RX4 ist bereit', 'Halden RX4 est prête', 'Halden RX4 está lista', 'Halden RX4 è pronta'],
  'Welches Spiel möchtest du fahren?': ['Welches Spiel möchtest du fahren?', 'À quel jeu veux-tu jouer ?', '¿A qué juego quieres jugar?', 'A quale gioco vuoi giocare?'],
  'Wähle zwischen dem normalen Rennspiel oder der einfachen Kids-Version.': ['Wähle zwischen dem normalen Rennspiel oder der einfachen Kids-Version.', 'Choisis entre le jeu normal ou la version Kids facile.', 'Elige entre el juego normal o la versión Kids fácil.', 'Scegli tra il gioco normale o la versione Kids facile.'],
  'World Race spielen': ['World Race spielen', 'Jouer à World Race', 'Jugar a World Race', 'Gioca a World Race'],
  'Kids-Modus starten': ['Kids-Modus starten', 'Lancer le mode Kids', 'Iniciar modo Kids', 'Avvia modalità Kids'],
  'Spiel starten': ['Spiel starten', 'Lancer le jeu', 'Iniciar juego', 'Avvia gioco'],
  '▶ Spiel starten': ['▶ Spiel starten', '▶ Lancer le jeu', '▶ Iniciar juego', '▶ Avvia gioco'],
  'Vollbild': ['Vollbild', 'Plein écran', 'Pantalla completa', 'Schermo intero'],
  'Kids-Modus wählen': ['Kids-Modus wählen', 'Choisir le mode Kids', 'Elegir modo Kids', 'Scegli modalità Kids'],
};

export function installI18nVoice(rally: any): any {
  let lang = 'en';
  try {
    const saved = localStorage.getItem('wr.lang');
    if (saved && LANGS[saved]) lang = saved;
  } catch {}
  let voiceMode = 'original';
  try {
    const vm = localStorage.getItem('wr.voiceMode');
    if (vm === 'tts' || vm === 'original' || vm === 'deRadio') voiceMode = vm;
  } catch {}

  // TTS state
  let ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let voicesCache: any[] = [];
  let chosenVoices: Record<string, any> = {};
  const STYLE_PROFILES: Record<string, { baseRate: number; urgRate: number; pitch: number; urgPitch: number }> = {
    sport: { baseRate: 1.23, urgRate: 1.36, pitch: 1.02, urgPitch: 1.07 },
    calm: { baseRate: 1.1, urgRate: 1.2, pitch: 0.9, urgPitch: 0.94 },
    bright: { baseRate: 1.3, urgRate: 1.42, pitch: 1.13, urgPitch: 1.18 },
  };
  let voiceStyle = 'sport';
  try {
    const sv = localStorage.getItem('wr.voiceStyle');
    if (sv && STYLE_PROFILES[sv]) voiceStyle = sv;
  } catch {}
  function profile() { return STYLE_PROFILES[voiceStyle] || STYLE_PROFILES.sport; }
  function savedVoiceUri(code: string): string {
    try { return localStorage.getItem('wr.ttsVoice.' + code) || ''; } catch { return ''; }
  }
  function useEnglishTts(): boolean {
    const u = savedVoiceUri('en');
    return !!(u && u !== '__original__' && ttsSupported);
  }
  function useOriginalVoice(): boolean {
    if (voiceMode !== 'original') return false;
    if (lang === 'en') return !useEnglishTts();
    return true;
  }
  function useDeSamples(): boolean {
    return voiceMode === 'deRadio' && lang === 'de';
  }
  let deJu: any = null;
  let deLoadPromise: Promise<any> | null = null;
  let deLoadFailed = false;
  let deLoadAttempts = 0;
  const deTimers = new Set<number>();
  let deHissEndAt = 0;

  function clearDeTimers() {
    for (const id of deTimers) clearTimeout(id);
    deTimers.clear();
    deHissEndAt = 0;
  }

  function stopDeSamples() {
    clearDeTimers();
    try { if (deJu && typeof deJu.clear === 'function') deJu.clear(); } catch {}
    try { (window as any).__wrSound?.setHiss(false); } catch {}
  }

  function ensureGermanVoiceSprite(): Promise<any> {
    if (deJu && deJu.b && deJu.b[0]) return Promise.resolve(deJu);
    if (deLoadPromise) return deLoadPromise;
    const a = rally && (rally as any).audio;
    if (!a || !a.voice || !a.ctx || !a.ready) return Promise.reject(new Error('audio not ready'));
    const ctx = a.ctx, JuCls = a.voice.constructor;
    deLoadPromise = fetch('/assets/audio/voice_de.m4a', { cache: 'force-cache' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
      .then((ab) => new Promise((res, rej) => { ctx.decodeAudioData(ab, res, rej); }))
      .then((buf) => {
        if (!deJu || !deJu.b || !deJu.b[0]) {
          deJu = new JuCls(ctx, buf, voiceDeSprite as any, a.n.voiceIn, Math.random, null);
          deJu.onduck = (s: number, e: number) => { try { if (typeof a._duck === 'function') a._duck(s, e); } catch {} };
        }
        deLoadFailed = false;
        deLoadAttempts = 0;
        return deJu;
      })
      .catch((err) => { deLoadFailed = true; deLoadPromise = null; throw err; });
    return deLoadPromise;
  }

  function retryLoadGermanSpriteOnce() {
    if (deJu && deJu.b && deJu.b[0]) return;
    ensureGermanVoiceSprite().catch(() => {
      if (deLoadAttempts >= 25) return;
      deLoadAttempts++;
      window.setTimeout(() => retryLoadGermanSpriteOnce(), 1000);
    });
  }

  function sayGermanSamples(t: any, e: any = {}): any {
    if (!deJu || !deJu.b || !deJu.b[0]) {
      retryLoadGermanSpriteOnce();
      if (deLoadFailed) return null;
      return { start: 0.05, duration: estimateSpeechText(translateCall(t, 'de'), 'de', 1.2) };
    }
    const rate = e && e.rate ? e.rate : (e && e.urgent ? 1.07 : 1.03);
    const res = deJu.say(t, Object.assign({}, e, { rate }));
    const snd = (window as any).__wrSound;
    if (snd && res) {
      try {
        if (snd.pttClick) snd.pttClick(false);
        const now = performance.now();
        const speakStartMs = Math.max(30, (res.start || 0) * 1000);
        deHissEndAt = Math.max(deHissEndAt, now + ((res.start || 0) + (res.duration || 0.4)) * 1000 + 80);
        if (snd.radioOn && snd.radioOn()) {
          const id1 = window.setTimeout(() => { deTimers.delete(id1); try { snd.setHiss(true); } catch {} }, speakStartMs);
          deTimers.add(id1);
        }
        const remainMs = Math.max(60, deHissEndAt - performance.now());
        const id2 = window.setTimeout(() => {
          deTimers.delete(id2);
          try { snd.setHiss(false); } catch {}
          try { snd.pttClick(true); } catch {}
        }, remainMs);
        deTimers.add(id2);
      } catch {}
    }
    return res;
  }

  function isSilentTtsTest(): boolean {
    try { return localStorage.getItem('wr.silentTts') === '1'; } catch { return false; }
  }
  function englishFromTokens(input: any): string {
    const flat = flattenTokens(input);
    if (!flat.length) return String(input || '');
    return flat.map((w: string) => {
      const m = /^d(\d+)$/.exec(w);
      if (m) return m[1] + ' meters';
      if (w === 'flat') return 'flat out';
      if (w === 'tightens') return 'tightens';
      return w;
    }).join(' ');
  }
  const timers = new Set<number>();
  let nextFreePerf = 0;
  let lastSpokenText = '';
  let lastSpokenAt = 0;
  const spokenLog: any[] = [];
  const ttsQueue: any[] = [];
  let activeItem: any = null;
  let activeWatchdog: number | null = null;
  let pumpTimer: number | null = null;

  function clearTtsTimers() {
    for (const id of timers) clearTimeout(id);
    timers.clear();
    if (activeWatchdog) { clearTimeout(activeWatchdog); activeWatchdog = null; }
    if (pumpTimer) { clearTimeout(pumpTimer); pumpTimer = null; }
  }

  function finishActiveItem(cancelFirst: boolean) {
    if (!activeItem && !cancelFirst) return;
    if (activeWatchdog) { clearTimeout(activeWatchdog); activeWatchdog = null; }
    if (cancelFirst) { try { (window as any).__wrSound?.setHiss(false); } catch {} }
    activeItem = null;
    if (cancelFirst) {
      try { speechSynthesis.cancel(); } catch {}
    }
    if (pumpTimer) { clearTimeout(pumpTimer); pumpTimer = null; }
    pumpTimer = window.setTimeout(pumpTtsQueue, 80);
    timers.add(pumpTimer);
  }

  function speakOneNow(item: any) {
    activeItem = item;
    const u = new SpeechSynthesisUtterance(item.text);
    u.lang = LANGS[item.langCode].bcp;
    if (chosenVoices[item.langCode]) u.voice = chosenVoices[item.langCode];
    u.rate = item.rate;
    u.pitch = item.pitch != null ? item.pitch : profile().pitch;
    u.volume = isSilentTtsTest() ? 0 : 1;
    const info = { text: item.text, lang: u.lang, voice: u.voice ? u.voice.name : null, rate: u.rate, pitch: u.pitch, started: false, ended: false, cancelled: false };
    spokenLog.push(info);
    if (spokenLog.length > 40) spokenLog.shift();
    item.info = info;
    const snd = (window as any).__wrSound;
    let closed = false;
    const endVoiceFx = (withClick: boolean) => {
      if (closed) return;
      closed = true;
      try { snd && snd.setHiss(false); } catch {}
      if (withClick) { try { snd && snd.pttClick(true); } catch {} }
    };
    try { snd && snd.pttClick(false); } catch {}
    u.onstart = () => { info.started = true; try { snd && snd.setHiss(true); } catch {} };
    u.onend = () => { endVoiceFx(true); if (activeItem === item) { info.ended = true; finishActiveItem(false); } };
    u.onerror = () => { endVoiceFx(false); if (activeItem === item) { info.ended = true; finishActiveItem(false); } };

    // Watchdog: if browser never fires onend (Safari/headless bug), force-cancel and advance queue
    activeWatchdog = window.setTimeout(() => {
      if (activeItem !== item) return;
      activeItem = null;
      activeWatchdog = null;
      info.cancelled = true;
      try { (window as any).__wrSound?.setHiss(false); } catch {}
      try { speechSynthesis.cancel(); } catch {}
      blockSpeakUntil = performance.now() + 340;
      pumpTimer = window.setTimeout(pumpTtsQueue, 340);
      timers.add(pumpTimer);
    }, Math.round(item.dur * 1650 + 1900));
    timers.add(activeWatchdog);

    try {
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    } catch (err) {
      if (activeItem === item) finishActiveItem(false);
    }
  }

  function pumpTtsQueue() {
    if (pumpTimer) { clearTimeout(pumpTimer); pumpTimer = null; }
    if (activeItem || !ttsSupported) return;
    const remBlock = blockSpeakUntil - performance.now();
    if (remBlock > 0) { pumpTimer = window.setTimeout(pumpTtsQueue, remBlock + 20); timers.add(pumpTimer); return; }
    if (useOriginalVoice()) { stopAllTts(); return; }
    const now = performance.now();
    // Drop stale non-urgent items that are way overdue so calls don't lag behind the road
    while (ttsQueue.length && now - ttsQueue[0].startPerf > Math.max(1500, ttsQueue[0].dur * 1000 + 600) && !ttsQueue[0].urgent) {
      ttsQueue.shift();
    }
    if (!ttsQueue.length) return;
    const next = ttsQueue[0];
    if (next.startPerf > now + 40) {
      pumpTimer = window.setTimeout(pumpTtsQueue, next.startPerf - now);
      timers.add(pumpTimer);
      return;
    }
    ttsQueue.shift();
    speakOneNow(next);
  }

  let blockSpeakUntil = 0;
  function stopAllTts() {
    clearTtsTimers();
    stopDeSamples();
    try { (window as any).__wrSound?.setHiss(false); } catch {}
    ttsQueue.length = 0;
    activeItem = null;
    nextFreePerf = 0;
    try { if (ttsSupported) speechSynthesis.cancel(); } catch {}
    blockSpeakUntil = performance.now() + 300;
  }

  function estimateSpeechText(text: string, code: string, effRate = 1.23): number {
    const words = text.trim().split(/\s+/).filter(Boolean).length || 1;
    const perWord = code === 'de' ? 0.31 : code === 'fr' ? 0.29 : code === 'es' ? 0.3 : code === 'en' ? 0.27 : 0.28;
    const rateScale = 1.12 / Math.max(0.8, effRate);
    return Math.max(0.26, Math.min(8, words * perWord * rateScale + 0.2));
  }

  function voicePoolFor(code: string): any[] {
    const info = LANGS[code];
    if (!info) return [];
    const pool = voicesCache.filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(info.prefix));
    const exact = pool.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(info.bcp.slice(0, 5).toLowerCase()));
    return exact.length ? exact : pool;
  }

  function refreshVoices() {
    if (!ttsSupported) return;
    try {
      voicesCache = speechSynthesis.getVoices() || [];
      const prefs: Record<string, RegExp> = {
        de: /Siri|Natural|Neural|Premium|Enhanced|Google|Anna|Petra|Hedda|Markus|Helena/i,
        fr: /Siri|Natural|Neural|Premium|Enhanced|Google|Thomas|Amélie|Audrey|Marie|Aurelie/i,
        it: /Siri|Natural|Neural|Premium|Enhanced|Google|Alice|Luca|Federico|Paola/i,
        es: /Siri|Natural|Neural|Premium|Enhanced|Google|Monica|Mónica|Jorge|Mariana|Paulina|Elena/i,
        en: /Siri|Natural|Neural|Premium|Enhanced|Google|Daniel|Kate|Serena/i,
      };
      for (const code of ORDER) {
        const list = voicePoolFor(code);
        if (!list.length) continue;
        const savedUri = savedVoiceUri(code);
        const saved = savedUri ? list.find((v) => (v.voiceURI || v.name) === savedUri) : null;
        chosenVoices[code] = saved ||
          list.find((v) => prefs[code] && prefs[code].test(v.name) && v.localService !== false) ||
          list.find((v) => prefs[code] && prefs[code].test(v.name)) ||
          list.find((v) => v.localService !== false) ||
          list[0];
      }
    } catch {}
  }

  if (ttsSupported) {
    refreshVoices();
    try { speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch {}
    setTimeout(refreshVoices, 1000);
  }

  let wrappedAudio: any = null;
  let rawOrigSay: any = null;
  function attachInnerJuGuard() {
    try {
      const a = rally && rally.audio;
      if (!a || !a.voice || a.voice.__wrLangGuarded || typeof a.voice.say !== 'function') return;
      const origInner = a.voice.say.bind(a.voice);
      a.voice.say = function (t: any, e: any) {
        if (!useOriginalVoice()) return null;
        return origInner(t, e);
      };
      if (!a.voice.__wrPauseWrapped && typeof a.voice.pause === 'function') {
        const origPause = a.voice.pause.bind(a.voice);
        a.voice.pause = function (t: any) {
          try { if (deJu && typeof deJu.pause === 'function') deJu.pause(!!t); } catch {}
          return origPause(t);
        };
        a.voice.__wrPauseWrapped = true;
      }
      a.voice.__wrLangGuarded = true;
    } catch {}
  }

  function attachVoicePlayer() {
    attachInnerJuGuard();
    const audio = rally.audio;
    if (!audio || audio === wrappedAudio || audio.__wrTtsOuterWrapped) return;
    wrappedAudio = audio;
    const origSay = audio.say.bind(audio);
    if (!rawOrigSay) rawOrigSay = origSay;
    const origEstimate = audio.estimate.bind(audio);
    const origSuspend = audio.suspend ? audio.suspend.bind(audio) : null;

    if (origSuspend) {
      audio.suspend = function (...args) {
        stopAllTts();
        return origSuspend.apply(this, args);
      };
    }

    audio.estimate = function (t, ...rest) {
      if (useDeSamples()) {
        if (deJu && deJu.b && deJu.b[0]) return deJu.estimate(t);
        return estimateSpeechText(translateCall(t, 'de'), 'de', 1.2);
      }
      if (useOriginalVoice() || !LANGS[lang]) return origEstimate.apply(this, [t, ...rest]);
      const text = lang === 'en' ? englishFromTokens(t) : translateCall(t, lang);
      return estimateSpeechText(text, lang, eRateFor(false));
    };

    function eRateFor(urgent: boolean, customRate?: number): number {
      const p = profile();
      if (customRate) return Math.max(0.8, Math.min(2, customRate * 1.16));
      return urgent ? p.urgRate : p.baseRate;
    }

    audio.say = function (t, e: any = {}) {
      if (useDeSamples()) {
        if (this.voiceOn === false) return null;
        const r = sayGermanSamples(t, e);
        if (r || !deLoadFailed) return r;
      }
      if (useOriginalVoice() || !LANGS[lang]) return origSay.apply(this, [t, e]);
      if (this.voiceOn === false || !ttsSupported) return null;
      if (this.voice && this.voice.speaking) clearNativeVoiceQueue();
      const text = lang === 'en' ? englishFromTokens(t) : translateCall(t, lang);
      if (!text) return null;
      const rate = eRateFor(!!(e && e.urgent), e && e.rate);
      const pitch = e && e.urgent ? profile().urgPitch : profile().pitch;
      const dur = estimateSpeechText(text, lang, rate);
      const nowPerf = performance.now();

      if (text === lastSpokenText && nowPerf - lastSpokenAt < 350) {
        return { start: 0.05, duration: dur };
      }
      if (e && e.urgent) {
        stopAllTts();
      }
      // Keep queue short so calls stay in sync with the road (max ~3 pending, drop oldest non-urgent)
      while (ttsQueue.length >= 3) {
        const idx = ttsQueue.findIndex((q) => !q.urgent);
        if (idx >= 0) ttsQueue.splice(idx, 1);
        else ttsQueue.shift();
      }

      const startPerf = Math.max(nowPerf + 30, nextFreePerf + 50);
      nextFreePerf = startPerf + dur * 1000;
      lastSpokenText = text;
      lastSpokenAt = nowPerf;

      // Duck engine audio via audio context clock
      try {
        const ctxObj = this.ctx;
        const nowCtx = ctxObj && typeof ctxObj.currentTime === 'number' ? ctxObj.currentTime : nowPerf / 1000;
        const startCtx = nowCtx + (startPerf - nowPerf) / 1000;
        if (typeof this._duck === 'function') this._duck(startCtx, startCtx + dur);
      } catch {}

      ttsQueue.push({ text, langCode: lang, dur, rate, pitch, startPerf, urgent: !!(e && e.urgent) });
      ttsQueue.sort((a, b) => a.startPerf - b.startPerf);
      pumpTtsQueue();
      return { start: Math.max(0, (startPerf - nowPerf) / 1000), duration: dur };
    };
    audio.__wrTtsOuterWrapped = true;
  }

  attachVoicePlayer();
  setInterval(() => {
    attachVoicePlayer();
    try {
      const screen = rally.ui && rally.ui.screen;
      const deActive = !!(deJu && ((deJu.q && deJu.q.length) || deJu.speaking));
      if (screen && screen !== 'hud' && (ttsQueue.length || activeItem || deActive)) stopAllTts();
      if (rally.audio && rally.audio.voiceOn === false && (ttsQueue.length || activeItem || deActive)) stopAllTts();
    } catch {}
  }, 600);

  // ---- DOM text translation for game UI (#app) ----
  const origTextMap = new WeakMap<Node, string>();
  const lastValMap = new WeakMap<Node, string>();
  let applying = false;

  const revMap: Record<string, Record<string, string>> = { de: {}, fr: {}, it: {}, es: {} };
  for (const en of Object.keys(UI_DICT)) {
    const tr = UI_DICT[en];
    ['de', 'fr', 'it', 'es'].forEach((code, i) => {
      if (tr[i]) revMap[code][tr[i]] = en;
    });
  }

  function shouldSkipNode(n: Text): boolean {
    const p = n.parentElement;
    if (!p) return true;
    return !!p.closest('script, style, kbd, .k, [data-r], #wrModalRoot, #wrSocialBar, .rlyCredits, .no-i18n');
  }

  function applyDomTranslation() {
    if (applying) return;
    applying = true;
    try {
      const root = document.getElementById('app');
      if (root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        let node: any = walker.nextNode();
        while (node) { if (!shouldSkipNode(node)) nodes.push(node); node = walker.nextNode(); }
        for (const n of nodes) {
          const cur = n.nodeValue || '';
          const lastApplied = lastValMap.get(n);
          let source: string | undefined = origTextMap.get(n);
          if (source === undefined) { source = cur; origTextMap.set(n, source); }
          // If game changed the text node itself since our last write, treat current text as new source
          if (source !== undefined && lastApplied !== undefined && cur !== lastApplied) {
            source = cur;
            origTextMap.set(n, source);
          }
          const trimmed = source.trim();
          const lead = source.slice(0, source.length - source.trimStart().length);
          const tail = source.slice(source.trimEnd().length);
          let out = source;
          if (lang === 'en') {
            out = source;
          } else {
            const li = langIdx(lang);
            // exact or known dynamic prefixes
            if (UI_DICT[trimmed]) out = lead + UI_DICT[trimmed][li] + tail;
            else if (trimmed.startsWith('Your best, ')) {
              const pre = { de: 'Deine Bestzeit, ', fr: 'Ton meilleur, ', es: 'Tu mejor, ', it: 'Tuo migliore, ' }[lang];
              out = lead + pre + trimmed.slice(10) + tail;
            } else if (UI_DICT[revMap[lang] && revMap[lang][trimmed]]) {
              // already translated for this lang -> leave
              out = cur;
            }
          }
          if (n.nodeValue !== out) {
            origTextMap.set(n, source);
            lastValMap.set(n, out);
            n.nodeValue = out;
          } else if (lastApplied !== out) {
            lastValMap.set(n, out);
          }
        }
      }
      // Translate our own Mode Chooser labels to selected language via direct overrides
      translateModeChooserLabels();
    } finally {
      applying = false;
    }
  }

  let domTimer = null;
  function scheduleDom() {
    if (domTimer) clearTimeout(domTimer);
    domTimer = setTimeout(applyDomTranslation, 90);
  }

  try {
    const mo = new MutationObserver(() => { if (!applying) scheduleDom(); });
    mo.observe(document.getElementById('app') || document.body, { childList: true, subtree: true, characterData: true });
  } catch {}
  setInterval(() => { if (lang !== 'en') applyDomTranslation(); }, 700);

  // Localized labels for our own Mode Chooser & Kids buttons
  const CHOOSER_I18N = {
    title: { de: 'Welches Spiel möchtest du fahren?', en: 'Which game do you want to drive?', fr: 'À quel jeu veux-tu jouer ?', it: 'A quale gioco vuoi giocare?', es: '¿A qué juego quieres jugar?' },
    sub: { de: 'Wähle zwischen dem normalen Rennspiel oder der einfachen Kids-Version.', en: 'Choose between the full racing game or the easy Kids version.', fr: 'Choisis entre le jeu de course normal ou la version Kids facile.', it: 'Scegli tra il gioco di guida normale o la versione Kids facile.', es: 'Elige entre el juego de carreras normal o la versión Kids fácil.' },
    classicBtn: { de: 'World Race spielen', en: 'Play World Race', fr: 'Jouer à World Race', it: 'Gioca a World Race', es: 'Jugar a World Race' },
    kidsBtn: { de: 'Kids-Modus starten', en: 'Start Kids mode', fr: 'Lancer le mode Kids', it: 'Avvia modalità Kids', es: 'Iniciar modo Kids' },
  };

  let langBarInChooser: HTMLElement | null = null;
  function ensureLanguageBars() {
    const mc = document.getElementById('wrModeChooser');
    if (mc && !langBarInChooser) {
      langBarInChooser = document.createElement('div');
      langBarInChooser.className = 'wr-lang-bar';
      langBarInChooser.style.cssText = 'display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:5px;margin:0 0 10px;padding:5px;background:rgba(18,23,28,.92);border:1px solid rgba(255,255,255,.22);border-radius:14px;width:100%;max-width:100%;position:relative;z-index:2;box-sizing:border-box';
      const shortL: Record<string, string> = { de: 'DE', fr: 'FR', it: 'IT', es: 'ES', en: 'EN' };
      langBarInChooser.innerHTML = ORDER.map((code) => `<button type="button" data-lang="${code}" title="${LANGS[code].label}" aria-label="Sprache ${LANGS[code].label}" style="flex:1 1 0;border:none;border-radius:10px;padding:7px 6px;min-height:32px;font:700 12px system-ui,sans-serif;cursor:pointer;background:rgba(255,255,255,.1);color:#f2f0ea"><span class="wl-full">${LANGS[code].label}</span><span class="wl-short">${shortL[code]}</span></button>`).join('');
      const mcBox = mc.querySelector('.mc-box');
      if (mcBox) mcBox.insertBefore(langBarInChooser, mcBox.firstChild);
      langBarInChooser.querySelectorAll('button[data-lang]').forEach((b: HTMLElement) => {
        b.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          setLang(b.dataset.lang);
        });
      });
    }
    // Compact language button lives in Kids menu footer next to the other toggles
    const kmBtns = document.getElementById('kmFootBtns') || document.querySelector('#wrKidsMenu .km-top-btns');
    if (kmBtns && !document.getElementById('kmLangBtn')) {
      const lb = document.createElement('button');
      lb.type = 'button';
      lb.id = 'kmLangBtn';
      lb.className = 'km-toggle';
      lb.textContent = langLabelShort();
      lb.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); openLangModal(true); });
      kmBtns.appendChild(lb);
    }
    const ct = CARD_TEXT[lang] || CARD_TEXT.de;
    const cc = mc.querySelector('.mc-card.classic'), kc = mc.querySelector('.mc-card.kids');
    if (cc) {
      const tg = cc.querySelector('.mc-tag'); if (tg) tg.textContent = ct.cTag;
      const d = cc.querySelector('p.desc'); if (d) d.textContent = ct.cDesc;
      const ul = cc.querySelector('ul'); if (ul) ul.innerHTML = ct.cList.map((x) => `<li>${x}</li>`).join('');
    }
    if (kc) {
      const tg = kc.querySelector('.mc-tag'); if (tg) tg.textContent = ct.kTag;
      const d = kc.querySelector('p.desc'); if (d) d.textContent = ct.kDesc;
      const ul = kc.querySelector('ul'); if (ul) ul.innerHTML = ct.kList.map((x) => `<li>${x}</li>`).join('');
    }
    refreshLangBar();
  }

  function refreshLangBar() {
    if (langBarInChooser) {
      langBarInChooser.querySelectorAll('button[data-lang]').forEach((b: HTMLElement) => {
        const on = b.dataset.lang === lang;
        b.style.background = on ? '#f2c230' : 'rgba(255,255,255,.1)';
        b.style.color = on ? '#14181a' : '#f2f0ea';
      });
    }
    const kmBtn = document.getElementById('kmLangBtn');
    if (kmBtn) kmBtn.textContent = langLabelShort();
    const mainBtn = document.getElementById('wrBtnLang');
    if (mainBtn) mainBtn.textContent = langLabelShort();
  }

  function langLabelShort() {
    const prefix = { de: 'Sprache', fr: 'Langue', it: 'Lingua', es: 'Idioma', en: 'Language' }[lang];
    return `${prefix}: ${lang.toUpperCase()}`;
  }

  const CARD_TEXT = {
    de: { cDesc: 'Das volle Rallye-Spiel mit echter Physik und allen Menüs.', cList: ['Alle Strecken, Autos und Wetterbedingungen', 'Zeitmessung, Strafen, Schäden und Bestenlisten', 'Tastatur, Gamepad und Touch-Steuerung'], kTag: 'Einfacher & fröhlicher', cTag: 'Original', kDesc: 'Extra leicht gemacht für Kinder – auch ganz ohne Fahrerfahrung.', kList: ['<strong>Auto-Gas:</strong> Das Auto fährt von allein – nur noch lenken!', '<strong>Starke Lenkhilfe:</strong> Hält das Auto am Straßenrand.', '<strong>Keine Zeitstrafen</strong> und sanfteres Tempo.', '<strong>Bunter Kart-Stil</strong> mit Wolken, ?-Boxen & Turbo!', 'Große Bild-Karten zum Auswählen der Strecke.'] },
    en: { cDesc: 'The full rally game with real physics and all menus.', cList: ['All tracks, cars and weather conditions', 'Timing, penalties, damage and leaderboards', 'Keyboard, gamepad and touch controls'], kTag: 'Simpler & cheerful', cTag: 'Original', kDesc: 'Made extra easy for kids – even with zero driving experience.', kList: ['<strong>Auto-throttle:</strong> The car drives itself – just steer!', '<strong>Smart steering:</strong> Keeps the car on the road.', '<strong>No time penalties</strong> and gentler speed.', '<strong>Bright kart style</strong> with clouds, ?-boxes & turbo!', 'Big picture cards to pick your track.'] },
    fr: { cDesc: 'Le jeu de rallye complet avec une physique réelle et tous les menus.', cList: ['Tous les circuits, voitures et météos', 'Chronométrage, pénalités, dégâts et classements', 'Clavier, manette et commandes tactiles'], kTag: 'Plus simple et joyeux', cTag: 'Original', kDesc: 'Pensé spécialement pour les enfants, même sans aucune expérience.', kList: ['<strong>Gaz auto :</strong> la voiture avance seule, tu ne fais que diriger !', '<strong>Direction assistée :</strong> garde la voiture sur la route.', '<strong>Aucune pénalité de temps</strong> et vitesse plus douce.', '<strong>Style Mario Kart</strong> avec nuages, boîtes ? et turbo !', 'De grandes cartes illustrées pour choisir le circuit.'] },
    it: { cDesc: 'Il gioco di rally completo con fisica reale e tutti i menu.', cList: ['Tutti i tracciati, le auto e le condizioni meteo', 'Cronometraggio, penalità, danni e classifiche', 'Tastiera, gamepad e controlli touch'], kTag: 'Più semplice e allegro', cTag: 'Originale', kDesc: 'Pensato per i bambini, anche senza nessuna esperienza di guida.', kList: ['<strong>Gas automatico:</strong> la macchina va da sola, devi solo sterzare!', '<strong>Assistenza sterzo:</strong> tiene l’auto sulla strada.', '<strong>Nessuna penalità di tempo</strong> e velocità più dolce.', '<strong>Stile kart</strong> con nuvole, scatole ? e turbo!', 'Grandi carte con immagini per scegliere il circuito.'] },
    es: { cDesc: 'El juego de rally completo con física real y todos los menús.', cList: ['Todos los circuitos, coches y climas', 'Tiempos, penalizaciones, daños y clasificaciones', 'Teclado, mando y controles táctiles'], kTag: 'Más simple y alegre', cTag: 'Original', kDesc: 'Pensado para niños, incluso sin ninguna experiencia al volante.', kList: ['<strong>Gas automático:</strong> el coche avanza solo, ¡solo tienes que girar!', '<strong>Ayuda de dirección:</strong> mantiene el coche en la carretera.', '<strong>Sin penalizaciones de tiempo</strong> y velocidad suave.', '<strong>Estilo Mario Kart</strong> con nubes, cajas ? y turbo.', 'Grandes tarjetas con fotos para elegir el circuito.'] },
  };

  function translateModeChooserLabels() {
    if (!langBarInChooser) return;
    const mc = document.getElementById('wrModeChooser');
    if (!mc) return;
    const t = mc.querySelector('.mc-title'); if (t) t.textContent = CHOOSER_I18N.title[lang] || CHOOSER_I18N.title.de;
    const s = mc.querySelector('.mc-sub'); if (s) s.textContent = CHOOSER_I18N.sub[lang] || CHOOSER_I18N.sub.de;
    const cb = mc.querySelector('#mcPickClassic'); if (cb) cb.textContent = CHOOSER_I18N.classicBtn[lang] || CHOOSER_I18N.classicBtn.de;
    const kb = mc.querySelector('#mcPickKids'); if (kb) kb.textContent = CHOOSER_I18N.kidsBtn[lang] || CHOOSER_I18N.kidsBtn.de;
    refreshLangBar();
  }

  function clearNativeVoiceQueue() {
    try {
      const v = rally && rally.audio && rally.audio.voice;
      if (v && typeof v.clear === 'function') v.clear();
    } catch {}
  }

  function ensureKidsVoiceForMenu() {
    if (lang === 'de' && voiceMode === 'original') setVoiceMode('deRadio');
    else if (voiceMode === 'deRadio') retryLoadGermanSpriteOnce();
  }

  function setLang(code: string) {
    if (!LANGS[code]) return;
    stopAllTts();
    clearNativeVoiceQueue();
    lang = code;
    if (lang === 'en' && voiceMode === 'deRadio') voiceMode = 'original';
    try { localStorage.setItem('wr.lang', code); } catch {}
    try { localStorage.setItem('wr.voiceMode', voiceMode); } catch {}
    if (lang !== 'en' || voiceMode === 'tts') refreshVoices();
    applyDomTranslation();
    updateButtonLabels();
    translateModeChooserLabels();
    try { window.dispatchEvent(new CustomEvent('wr-lang-change', { detail: { lang: lang } })); } catch {}
  }

  function setVoiceMode(mode: string) {
    if (mode !== 'original' && mode !== 'tts' && mode !== 'deRadio') return;
    stopAllTts();
    clearNativeVoiceQueue();
    voiceMode = mode;
    try { localStorage.setItem('wr.voiceMode', voiceMode); } catch {}
    if (voiceMode === 'tts') refreshVoices();
    if (voiceMode === 'deRadio') retryLoadGermanSpriteOnce();
    try { window.dispatchEvent(new CustomEvent('wr-voice-mode-change', { detail: { mode: voiceMode } })); } catch {}
  }

  function updateButtonLabels() {
    refreshLangBar();
    const mb = document.getElementById('wrBtnModeSwitch');
    // Leave mode switch owned by cloudSocial; update only our language button
  }

  // Add compact language button to social card (next to Kids switch or below)
  function ensureBarLangBtn() {
    const bar = document.getElementById('wrSocialBar');
    if (!bar || document.getElementById('wrBtnLang')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wr-pill';
    btn.id = 'wrBtnLang';
    btn.style.cssText = 'width:100%;font-weight:700;';
    btn.textContent = `Sprache: ${lang.toUpperCase()}`;
    btn.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); openLangModal(false); });
    bar.appendChild(btn);
    bar.__wrSocialBarButtonsAdded = true;
  }

  let langModalFromKids = false;
  function openLangModal(fromKids?: boolean) {
    if (fromKids !== undefined) langModalFromKids = fromKids;
    // Reuse existing modal shell from cloudSocial if available, else own modal
    const cloud = (window as any).__wrCloud;
    // Build a dedicated simple modal overlay to avoid touching cloud modal internals
    let ov = document.getElementById('wrLangModal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'wrLangModal';
      const mStyle = document.createElement('style');
      mStyle.textContent = `
#wrLangModal{height:var(--wr-vh,100dvh);align-items:flex-start!important;justify-content:center!important;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#wrLangModal .wl-card{margin:auto;width:100%;max-width:480px;box-sizing:border-box}
@media (pointer:coarse){#wrLangModal{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(6,9,12,.9)!important}}
@media (max-width:420px){.wr-lang-bar .wl-full{display:none}.wr-lang-bar .wl-short{display:inline}}
@media (orientation:landscape) and (max-height:540px){
  #wrLangModal .wl-card{padding:12px 16px!important;max-width:760px!important}
  #wrLangModal h2{font-size:19px!important;margin:0 0 3px!important}
  #wrLangModal .wl-sub{font-size:12px!important;margin:0 0 8px!important}
  #wrLangList{grid-template-columns:repeat(5,1fr)!important;gap:6px!important}
  #wrLangList button{padding:8px 6px!important;font-size:12px!important;flex-direction:column;gap:2px}
  #wrLangList button span:last-child{font-size:10px!important}
  #wrVoiceControls{grid-template-columns:1fr 1fr!important;gap:8px!important;margin-top:8px!important;padding:9px!important}
  #wrVoiceControls label:nth-child(3){grid-column:1/3}
  #wrLangVoiceInfo{display:none}
}
`;
      document.head.appendChild(mStyle);
      ov.style.cssText = 'position:fixed;inset:0;z-index:135;background:rgba(6,9,12,.88);display:none;align-items:flex-start;justify-content:center;padding:14px;font-family:system-ui,-apple-system,sans-serif;color:#f2f0ea';
      ov.innerHTML = `
        <div class="wl-card" style="width:100%;max-width:480px;background:#12171c;border:1px solid rgba(255,255,255,.2);border-radius:16px;padding:22px;box-shadow:0 24px 70px rgba(0,0,0,.55)">
          <h2 style="margin:0 0 6px;font-size:24px">Sprache / Language</h2>
          <p class="wl-sub" style="margin:0 0 12px;color:#aab6bd;font-size:13px;line-height:1.4">Menüsprache wählen – der Beifahrer kann unabhängig davon auf Englisch die echte Originalstimme sprechen.</p>
          <div id="wrLangList" style="display:grid;gap:8px"></div>
          <div id="wrVoiceControls" style="margin-top:12px;display:grid;gap:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px">
            <label style="display:grid;gap:5px;font-size:12px;font-weight:700;color:#c8d2d8">Beifahrer-Stimme / Co-driver voice
              <select id="wrVoiceModeSel" style="width:100%;padding:9px 10px;border-radius:8px;border:1px solid rgba(242,194,48,.4);background:#0e1318;color:#f2f0ea;font:600 13px system-ui,sans-serif">
                <option value="original">Original-Beifahrer (englische Aufnahme, empfohlen)</option>
                <option value="tts">Systemstimme (TTS in Menüsprache)</option>
                <option value="deRadio">Deutsche Funk-Aufnahme (Headset-Klang)</option>
              </select>
            </label>
            <label style="display:grid;gap:5px;font-size:12px;font-weight:700;color:#c8d2d8">Stimme wählen / Voice
              <select id="wrVoiceSelect" style="width:100%;padding:9px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:#0e1318;color:#f2f0ea;font:600 13px system-ui,sans-serif"></select>
            </label>
            <label style="display:grid;gap:5px;font-size:12px;font-weight:700;color:#c8d2d8">Stimmstil / Style
              <select id="wrVoiceStyleSel" style="width:100%;padding:9px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:#0e1318;color:#f2f0ea;font:600 13px system-ui,sans-serif">
                <option value="sport">Rallye-Beifahrer (schnell & energisch)</option>
                <option value="calm">Ruhig & tief</option>
                <option value="bright">Hell & aufgeregt</option>
              </select>
            </label>
            <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:#f2f0ea;cursor:pointer;min-height:28px">
              <input type="checkbox" id="wrRadioFxChk" style="width:20px;height:20px;accent-color:#f2c230" />
              Funk-Effekt (Walkie-Talkie Klang & Klicks)
            </label>
          </div>
          <div id="wrLangVoiceInfo" style="margin-top:12px;font-size:12px;color:#9aa6ad;line-height:1.5"></div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button type="button" id="wrLangTest" style="flex:1;padding:12px;border-radius:9px;border:none;background:#23a34a;color:#fff;font:800 14px system-ui,sans-serif;cursor:pointer">Stimme testen</button>
            <button type="button" id="wrLangClose" style="padding:12px 18px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#f2f0ea;font:700 14px system-ui,sans-serif;cursor:pointer">OK</button>
          </div>
        </div>`;
      document.body.appendChild(ov);
      ov.querySelector('#wrLangClose').addEventListener('click', () => { ov.style.display = 'none'; });
      ov.addEventListener('click', (ev) => { if (ev.target === ov) ov.style.display = 'none'; });
      ov.querySelector('#wrLangTest').addEventListener('click', () => {
        stopAllTts();
        testVoiceNow();
      });
      const modeSel = ov.querySelector('#wrVoiceModeSel') as HTMLSelectElement;
      modeSel.addEventListener('change', () => {
        setVoiceMode(modeSel.value);
        openLangModal(langModalFromKids);
        testVoiceNow();
      });
      const voiceSel = ov.querySelector('#wrVoiceSelect') as HTMLSelectElement;
      voiceSel.addEventListener('change', () => {
        if (voiceSel.value === '__original__') {
          setVoiceMode('original');
        } else {
          try { localStorage.setItem('wr.ttsVoice.' + lang, voiceSel.value); } catch {}
          setVoiceMode('tts');
        }
        refreshVoices();
        updateVoiceInfo();
        testVoiceNow();
      });
      const styleSel = ov.querySelector('#wrVoiceStyleSel') as HTMLSelectElement;
      styleSel.value = voiceStyle;
      styleSel.addEventListener('change', () => {
        voiceStyle = styleSel.value in STYLE_PROFILES ? styleSel.value : 'sport';
        try { localStorage.setItem('wr.voiceStyle', voiceStyle); } catch {}
        if (useOriginalVoice()) testOriginalVoice();
        else { stopAllTts(); testVoiceNow(); }
      });
      const radioChk = ov.querySelector('#wrRadioFxChk') as HTMLInputElement;
      radioChk.checked = (window as any).__wrSound ? (window as any).__wrSound.radioOn() : true;
      radioChk.addEventListener('change', () => {
        (window as any).__wrSound?.setRadio(radioChk.checked);
        if (useOriginalVoice()) testOriginalVoice();
        else { stopAllTts(); testVoiceNow(); }
      });
    }
    const list = ov.querySelector('#wrLangList') as HTMLElement;
    list.innerHTML = ORDER.map((code) => {
      const on = code === lang;
      return `<button type="button" data-l="${code}" style="display:flex;justify-content:space-between;align-items:center;padding:13px 15px;border-radius:10px;border:2px solid ${on ? '#f2c230' : 'rgba(255,255,255,.16)'};background:${on ? 'rgba(242,194,48,.16)' : 'rgba(255,255,255,.05)'};color:#f2f0ea;font:700 15px system-ui,sans-serif;cursor:pointer"><span>${LANGS[code].label}</span><span style="font-size:12px;opacity:.8">${LANGS[code].bcp}${on ? ' ✓' : ''}</span></button>`;
    }).join('');
    list.querySelectorAll('button[data-l]').forEach((b: HTMLElement) => {
      b.addEventListener('click', () => {
        const code = b.dataset.l;
        setLang(code);
        if (langModalFromKids) {
          if (code === 'de') setVoiceMode('deRadio');
          else if (code === 'en') setVoiceMode('original');
          else setVoiceMode('tts');
        }
        openLangModal(langModalFromKids);
        testVoiceNow();
      });
    });
    const modeSel = ov.querySelector('#wrVoiceModeSel') as HTMLSelectElement;
    if (modeSel) modeSel.value = voiceMode;
    const voiceSel = ov.querySelector('#wrVoiceSelect') as HTMLSelectElement;
    const pool = voicePoolFor(lang);
    if (useOriginalVoice()) {
      voiceSel.innerHTML = `<option value="__original__">Original Rallye-Stimme (Aufnahme)</option>`;
      voiceSel.value = '__original__';
      voiceSel.disabled = true;
    } else if (useDeSamples()) {
      voiceSel.innerHTML = `<option value="__de_samples__">Deutsche Aufnahme (Funkprofil, Headset)</option>`;
      voiceSel.value = '__de_samples__';
      voiceSel.disabled = true;
    } else if (lang === 'en') {
      voiceSel.innerHTML = `<option value="__original__">Original Rallye-Stimme (Aufnahme)</option>` +
        pool.map((v) => `<option value="${String(v.voiceURI || v.name).replace(/"/g, '&quot;')}">${String(v.name).replace(/</g, '&lt;')} (${v.lang})</option>`).join('');
      voiceSel.value = savedVoiceUri('en') || '__original__';
      if (voiceSel.selectedIndex < 0) voiceSel.selectedIndex = 0;
      voiceSel.disabled = !ttsSupported;
    } else {
      voiceSel.innerHTML = pool.map((v) => `<option value="${String(v.voiceURI || v.name).replace(/"/g, '&quot;')}">${String(v.name).replace(/</g, '&lt;')} (${v.lang})</option>`).join('');
      const curV = chosenVoices[lang];
      voiceSel.value = savedVoiceUri(lang) || (curV ? String(curV.voiceURI || curV.name) : '');
      if (voiceSel.selectedIndex < 0 && voiceSel.options.length) voiceSel.selectedIndex = 0;
      if (!pool.length) voiceSel.innerHTML = `<option value="">Automatische Systemstimme (${LANGS[lang].bcp})</option>`;
      voiceSel.disabled = !ttsSupported;
    }
    (ov.querySelector('#wrVoiceStyleSel') as HTMLSelectElement).value = voiceStyle;
    updateVoiceInfo();
    ov.style.display = 'flex';
  }

  function updateVoiceInfo() {
    const ov = document.getElementById('wrLangModal');
    if (!ov) return;
    const info = ov.querySelector('#wrLangVoiceInfo') as HTMLElement;
    const v = chosenVoices[lang];
    if (useDeSamples()) {
      info.textContent = `Aktiv: Deutsche Beifahrer-Aufnahme über die Original-Sample-Engine mit Rallye-Funkfilter, Kompression und Push-to-Talk-Klicks (Headset-Klang, offline-fähig).`;
    } else if (useOriginalVoice()) {
      info.textContent = `Aktiv: echte aufgenommene englische Co-Piloten-Stimme (Original-Aufnahme, Funkfilter) – auch wenn die Menüs auf ${LANGS[lang].label} stehen. Für eine gesprochene Stimme in der Menüsprache oben auf „Systemstimme (TTS)“ umstellen.`;
    } else {
      info.textContent = v
        ? `Gewählte Stimme: ${v.name} (${v.lang}) – lokale Systemstimme. Schnelle Beifahrer-Aussprache mit Funk-Rauschen & Klick beim Ein-/Ausschalten.`
        : (ttsSupported ? `Sprache ${LANGS[lang].bcp}: Systemstimme wird automatisch gewählt.` : 'Dieser Browser unterstützt keine Sprachsynthese.');
    }
  }

  function testOriginalVoice() {
    try {
      (window as any).__wrSound?.unlock();
      if (rawOrigSay && rally.audio) {
        rawOrigSay.call(rally.audio, ['left 3', 'into', 'right 2 long'], { urgent: false });
        return;
      }
    } catch {}
    if (ttsSupported) {
      try {
        const u = new SpeechSynthesisUtterance('Left three tightens, into right two long.');
        u.lang = 'en-GB'; u.rate = 1.2;
        speechSynthesis.speak(u);
      } catch {}
    }
  }

  function testVoiceNow() {
    if (useOriginalVoice()) { testOriginalVoice(); return; }
    if (useDeSamples()) {
      try { (window as any).__wrSound?.unlock(); } catch {}
      if (rally.audio && rally.audio.voiceOn === false) return;
      const r = sayGermanSamples(['left 3 long tightens', 'into', 'd50', 'right 2'], { urgent: false });
      if (r || !deLoadFailed) return;
    }
    const text = lang === 'en'
      ? 'Left three long tightens, 50 meters, right two'
      : translateCall(['left 3 long tightens', 'into', 'd50', 'right 2'], lang);
    if (!ttsSupported) return;
    try {
      stopAllTts();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = LANGS[lang].bcp;
      if (chosenVoices[lang]) u.voice = chosenVoices[lang];
      u.rate = profile().baseRate;
      u.pitch = profile().pitch;
      u.volume = isSilentTtsTest() ? 0 : 1;
      const info = { text, lang: u.lang, voice: u.voice ? u.voice.name : null, started: false, ended: false, test: true };
      spokenLog.push(info);
      const snd = (window as any).__wrSound;
      try { snd && snd.pttClick(false); } catch {}
      u.onstart = () => { info.started = true; try { snd && snd.setHiss(true); } catch {} };
      u.onend = () => { info.ended = true; try { snd && snd.setHiss(false); } catch {} try { snd && snd.pttClick(true); } catch {} };
      u.onerror = () => { info.ended = true; try { snd && snd.setHiss(false); } catch {} };
      speechSynthesis.speak(u);
    } catch {}
  }

  // Poll helper to add language button into social card & bars once DOM exists
  setInterval(() => { ensureLanguageBars(); ensureBarLangBtn(); }, 500);
  setTimeout(() => {
    ensureLanguageBars();
    ensureBarLangBtn();
    applyDomTranslation();
    translateModeChooserLabels();
  }, 800);

  document.addEventListener('visibilitychange', () => { if (document.hidden) stopAllTts(); });
  window.addEventListener('pagehide', () => stopAllTts());
  window.addEventListener('beforeunload', () => stopAllTts());

  // Close language modal with Escape before other handlers
  window.addEventListener('keydown', (ev) => {
    const ov = document.getElementById('wrLangModal');
    if (ov && ov.style.display === 'flex' && ev.code === 'Escape') {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      ov.style.display = 'none';
    }
  }, true);

  if (voiceMode === 'deRadio') retryLoadGermanSpriteOnce();

  const api = {
    get: () => lang,
    set: (c: string) => setLang(c),
    getVoiceMode: () => voiceMode,
    setVoiceMode: (m: string) => setVoiceMode(m),
    isOriginalVoice: () => useOriginalVoice(),
    useDeSamples: () => useDeSamples(),
    isDeSpeaking: () => !!(deJu && deJu.speaking),
    ensureKidsVoiceForMenu: () => ensureKidsVoiceForMenu(),
    deVoiceDiag: () => ({ voiceMode, lang, loaded: !!(deJu && deJu.b && deJu.b[0]), stems: deJu && deJu.ix ? Object.keys(deJu.ix).length : 0, bufferDur: deJu && deJu.b && deJu.b[0] ? +deJu.b[0].duration.toFixed(2) : 0, speaking: !!(deJu && deJu.speaking), qLen: deJu && deJu.q ? deJu.q.length : 0, outIsVoiceIn: !!(deJu && rally.audio && deJu.out === rally.audio.n.voiceIn), lastPhrases: deJu ? deJu.lastPhrases || [] : [], loadFailed: deLoadFailed }),
    codes: () => ORDER.slice(),
    langs: () => Object.fromEntries(Object.entries(LANGS).map(([k, v]) => [k, v.label])),
    translate: (t: any, code?: string) => translateCall(t, code || lang),
    spokenLog: () => spokenLog.slice(),
    voicesFor: (code: string) => voicesCache.filter((v) => v.lang && v.lang.toLowerCase().startsWith(LANGS[code] ? LANGS[code].prefix : code)).length,
    chosenVoice: (code?: string) => { const c = code || lang; return chosenVoices[c] ? { name: chosenVoices[c].name, lang: chosenVoices[c].lang, voiceURI: chosenVoices[c].voiceURI } : null; },
    setVoice: (voiceUri: string, code?: string) => {
      const c = code || lang;
      try { localStorage.setItem('wr.ttsVoice.' + c, voiceUri || ''); } catch {}
      refreshVoices();
    },
    setStyle: (s: string) => { if (STYLE_PROFILES[s]) { voiceStyle = s; try { localStorage.setItem('wr.voiceStyle', s); } catch {} } },
    getStyle: () => voiceStyle,
    radioOn: () => (window as any).__wrSound ? (window as any).__wrSound.radioOn() : true,
    ttsSupported: () => ttsSupported,
    applyUi: () => applyDomTranslation(),
    openModal: () => openLangModal(false),
    closeModal: () => { const ov = document.getElementById('wrLangModal'); if (ov) ov.style.display = 'none'; },
  };
  (window as any).__wrLang = api;
  return api;
}
