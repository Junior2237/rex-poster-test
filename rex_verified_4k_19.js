/*
 * Rex — Verified 4K Collection (19 titles)
 * Standalone, fixed collection with complete eight-poster rotation. No charts, substitutions or artwork lookups.
 * Original landscape key art; 3840 x 2160, embedded titles.
 * Latest recommendations first on launch. Two complete groups per cycle; carry three forward. No changes to other widgets.
 */
var WidgetMetadata = {
  id: "junior.rex.verified.4k.19",
  title: "Apple TV — Verified 4K Collection",
  description: "19 fixed 3840×2160 titled artworks, rotating in complete groups of eight. Two groups per cycle; the other three go first next cycle.",
  author: "Junior",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  modules: [{
    id: "verified-4k-19",
    title: "Verified 4K — 19 Titles",
    functionName: "loadVerified4KTitles",
    cacheDuration: 60,
    params: []
  }]
};

// title, media type, TMDB ID, release date, direct original artwork URL
var VERIFIED_TITLES = [
  ["Heart of the Beast","movie",1263337,"2026-09-23","https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/a7/c0/2e/a7c02e3f-c40d-7589-75c2-30154d714d4e/Heart_of_the_Beast_EN_3840x2160__U00281_U0029.jpg/3840x2160.jpg"],
  ["Juror #2","movie",1106739,"2024-10-30","https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/ad/86/48/ad864808-279f-4dce-03ea-420442ac5999/Juror2_H_DD_KA_TT_CVRART_3840x2160_300dpi_EN.png/3840x2160.jpg"],
  ["Spider-Man: Brand New Day","movie",969681,"2026-07-29","https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/45/e1/96/45e19627-1c3e-46b5-8783-d33c88424a75/DP_10459863_SPIDER-MANBRANDNEWDAY_3840x2160_PreorderKeyArt_English.png/3840x2160.jpg"],
  ["The Invite","movie",950028,"2026-06-25","https://is1-ssl.mzstatic.com/image/thumb/Video221/v4/f5/d7/38/f5d738b7-b509-21fe-a0ad-8efd4500ee19/A24-TheInvite-ATV-3840x2160-CoverArt.png/3840x2160.jpg"],
  ["Fixer Upper: Chip Bought a Mansion","tv",339979,"2026-12-27","https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/56/fb/62/56fb6204-3c38-aa6c-9184-14335c8f58ff/iTunes_3840x2160__U00287_U0029.png/3840x2160.jpg"],
  ["Frisco King","tv",296244,"2026-12-18","https://is1-ssl.mzstatic.com/image/thumb/ef0hrd7iEA588guy_0zZqA/3840x2160.jpg"],
  ["Abbott Elementary","tv",125935,"2021-12-07","https://is1-ssl.mzstatic.com/image/thumb/iwLwg_jE-b8EzykrjOBtAA/3840x2160.jpg"],
  ["Verity","movie",1283515,"2026-09-30","https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/87/a1/fb/87a1fb85-fa66-8daa-4115-6e7b6b1d381a/3840x2160_Verity.jpg/3840x2160.jpg"],
  ["Way of the Warrior Kid","movie",1280115,"2026-11-24","https://is1-ssl.mzstatic.com/image/thumb/eH7m7iHp2-a19oDKBT3U_Q/3840x2160.jpg"],
  ["Mayday","movie",1137844,"2026-09-03","https://is1-ssl.mzstatic.com/image/thumb/ZUCp6pyyffalTQpg4UESLQ/3840x2160.jpg"],
  ["Shrek Forever After","movie",10192,"2010-05-16","https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt5ca4c3d80e4bb2fe/6ae4f3f271d087cd42003f67/ShrekForeverAfter_3840x2160_keyart_mobile.jpg"],
  ["The Fall and Rise of Reggie Dinkins","tv",291334,"2026-01-18","https://is1-ssl.mzstatic.com/image/thumb/nNwdYxPefkQknL0RCezsIQ/3840x2160.jpg"],
  ["Bad Monkey","tv",130853,"2024-08-13","https://is1-ssl.mzstatic.com/image/thumb/eq7iRl26jcc6C4bwg1EFug/3840x2160.jpg"],
  ["Stick","tv",248830,"2025-06-03","https://is1-ssl.mzstatic.com/image/thumb/gD2nkS48TPHC5Q2pgbWFaA/3840x2160.jpg"],
  ["12 12 12","tv",254630,"2026-11-12","https://is1-ssl.mzstatic.com/image/thumb/dgzoX-w3RJNBmMjLzFCfpw/3840x2160.jpg"],
  ["The Odyssey","movie",1368337,"2026-07-15","https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blte52a903d095cd8b6/6acd0e9e04e8522ff87cfbb4/TheOdyssey_keyart_mobile_3840x2160.jpg"],
  ["One Night Only","movie",1433367,"2026-08-06","https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/bltd20858eb6e75fa9b/6a95f6d6d62e113611e3766a/OneNightOnly_keyart_mobile_3840x2160.jpg"],
  ["Sense and Sensibility","movie",1503762,"2026-09-23","https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blta2603fa579299c87/6ac58959d05602815e2945ae/SenseandSensibility_keyart_mobile_3840x2160.jpg"],
  ["The Super Mario Galaxy Movie","movie",1226863,"2026-04-01","https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt8eeb12ea714f4781/69f24ef3709dafd0e62ab1b3/TheSuperMarioGalaxyMovie_keyart_mobile_3840x2160.jpg"]
];

