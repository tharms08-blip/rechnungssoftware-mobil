// Gemeinsames Datenformat des Abgleichs (Formatversion 1).
// Dieselben Namen und Felder benutzt das Desktop-Programm (src/mobil/format.py).

export const APP_VERSION = '1.1.3';
export const FORMAT_VERSION = 1;
export const KOPF_DATEI = 'rs-sync.json';
export const PRUEFTEXT = 'rechnungssoftware';
export const PRUEF_PFAD = 'rs-sync.json#pruefwert';
export const KDF_NAME = 'PBKDF2-HMAC-SHA256';
export const KDF_ITERATIONEN = 600000;
export const MIN_PASSWORT = 10;

export const ORDNER = { fahrt: 'fahrten', ausgabe: 'ausgaben', rechnung: 'rechnungen', beleg: 'belege' };
export const ENDUNG = '.enc';
export const KM_PAUSCHALE = 0.30;   // € je gefahrenem Kilometer (Privatwagen)

// Angelehnt an die Positionen der Anlage EÜR – dieselbe Liste wie am Rechner
// (src/mobil/format.py).
export const KATEGORIEN = [
  ['waren', 'Waren & Material'],
  ['fremdleistung', 'Fremdleistungen (Labor, Druckerei, Zweitfotograf)'],
  ['gwg', 'Geräte bis 800 € netto'],
  ['afa', 'Anschaffung über 800 € netto (Abschreibung)'],
  ['raum', 'Raumkosten (Studio-Miete)'],
  ['telefon', 'Telefon & Internet'],
  ['reise', 'Reise (Übernachtung, Parken, Bahn)'],
  ['fortbildung', 'Fortbildung'],
  ['beratung', 'Steuerberatung & Buchführung'],
  ['geraetemiete', 'Geräte mieten & leasen'],
  ['versicherung', 'Versicherungen & Beiträge'],
  ['edv', 'Software & EDV'],
  ['arbeitsmittel', 'Büromaterial, Porto, Fachliteratur'],
  ['werbung', 'Werbung & Webseite'],
  ['sonstiges', 'Sonstiges'],
];
// Frühere Schlüssel (App 1.0) → neue
const ALTE_KATEGORIEN = { material: 'waren', ausstattung: 'gwg', buero: 'arbeitsmittel', software: 'edv', miete: 'raum' };
// Unbekannte Kategorien (von einer neueren Version am Rechner) bleiben unverändert erhalten.
export const kategorieNeu = (k) => ALTE_KATEGORIEN[k] || k || 'sonstiges';
export const kategorieBekannt = (k) => KATEGORIEN.some(([s]) => s === k);
export const kategorieName = (k) => (KATEGORIEN.find(([s]) => s === kategorieNeu(k)) || [, 'Sonstiges'])[1];

export const pfad = (art, id) => `${ORDNER[art]}/${id}${ENDUNG}`;
export const idAusPfad = (p) => p.slice(p.lastIndexOf('/') + 1, -ENDUNG.length);
export const artAusPfad = (p) => {
  const ordner = p.slice(0, p.indexOf('/'));
  return Object.keys(ORDNER).find((a) => ORDNER[a] === ordner) || null;
};

export const jetzt = () => new Date().toISOString().slice(0, 19) + 'Z';
export const heute = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const neueId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

// ── Anzeige ────────────────────────────────────────────────────────────────
const EURO = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const ZAHL = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
export const euro = (n) => EURO.format(Number(n) || 0);
export const km = (n) => `${ZAHL.format(Number(n) || 0)} km`;
export const datumKurz = (iso) => {
  const [j, m, t] = String(iso || '').split('-');
  return t ? `${t}.${m}.${j}` : '';
};
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August',
  'September', 'Oktober', 'November', 'Dezember'];
export const monatLang = (iso) => {
  const [j, m] = String(iso || '').split('-');
  return `${MONATE[Number(m) - 1] || ''} ${j}`;
};
// „12,5" und „12.5" gelten beide; Unsinn ergibt NaN
export const zahlLesen = (text) => {
  const t = String(text ?? '').trim().replace(/\s/g, '').replace(',', '.');
  return t === '' || !/^-?\d*\.?\d+$/.test(t) ? NaN : Math.round(Number(t) * 100) / 100;
};
