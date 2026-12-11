/**
 * RHCSA Web Env — leaderboard backend for a Google Sheet (Google Apps Script web app).
 *
 * The trainer sends only: a random browser id, the name the student typed, and how many
 * different tasks that browser has solved. Nothing else (answers, progress, e-mail) is sent.
 *
 * Setup (once):
 *   1. Open a script project: either a Google Sheet → Extensions → Apps Script, or a new project on
 *      script.google.com. Replace the code with this file. Save.
 *      In a project of its own, select the function "setup" and press Run once: it creates the sheet
 *      "RHCSA Leaderboard" in your Drive and prints its link in the log.
 *   2. Deploy → New deployment → type "Web app".
 *        Execute as: Me.   Who has access: Anyone.
 *      Deploy, allow access, copy the "Web app" URL (https://script.google.com/macros/s/…/exec).
 *   3. Put that URL into RATING_URL in index.html.
 *
 * The sheet "Rating" is created on first use: id | name | solved | updated.
 * You can edit or delete rows by hand; a deleted student is added again on their next solved task.
 * To ban a name for good, put it on the "Banned" sheet (one name per row, column A).
 */

const SHEET = 'Rating';
const BANNED = 'Banned';
const MAX_NAME = 40;
const MAX_SOLVED = 5000;
const TOP = 50;

/* The spreadsheet: the one this script is attached to, or (in a project of its own) one it creates once and remembers */
function book_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (err) { /* deleted: make a new one */ }
  }
  const ss = SpreadsheetApp.create('RHCSA Leaderboard');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

/* Run once from the editor: creates the sheet (and asks for permission), logs its link */
function setup() {
  sheet_();
  Logger.log('Leaderboard sheet: ' + book_().getUrl());
}

function sheet_() {
  const ss = book_();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(['id', 'name', 'solved', 'updated']);
    sh.setFrozenRows(1);
    sh.getRange('B:B').setNumberFormat('@');   // names stay text ("007" is not turned into 7)
  }
  return sh;
}

function banned_() {
  const sh = book_().getSheetByName(BANNED);
  if (!sh || sh.getLastRow() < 1) return [];
  return sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]).trim().toLowerCase()).filter(Boolean);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* A name shown to everyone: printable, trimmed, short; a leading = + - @ would make Sheets treat it as a formula */
function cleanName_(s) {
  s = String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
  return s.replace(/^[=+\-@]+/, '').trim();
}

const validId_ = id => /^[a-z0-9]{16,40}$/.test(String(id || ''));

function rows_(sh) {
  const n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, 4).getValues() : [];
}

/* GET ?id=BROWSER_ID → {ok, top:[{name,solved,me}], me:{rank,solved}|null, total} */
function doGet(e) {
  const id = String((e && e.parameter && e.parameter.id) || '');
  const ban = banned_();
  const all = rows_(sheet_())
    .filter(r => r[1] && !ban.includes(String(r[1]).toLowerCase()))
    .map(r => ({ id: String(r[0]), name: String(r[1]), solved: Number(r[2]) || 0, t: new Date(r[3]).getTime() || 0 }))
    .sort((a, b) => b.solved - a.solved || a.t - b.t);
  const i = validId_(id) ? all.findIndex(r => r.id === id) : -1;
  return json_({
    ok: true,
    total: all.length,
    top: all.slice(0, TOP).map(r => ({ name: r.name, solved: r.solved, me: r.id === id })),
    me: i >= 0 ? { rank: i + 1, solved: all[i].solved } : null,
  });
}

/* POST {id, name, solved} → add or update this browser's row;  {id, remove:true} → delete it */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  if (!validId_(d.id)) return json_({ ok: false, error: 'bad id' });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const sh = sheet_();
    const ids = rows_(sh).map(r => String(r[0]));
    const at = ids.indexOf(d.id);
    if (d.remove) {
      if (at >= 0) sh.deleteRow(at + 2);
      return json_({ ok: true, removed: at >= 0 });
    }
    const name = cleanName_(d.name);
    const solved = Math.floor(Number(d.solved));
    if (!name) return json_({ ok: false, error: 'empty name' });
    if (!(solved >= 0 && solved <= MAX_SOLVED)) return json_({ ok: false, error: 'bad count' });
    const row = [d.id, name, solved, new Date()];
    if (at >= 0) sh.getRange(at + 2, 1, 1, 4).setValues([row]);
    else sh.appendRow(row);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