// Rex Top Shelf displays at most eight cards. Keep a request-driven cursor
// rather than returning the same 19 in the same order on every refresh.
// Two complete groups are one cycle. The unshown three lead the next cycle;
// walking the circular roster ensures all 19 appear before any title repeats.
var VERIFIED_GROUP_SIZE = 8;
var VERIFIED_GROUPS_PER_CYCLE = 2;
var VERIFIED_ROTATION_MS = 30000;
var VERIFIED_ROTATION_NAMESPACE = "junior.rex.verified.4k.19.rotation";
var VERIFIED_ROTATION_KEY = "complete-groups-v1";
var verifiedRotationMemory = null;

function verifiedRosterSignature() {
  return VERIFIED_TITLES.map(function(row) { return row[1] + ":" + row[2]; }).join("|");
}

function verifiedReadRotation(shared) {
  try {
    if (typeof Widget === "undefined") return null;
    var store = shared ? Widget.sharedCache : Widget.storage;
    if (!store || typeof store.get !== "function") return null;
    var raw = shared ? store.get(VERIFIED_ROTATION_NAMESPACE, VERIFIED_ROTATION_KEY) :
      store.get(VERIFIED_ROTATION_NAMESPACE + ":" + VERIFIED_ROTATION_KEY);
    return typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch (e) { return null; }
}

function verifiedWriteRotation(state, shared) {
  try {
    if (typeof Widget === "undefined") return false;
    var store = shared ? Widget.sharedCache : Widget.storage;
    if (!store || typeof store.set !== "function") return false;
    var raw = JSON.stringify(state);
    if (shared) store.set(VERIFIED_ROTATION_NAMESPACE, VERIFIED_ROTATION_KEY, raw);
    else store.set(VERIFIED_ROTATION_NAMESPACE + ":" + VERIFIED_ROTATION_KEY, raw);
    return true;
  } catch (e) { return false; }
}

function verifiedValidRotation(state, now, roster) {
  return state && state.roster === roster &&
    Number.isInteger(state.start) && state.start >= 0 && state.start < VERIFIED_TITLES.length &&
    Number.isInteger(state.group) && state.group >= 0 && state.group < VERIFIED_GROUPS_PER_CYCLE &&
    Number.isFinite(state.at) && state.at >= 0 && state.at <= now;
}

function verifiedNextRotation(now, previous) {
  var roster = verifiedRosterSignature();
  var n = VERIFIED_TITLES.length;
  if (!verifiedValidRotation(previous, now, roster)) {
    return {roster:roster, start:0, group:0, at:now};
  }
  if (now - previous.at < VERIFIED_ROTATION_MS) return previous;
  var group = previous.group + 1;
  var start = previous.start;
  if (group === VERIFIED_GROUPS_PER_CYCLE) {
    group = 0;
    start = (start + VERIFIED_GROUP_SIZE * VERIFIED_GROUPS_PER_CYCLE) % n;
  }
  return {roster:roster, start:start, group:group, at:now};
}

async function loadVerified4KTitles() {
  var now = Date.now(), roster = verifiedRosterSignature();
  var previous = [verifiedRotationMemory, verifiedReadRotation(true), verifiedReadRotation(false)]
    .reduce(function(best, state) {
      return verifiedValidRotation(state, now, roster) && (!best || state.at > best.at) ? state : best;
    }, null);
  var state = verifiedNextRotation(now, previous);
  var sharedSaved = verifiedWriteRotation(state, true);
  var localSaved = verifiedWriteRotation(state, false);
  // If neither persistent store works and the context restarts, use a
  // deterministic time-slot cursor instead of permanently replaying group 1.
  if (!previous && !sharedSaved && !localSaved) {
    var slot = Math.floor(now / VERIFIED_ROTATION_MS);
    state.start = (Math.floor(slot / VERIFIED_GROUPS_PER_CYCLE) % VERIFIED_TITLES.length *
      VERIFIED_GROUPS_PER_CYCLE * VERIFIED_GROUP_SIZE) % VERIFIED_TITLES.length;
    state.group = slot % VERIFIED_GROUPS_PER_CYCLE;
  }
  verifiedRotationMemory = state;
  var offset = state.start + state.group * VERIFIED_GROUP_SIZE;
  var indexes = [];
  for (var i = 0; i < VERIFIED_GROUP_SIZE; i++) indexes.push((offset + i) % VERIFIED_TITLES.length);
  return indexes.map(function (index, position) {
    var row = VERIFIED_TITLES[index];
    var title = row[0], mediaType = row[1], id = row[2];
    var date = row[3], url = row[4];
    return {
      id: id,
      tmdbId: id,
      type: "tmdb",
      mediaType: mediaType,
      title: title,
      year: Number(date.slice(0, 4)),
      releaseDate: date,
      rank: index + 1,
      position: position + 1,
      posterPath: url,
      posterUrl: url,
      detailPoster: url,
      coverUrl: url,
      cleanPosterPath: url,
      faceSafePosterPath: url,
      lockedPosterPath: url,
      backdropPath: url,
      backdropPaths: [url],
      nativePosterOnly: false,
      posterWidth: 3840,
      posterHeight: 2160,
      posterTitleCheck: "ocr-title",
      posterProvider: url.indexOf("contentstack.io") >= 0 ? "Universal Pictures" : "Apple TV"
    };
  });
}
