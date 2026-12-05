
/*
 * TODAY'S TOP 20 — REX
 * Version 3.6.15 — Universal verified textless poster policy
 *
 * Carries title logos through the documented backdropPaths array.
 * Transports the locked portrait as native poster and first backdrop entry; retains the real backdrop in the bundle.
 *
 * Retains the existing:
 * - Two Trakt lists with strict title-logo eligibility
 * - 30-minute module cache
 * - Four-item concurrent metadata batches
 * - Overlapping daily IMDb retrieval with TMDB artwork retrieval
 * - Reuse complete appended TMDB image galleries
 * - Textless-poster preference
 * - TMDB logo retrieval
 * - Genres and network metadata
 * - Permanent textless poster selections; no alternate poster fallback
 *
 * Daily TV Top 20: 85% IMDb / 15% community quality when available.
 * Daily movie Top 20: 90% normalized IMDb / 10% community quality,
 * with outlier verification and community fallback; no substitute titles.
 * Source popularity determines membership and breaks exact score ties.
 * Optional Cinemeta IMDb fallback and per-title diagnostic logging.
 * All five other chart modules retain their existing ranking.
 */

var TRAKT_USER = "junior2237";
var MOVIES_LIST = "today-s-top-20-movies";
var TV_LIST = "today-s-top-20-tv-shows";

var MAX_ITEMS = 20;
var CHART_TARGET = 30;
var CHART_PAGE_SIZE = 40;
var CHART_MAX_PAGES = 2;
var BATCH_SIZE = 4;
var CACHE_SECONDS = 1800;
var ARTWORK_CACHE_SECONDS = 14400;
var DAILY_WORKERS = 6;
var STARTUP_CACHE_PREFIX = "rex-apple-tv-landscape-v2:";

var TMDB_BASE =
  "https://image.tmdb.org/t/p/original";

var NINETIES_CLUB_POSTER =
  "https://images-na.ssl-images-amazon.com/images/" +
  "S/pv-target-images/" +
  "bf057acc5c7dfd6e38315a3fc26a8bf6f6e8a01ebca533f4702752c25d4d4013" +
  "._RI_TTW_.jpg";

var TRAKT_PARAM = {
  name: "traktClientId",
  title: "Trakt Client ID (required)",
  type: "input",
  description: "Enter your Trakt API Client ID.",
  value: ""
};

var WidgetMetadata = {
  id: "junior.apple.tv.trending.titled",
  title: "Apple TV — Trending + Popular Ultra HQ",
  description: "Combined TMDB daily trending movies/TV and popular movies/TV, with previously qualified ranked titles retained. Same-name entries keep the newest qualifying release. Unlimited qualified titles in complete groups of eight, 4K minimum, high-resolution detail coverage required, menu-safe titles, native metadata. No weak fallback.",
  author: "Junior",
  version: "1.6.53",
  requiredVersion: "0.0.1",
  modules: [{id:"apple-tv-trending-titled",title:"Trending + Popular Ultra HQ — Apple TV",functionName:"loadAppleTVTrending",cacheDuration:60,params:[]}]
};

function unwrap(response) {
  var value = response;

  for (var i = 0; i < 3; i++) {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      value.data !== undefined
    ) {
      value = value.data;
    } else {
      break;
    }
  }

  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch (e) {
      return null;
    }
  }

  return value;
}

function positiveId(value) {
  var number = Number(value);

  return (
    Number.isSafeInteger(number) &&
    number > 0
  ) ? number : null;
}

function tmdbPath(value) {
  return (
    typeof value === "string" &&
    /^\/[^/]/.test(value)
  ) ? value : "";
}

function approvedPosterRef(path){return typeof path==='string'&&(/^\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(path)||/^https:\/\/(?:assets\.fanart\.tv|static\.tvmaze\.com|artworks\.thetvdb\.com|(?:www\.)?thetvdb\.com)\/[A-Za-z0-9_./%~-]+\.(?:jpe?g|png|webp)$/i.test(path));}
function tmdbUrl(path){return /^https:\/\/(?:assets\.fanart\.tv|static\.tvmaze\.com|artworks\.thetvdb\.com|(?:www\.)?thetvdb\.com)\/[A-Za-z0-9_./%~-]+\.(?:jpe?g|png|webp)$/i.test(path||'')?path:(path?TMDB_BASE+path:'');}

function errorText(error) {
  return error && error.message
    ? error.message
    : String(error);
}

async function fetchTraktList(
  slug,
  mediaType,
  clientId
) {
  var key = String(clientId || "").trim();

  if (!key) {
    throw new Error("Missing Trakt Client ID.");
  }

  var url =
    "https://api.trakt.tv/users/" +
    encodeURIComponent(TRAKT_USER) +
    "/lists/" +
    encodeURIComponent(slug) +
    "/items";

  var response = await Widget.http.get(url, {
    headers: {
      Accept: "application/json",
      "trakt-api-version": "2",
      "trakt-api-key": key
    },
    params: {
      page: 1,
      limit: 100,
      extended: "full"
    }
  });

  var data = unwrap(response);

  if (
    data &&
    !Array.isArray(data) &&
    Array.isArray(data.items)
  ) {
    data = data.items;
  }

  if (!Array.isArray(data)) {
    throw new Error("Invalid Trakt response.");
  }

  var subjectKey =
    mediaType === "movie" ? "movie" : "show";

  return data
    .filter(function(row) {
      return row && (
        row[subjectKey] ||
        row.type === subjectKey
      );
    })
    .map(function(row, index) {
      var rank = Number(row.rank);

      return {
        row: row,
        rank:
          Number.isInteger(rank) && rank > 0
            ? rank
            : index + 1,
        index: index
      };
    })
    .sort(function(a, b) {
      return a.rank - b.rank || a.index - b.index;
    })
    .slice(0, MAX_ITEMS);
}

function chooseCleanPoster(posters) {
  if (!Array.isArray(posters)) return "";

  // Daily Top 20: prefer the same premium artwork as the editorial charts,
  // but retain the original fallback tiers so ranking membership is unchanged.
  var premium = choosePremiumCleanPoster(posters);
  if (premium) return premium;

  function quality(p) {
    var width = Number(p.width) || 0;
    var height = Number(p.height) || 0;
    var ratio = height ? width / height : 0;
    if (width >= 600 && height >= 900 &&
        ratio >= 0.60 && ratio <= 0.75) return 3;
    if (ratio >= 0.60 && ratio <= 0.75) return 2;
    if (width > 0 && height > width) return 1;
    return 0;
  }

  // Every language-neutral portrait outranks a standard poster.
  // Keep high-resolution, native poster proportions as the first choice.
  var candidates = posters.filter(function(p) {
    return p && p.iso_639_1 === null &&
      tmdbPath(p.file_path) && quality(p) > 0;
  });

  candidates.sort(function(a, b) {
    return quality(b) - quality(a) ||
      (Number(b.vote_average) || 0) - (Number(a.vote_average) || 0) ||
      ((Number(b.width) || 0) * (Number(b.height) || 0)) -
      ((Number(a.width) || 0) * (Number(a.height) || 0));
  });

  return candidates.length ? candidates[0].file_path : "";
}

// Editorial charts: native portrait artwork only, with a resolution floor.
// Also used as the first-choice selector by the Daily Top 20.
function choosePremiumCleanPoster(posters) {
  if (!Array.isArray(posters)) return "";

  function tier(p) {
    if (!p || p.iso_639_1 !== null || !tmdbPath(p.file_path)) return 0;
    var w = Number(p.width) || 0;
    var h = Number(p.height) || 0;
    var ratio = h ? w / h : 0;
    if (ratio < 0.63 || ratio > 0.71) return 0;
    if (w >= 2000 && h >= 3000) return 4;
    if (w >= 1600 && h >= 2400) return 3;
    if (w >= 1200 && h >= 1800) return 2;
    if (w >= 1000 && h >= 1500) return 1;
    return 0;
  }

  var candidates = posters.filter(function(p) {
    return tier(p) > 0;
  });

  candidates.sort(function(a, b) {
    return tier(b) - tier(a) ||
      ((Number(b.width) || 0) * (Number(b.height) || 0)) -
      ((Number(a.width) || 0) * (Number(a.height) || 0)) ||
      (Number(b.vote_average) || 0) - (Number(a.vote_average) || 0) ||
      (Number(b.vote_count) || 0) - (Number(a.vote_count) || 0);
  });

  return candidates.length ? candidates[0].file_path : "";
}

function chooseCleanBackdrop(backdrops) {
  if (!Array.isArray(backdrops)) return "";
  var candidates = backdrops.filter(function(p) {
    return p && p.iso_639_1 === null && tmdbPath(p.file_path) &&
      Number(p.width) > 0 && Number(p.height) > 0;
  });
  candidates.sort(function(a,b) {
    return (Number(b.height)||0) - (Number(a.height)||0) ||
      (Number(b.vote_average)||0) - (Number(a.vote_average)||0) ||
      (Number(b.width)||0) - (Number(a.width)||0);
  });
  return candidates.length ? candidates[0].file_path : "";
}

function chooseStandardPoster(posters) {
  if (!Array.isArray(posters)) {
    return "";
  }

  var candidates = posters.filter(function(p) {
    return p && tmdbPath(p.file_path);
  });

  candidates.sort(function(a, b) {
    var aEn = a.iso_639_1 === "en" ? 1 : 0;
    var bEn = b.iso_639_1 === "en" ? 1 : 0;

    if (aEn !== bEn) {
      return bEn - aEn;
    }

    var areaA =
      (Number(a.width) || 0) *
      (Number(a.height) || 0);

    var areaB =
      (Number(b.width) || 0) *
      (Number(b.height) || 0);

    return areaB - areaA;
  });

  return candidates.length
    ? candidates[0].file_path
    : "";
}

function logoFit(record){
 var w=Number(record.width),h=Number(record.height);
 if(!(w>0&&h>0))return -1;
 // A representative Top 20 logo region: 230 x 92 logical pixels.
 // Balance visible width and height; don't equate pixel count with legibility.
 var r=w/h,target=3.2;
 var fill=Math.min(r/target,target/r);
 var resolution=Math.min(1,w/460,h/144);
 return 0.85*fill+0.15*resolution;
}

function chooseLogoCandidates(logos,top20){
 if(!Array.isArray(logos))return [];
 var candidates=logos.filter(function(logo){
  return logo&&tmdbPath(logo.file_path)&&/\.png$/i.test(logo.file_path);
 });
 function languageScore(logo){return logo.iso_639_1==="en"?3:logo.iso_639_1==null?2:1;}
 candidates.sort(function(a,b){
  return languageScore(b)-languageScore(a)||
    (top20?logoFit(b)-logoFit(a):0)||
    ((Number(b.width)||0)*(Number(b.height)||0))-((Number(a.width)||0)*(Number(a.height)||0));
 });
 var paths=[];
 candidates.forEach(function(logo){if(paths.indexOf(logo.file_path)<0&&paths.length<5)paths.push(logo.file_path);});
 return paths;
}

function chooseLogo(logos){return chooseLogoCandidates(logos)[0]||"";}

async function fetchGallery(
  mediaType,
  tmdbId,
  languageFilter
) {
  var params = {};

  if (languageFilter) {
    params.include_image_language =
      languageFilter;
  }

  var response = await Widget.tmdb.get(
    mediaType + "/" + tmdbId + "/images",
    { params: params }
  );

  return unwrap(response);
}

function startupCacheRead(key, maxAge) {
  try {
    if (!Widget.storage || typeof Widget.storage.get !== "function") return null;
    var raw = Widget.storage.get(STARTUP_CACHE_PREFIX + key);
    var entry = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!entry || typeof entry.at !== "number" || Date.now() - entry.at < 0 ||
        Date.now() - entry.at >= maxAge * 1000) return null;
    return entry.value == null ? null : entry.value;
  } catch (e) { return null; }
}

function startupCacheWrite(key, value) {
  try {
    if (!Widget.storage || typeof Widget.storage.set !== "function") return;
    Widget.storage.set(STARTUP_CACHE_PREFIX + key, JSON.stringify({ at: Date.now(), value: value }));
  } catch (e) { /* Cache failure must never block normal loading. */ }
}

function startupCachePrune() {
  try {
    if (!Widget.storage || typeof Widget.storage.keys !== "function" ||
        typeof Widget.storage.remove !== "function") return;
    var keys = Widget.storage.keys();
    if (!Array.isArray(keys)) return;
    var own = keys.filter(function(key) { return String(key).indexOf(STARTUP_CACHE_PREFIX + "art:") === 0; });
    if (own.length <= 400) return;
    var entries = own.map(function(key) {
      try {
        var raw = Widget.storage.get(key);
        var entry = typeof raw === "string" ? JSON.parse(raw) : raw;
        return {key:key, at:entry && Number(entry.at) || 0};
      } catch(e) { return {key:key, at:0}; }
    }).sort(function(a,b) { return a.at-b.at; });
    entries.slice(0, entries.length - 300).forEach(function(entry) { Widget.storage.remove(entry.key); });
  } catch (e) { /* Optional maintenance only. */ }
}

async function loadCachedRow(key, target, loader) {
  // The manifest version participates in the row-cache identity so a new
  // scheduled selection cannot be hidden by the module's old cached list.
  var manifest=await faceManifest();
  key="locked-v3618:"+key;
  if(manifest&&manifest.generatedAt)key+=":"+manifest.generatedAt;
  var cached = startupCacheRead("row:" + key, CACHE_SECONDS);
  if (Array.isArray(cached) && cached.length === target) return cached;
  var started = Date.now();
  var rows = await loader();
  if (Array.isArray(rows) && rows.length === target) {
    startupCacheWrite("row:" + key, rows);
    startupCachePrune();
  }
  if (typeof console !== "undefined" && typeof console.log === "function") {
    console.log("Rex load " + key + ": " + (Date.now() - started) + "ms");
  }
  return rows;
}

async function getArtwork(mediaType, tmdbId, title, premiumPortrait) {
  var key = "art:" + mediaType + ":" + tmdbId + ":" + (premiumPortrait ? "premium-logo361" : "standard-logo361");
  var cached = startupCacheRead(key, ARTWORK_CACHE_SECONDS);
  if (cached && cached.logo && cached.cleanPoster && Array.isArray(cached.genres)) return cached;
  var artwork = await getArtworkUncached(mediaType, tmdbId, title, premiumPortrait);
  if (artwork && artwork.logo && artwork.cleanPoster && Array.isArray(artwork.genres)) {
    startupCacheWrite(key, artwork);
  }
  return artwork;
}

async function getArtworkUncached(
  mediaType,
  tmdbId,
  title,
  premiumPortrait
) {
  var selectCleanPoster = chooseCleanPoster;
  var result = {
    standardPoster: "",
    titledPoster: null,
    appleLandscape: null,
    cleanPoster: "",
    cleanBackdrop: "",
    logo: "",
    logos: [],
    cleanPosterAlternates: [],
    backdrop: "",
    genres: [],
    network: "",
    networkLogo: "",
    rating: null,
    votes: null,
    releaseDate: ""
  };

  // The regular daily movie renderer requires distinct artwork entries.
  // A clean backdrop identical to the primary backdrop is not transportable
  // in the three-image bundle. Prefer a different clean backdrop instead.
  function selectRailBackdrop(backdrops) {
    if (mediaType !== "movie" || premiumPortrait) return chooseCleanBackdrop(backdrops);
    if (!Array.isArray(backdrops)) return "";
    return chooseCleanBackdrop(backdrops.filter(function(p) {
      return p && tmdbPath(p.file_path) !== result.backdrop &&
        tmdbPath(p.file_path) !== result.standardPoster;
    }));
  }

  var images = null;
  var allLogoRecords = [];
  var allPosterRecords = [];
  var allBackdrops = [];
  function collectBackdrops(list){if(Array.isArray(list))allBackdrops=allBackdrops.concat(list);result.appleLandscape=appleTitledCandidate(allBackdrops);}
  function collectPosters(list) {
    if(Array.isArray(list))allPosterRecords=allPosterRecords.concat(list);

    var records=allPosterRecords.filter(function(p){return p&&p.iso_639_1===null&&/^\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(p.file_path||"")&&Number(p.width)>=600&&Number(p.height)>=900&&p.width/p.height>=.60&&p.width/p.height<=.75;});
    records.sort(function(a,b){return Math.min(b.width,2000)*Math.min(b.height,3000)-Math.min(a.width,2000)*Math.min(a.height,3000)||(Number(b.vote_average)||0)-(Number(a.vote_average)||0);});
    result.cleanPosterAlternates=[];
    records.forEach(function(p){if(result.cleanPosterAlternates.length<6&&result.cleanPosterAlternates.indexOf(p.file_path)<0)result.cleanPosterAlternates.push(p.file_path);});
  }
  function collectLogos(list){
    if(Array.isArray(list))allLogoRecords=allLogoRecords.concat(list);
    result.logos=chooseLogoCandidates(allLogoRecords,true);
    result.logo=result.logos[0]||"";
  }

  try {
    var response = await Widget.tmdb.get(
      mediaType + "/" + tmdbId,
      {
        params: {
          language: "en-US",
          append_to_response: "images",
          include_image_language: "en,null"
        }
      }
    );

    var details = unwrap(response);

    if (details) {
      result.rating = details.vote_average;
      result.votes = details.vote_count;
      result.releaseDate = nativeReleaseDate(mediaType === "movie" ? details.release_date : details.first_air_date);
      result.standardPoster = tmdbPath(
        details.poster_path ||
        details.posterPath
      );

      result.backdrop = tmdbPath(
        details.backdrop_path ||
        details.backdropPath
      );

      if (Array.isArray(details.genres)) {
        result.genres = details.genres
          .map(function(genre) {
            return genre && genre.name
              ? String(genre.name)
              : "";
          })
          .filter(Boolean);
      }

      if (
        mediaType === "tv" &&
        Array.isArray(details.networks) &&
        details.networks.length
      ) {
        var network = details.networks[0];

        result.network = String(
          network.name || ""
        );

        result.networkLogo = tmdbPath(
          network.logo_path
        );
      }

      images = details.images || null;
    }
  } catch (error) {
    console.warn(
      "TMDB details failed:",
      title,
      errorText(error)
    );
  }

  if (images) {
    result.cleanPoster =
      selectCleanPoster(images.posters);
    result.cleanBackdrop = selectRailBackdrop(images.backdrops);

    collectLogos(images.logos);
    collectPosters(images.posters); collectBackdrops(images.backdrops);

    if (!result.standardPoster) {
      result.standardPoster =
        chooseStandardPoster(images.posters);
    }
  }

  // The appended gallery and this language-filtered endpoint request
  // the same assets. Retry only when a needed array was not returned.
  var needsFilteredGallery =
    (!result.logo && (!images || !Array.isArray(images.logos))) ||
    (!result.cleanPoster && (!images || !Array.isArray(images.posters)));
  if (needsFilteredGallery) {
    try {
      var gallery = await fetchGallery(
        mediaType,
        tmdbId,
        "en,null"
      );

      if (gallery) {
        if (!result.cleanBackdrop) result.cleanBackdrop = selectRailBackdrop(gallery.backdrops);
        collectLogos(gallery.logos);
        collectPosters(gallery.posters); collectBackdrops(gallery.backdrops);

        if (!result.cleanPoster) {
          result.cleanPoster =
            selectCleanPoster(gallery.posters);
        }

        if (!result.standardPoster) {
          result.standardPoster =
            chooseStandardPoster(
              gallery.posters
            );
        }
      }
    } catch (error) {
      console.warn(
        "TMDB gallery failed:",
        title,
        errorText(error)
      );
    }
  }

  if (!result.logo || !result.cleanPoster) {
    try {
      var allImages = await fetchGallery(
        mediaType,
        tmdbId,
        null
      );

      if (allImages) {
        if (!result.cleanBackdrop) result.cleanBackdrop = selectRailBackdrop(allImages.backdrops);
        collectLogos(allImages.logos);
        collectPosters(allImages.posters); collectBackdrops(allImages.backdrops);
        if (!result.cleanPoster) {
          result.cleanPoster = selectCleanPoster(allImages.posters);
        }
        if (!result.standardPoster) {
          result.standardPoster = chooseStandardPoster(allImages.posters);
        }
      }
    } catch (error) {
      console.warn(
        "TMDB logo fallback failed:",
        title,
        errorText(error)
      );
    }
  }

  return result;
}

async function resolveTmdbId(
  mediaType,
  imdbId
) {
  if (!/^tt\d+$/.test(imdbId || "")) {
    return null;
  }

  try {
    var response = await Widget.tmdb.get(
      "find/" + imdbId,
      {
        params: {
          external_source: "imdb_id"
        }
      }
    );

    var data = unwrap(response) || {};

    var matches =
      mediaType === "movie"
        ? data.movie_results
        : data.tv_results;

    return (
      Array.isArray(matches) &&
      matches.length
    ) ? positiveId(matches[0].id) : null;
  } catch (error) {
    return null;
  }
}

function isNinetiesClub(
  title,
  tmdbId,
  imdbId,
  mediaType
) {
  return (
    mediaType === "movie" &&
    (
      tmdbId === 950237 ||
      imdbId === "tt18225078" ||
      String(title || "")
        .trim()
        .toLowerCase() === "the 90s club"
    )
  );
}

function nativeReleaseDate(value) {
  var match = String(value || "").trim().match(/^(\d{4}-\d{2}-\d{2})(?:$|T|\s)/);
  if (!match || match[1] === "0000-00-00") return "";
  var d = new Date(match[1] + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === match[1] ? match[1] : "";
}

function assignPosterFields(item, artwork, premiumPortrait) {
  var locked = artwork.cleanPoster;
  item.posterPath = locked;
  item.coverUrl = tmdbUrl(locked);
  item.detailPoster = locked;
  item.cleanPosterPath = tmdbUrl(locked);
  item.faceSafePosterPath = tmdbUrl(locked);
  item.lockedPosterPath = tmdbUrl(locked);
}
function nativeArtworkBundle(artwork) {
  var locked = artwork.cleanPoster;
  var paths = [locked];
  if (artwork.backdrop && artwork.backdrop !== locked && artwork.backdrop !== artwork.logo) paths.push(artwork.backdrop);
  if (artwork.logo && paths.indexOf(artwork.logo) < 0) paths.push(artwork.logo);
  return paths;
}
function selectHuntingWivesStill(episode, excluded){
  var stills=episode&&episode.images&&episode.images.stills;
  var candidates=(Array.isArray(stills)?stills:[]).filter(function(p){
    return p&&tmdbPath(p.file_path)&&p.iso_639_1==null&&
      Number(p.width)>0&&Number(p.height)>0&&excluded.indexOf(p.file_path)<0;
  });
  candidates.sort(function(a,b){
    return Number(b.height)-Number(a.height)||Number(b.width)-Number(a.width)||
      (Number(b.vote_average)||0)-(Number(a.vote_average)||0);
  });
  if(candidates.length)return candidates[0].file_path;
  var primary=tmdbPath(episode&&episode.still_path);
  return primary&&excluded.indexOf(primary)<0?primary:"";
}

var artworkRegistryPromise=null;
async function artworkRegistry(){
  var cached=startupCacheRead("registry-v3627",300);
  if(cached&&cached.schemaVersion===1&&cached.overrides)return cached.overrides;
  if(artworkRegistryPromise)return artworkRegistryPromise;
  artworkRegistryPromise=(async function(){
    try{
      var data=unwrap(await Widget.http.get("https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/artwork_overrides.json?recovery=v3627",{headers:{Accept:"application/json"}}));
      if(data&&data.schemaVersion===1&&data.overrides&&typeof data.overrides==="object"){
        startupCacheWrite("registry-v3627",data);return data.overrides;
      }
    }catch(e){}
    var lastKnown=startupCacheRead("registry-v3627",Infinity);
    return lastKnown&&lastKnown.overrides||{"tv:244447":{"title":"The Hunting Wives","logoPath":"/dT0HdklknEGQYkn1dNACIs4IeAt.png","revision":3,"logoAlternates":["/vuIB3iTCnBXkSo4eYoCY8fZ3SXU.png","/5qE6Fm2d9fbH8m72kDPi40msky9.png"]},"movie:13963":{"title":"The Last Waltz","logoPath":"/dI3b6DHMYGZDyZMfSqq8hHNrFBi.png","revision":3,"logoAlternates":["/z0mhltWcY0kIpdRTPpdpTfD9Ks.png"],"autoLogo":true},"movie:9089":{"title":"Home for the Holidays","logoPath":"/AtMN8tMKMQ8PDo760zKoLkRl4LA.png","revision":2,"logoAlternates":["/gkbavCi5ubuVp9XleopJDuWPplT.png","/buEFy3l1eKjoM5PfxUuuEhiHKLS.png"]},"movie:950237":{"title":"The 90s Club","requireManualLogo":true,"revision":1}};
  })();
  try{return await artworkRegistryPromise;}finally{artworkRegistryPromise=null;}
}
async function applyArtworkOverride(artwork,mediaType,tmdbId,premiumPortrait,combinedTrending){
  var registry=await artworkRegistry(),id=mediaType+":"+tmdbId,rule=registry[id];
  if(!rule||typeof rule!=="object")return artwork;
  // Registry may customize logos only. Poster eligibility is never bypassed.
  function safePath(v){return typeof v==="string"&&/^\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(v)?v:"";}
  var logo=safePath(rule.logoPath);
  if (!/\.png$/i.test(logo)) logo="";
  if (rule.requireManualLogo && !logo) return Object.assign({},artwork,{logo:"",logos:[]});
  if(!logo)return artwork;
  var logoPaths = [];
  (rule.autoLogo ? [artwork.logo].concat(artwork.logos||[],[logo],rule.logoAlternates||[]) : [logo,artwork.logo].concat(Array.isArray(rule.logoAlternates)?rule.logoAlternates:[],artwork.logos||[])).forEach(function(p){
    p=safePath(p);
    if(p&&/\.png$/i.test(p)&&logoPaths.indexOf(p)<0)logoPaths.push(p);
  });
  return Object.assign({},artwork,logoPaths.length?{logo:logoPaths[0],logos:logoPaths,titleLogoPinned:!!logo&&!rule.autoLogo}:{});
}

var faceManifestPromise=null,faceManifestMemory=null,faceManifestAt=0;
function validFaceManifest(data){
  if(!data||data.schemaVersion!==1||(data.algorithm!=="yunet-ppocr-v5"&&data.algorithm!=="yunet-ppocr-v4"&&data.algorithm!=="yunet-ppocr-v3")||!data.overrides||typeof data.overrides!=="object")return null;
  if(!data.generatedAt)return data;
  var age=Date.now()-Date.parse(data.generatedAt);
  return Number.isFinite(age)&&age>=-300000&&(data.algorithm==="yunet-ppocr-v5"||data.algorithm==="yunet-ppocr-v4"||age<=72*3600000)?data:null;
}
async function faceManifest(){
  if(faceManifestMemory&&Date.now()-faceManifestAt<300000)return faceManifestMemory;
  var cached=validFaceManifest(startupCacheRead("face-manifest-recovery-v3627",300));
  if(cached)return cached;
  if(faceManifestPromise)return faceManifestPromise;
  faceManifestPromise=(async function(){
    var data=null;
    try{
      data=validFaceManifest(unwrap(await Widget.http.get("https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/face_safe_posters.json?recovery=v3627",{headers:{Accept:"application/json"}})));
    }catch(e){}
    if(data)startupCacheWrite("face-manifest-recovery-v3627",data);
    faceManifestMemory=data||validFaceManifest(startupCacheRead("face-manifest-recovery-v3627",Infinity))||{overrides:{}};
    faceManifestAt=Date.now();
    return faceManifestMemory;
  })();
  try{return await faceManifestPromise;}finally{faceManifestPromise=null;}
}
function applyFaceSafePoster(artwork,manifest,mediaType,tmdbId,premiumPortrait){
  if(!artwork||!manifest||!manifest.overrides)return artwork;
  var key=mediaType+":"+tmdbId,rule=manifest.overrides[key];
  var choice=rule&&rule.layouts&&rule.layouts[premiumPortrait?"trending":"top20"];
  if(!choice||!approvedPosterRef(choice.posterPath)||choice.textModel!=="ppocrv3-en"||choice.posterPath==="/iXFOL9hCoCHFGACjJSIrY8eLlSY.jpg")return artwork;
  if(key==="tv:291507"&&choice.userException==="reject_previous_poster"&&(choice.textCheck==="clear"||choice.textCheck==="text")&&(choice.faceCheck==="clear"||choice.faceCheck==="overlap_detected")&&typeof choice.after==="number"&&choice.after>=0&&choice.after<=1)return Object.assign({},artwork,{cleanPoster:choice.posterPath,verifiedPoster:choice.posterPath,faceSafePoster:choice.posterPath,userArtworkException:true});
  if(choice.textCheck!=="clear")return artwork;
  if(!(typeof choice.after==="number"&&choice.after>=0&&choice.after<=.04))return artwork;
  if(manifest.algorithm==="yunet-ppocr-v3"||manifest.algorithm==="yunet-ppocr-v4"||manifest.algorithm==="yunet-ppocr-v5"){
    if(choice.faceCheck!=="clear"||(choice.selection!=="confirmed"&&choice.selection!=="alternate"))return artwork;
  }else if(!(Number(choice.before)>=.12&&Number(choice.before)-choice.after>=.10))return artwork;
  var custom=(key==="tv:250923"||key==="tv:95350"||key==="tv:326247")&&rule.customDisplayPoster;
  var external=custom&&custom.mode==="custom-renderer-only"&&["tvdb","fanart","tvmaze"].indexOf(custom.provider)>=0&&custom.textCheck==="clear"&&custom.textModel==="ppocrv3-en"&&typeof custom.faceRisk==="number"&&custom.faceRisk>=0&&custom.faceRisk<=.04&&approvedPosterRef(custom.url)&&/^https:/i.test(custom.url)?custom.url:"";
  return Object.assign({},artwork,{cleanPoster:choice.posterPath,verifiedPoster:choice.posterPath,faceSafePoster:choice.posterPath,rexCustomPoster:external});
}

function hasEligibleTextlessPoster(artwork){
  return !!(artwork&&!artwork.nativePosterOnly&&artwork.verifiedPoster===artwork.cleanPoster&&artwork.verifiedPoster!=="/iXFOL9hCoCHFGACjJSIrY8eLlSY.jpg"&&approvedPosterRef(artwork.cleanPoster));
}

async function buildItem(
  entry,
  mediaType,
  premiumPortrait,
  dailyRanking,
  combinedTrending
) {
  var row = entry.row;
  var subject =
    row.movie ||
    row.show ||
    row;

  var title = String(
    subject.title ||
    subject.name ||
    "Untitled"
  );

  var ids = subject.ids || row.ids || {};

  var tmdbId = positiveId(
    ids.tmdb ||
    subject.tmdb_id ||
    subject.tmdbId
  );

  var imdbId = String(
    ids.imdb ||
    subject.imdb_id ||
    subject.imdbId ||
    ""
  );

  if (!tmdbId) {
    tmdbId = await resolveTmdbId(
      mediaType,
      imdbId
    );
  }

  // Only TMDB-resolved titles can satisfy the verified-logo rule.
  if (!tmdbId) return null;

  var item = {
    // Rex requires the numeric TMDB ID, with mediaType supplied separately.
    id: tmdbId ? tmdbId : imdbId,

    type: tmdbId ? "tmdb" : "imdb",
    mediaType: mediaType,
    title: title,
    rank: entry.rank,
    position: entry.rank
  };

  var sourceDate = nativeReleaseDate(mediaType === "movie" ? (subject.released || subject.release_date || subject.releaseDate) : (subject.first_aired || subject.first_air_date || subject.releaseDate));
  if (sourceDate) item.releaseDate = sourceDate;

  if (dailyRanking) {
    item._dailyQuality = dailyQualityScore(subject, null);
    item._dailyImdbId = imdbId;
    if (mediaType === "movie") item._dailyTraktRaw = subject.rating;
  }

  if (tmdbId) {
    item.tmdbId = tmdbId;

    var facePromise = faceManifest();
    var artwork = await getArtwork(
      mediaType,
      tmdbId,
      title,
      premiumPortrait
    );

    if (dailyRanking) {
      item._dailyQuality = dailyQualityScore(subject, artwork);
      if (mediaType === "movie") item._dailyTmdbRaw = artwork.rating;
    }

    try { artwork = await applyArtworkOverride(artwork, mediaType, tmdbId, premiumPortrait, combinedTrending); } catch(e) {}


    // Every title must have a verified manifest selection, without exceptions.
    artwork = applyFaceSafePoster(artwork,await facePromise,mediaType,tmdbId,premiumPortrait);

    // Fail closed: no standard titled poster or unverified alternative in any row.
    if (!artwork.logo || !/^\/[A-Za-z0-9_-]+\.png$/i.test(artwork.logo)) return null;
    if (!hasEligibleTextlessPoster(artwork)) return null;
    // A single approved portrait is carried through every native/custom field.
    // Keep the genuine landscape in the bundle, never as a poster alternative.
    assignPosterFields(item, artwork, premiumPortrait);
    if (artwork.releaseDate) item.releaseDate = artwork.releaseDate;
    item.backdropPath = artwork.cleanPoster;
    item.backdropPaths = nativeArtworkBundle(artwork);
    item.cleanPosterAlternates = [];
    if(combinedTrending){item._appleNativeTitle=artwork.appleLandscape;item._appleLandscapeFallback=artwork.backdrop||row.backdrop_path||"";}
    if(mediaType==="tv"&&["250923","95350","326247"].indexOf(String(tmdbId))>=0&&artwork.rexCustomPoster){
      item.rexPosterOverride=artwork.rexCustomPoster;
      item.lockedPosterPath=artwork.rexCustomPoster;
    }

    if (artwork.logo) {
      var logoUrl = tmdbUrl(artwork.logo);

      item.titleLogoPath = logoUrl;
      item.titleLogoUrl = logoUrl;
      item.logoUrl = logoUrl;
      item.logoPath = artwork.logo;
      item.titleLogoRawPath =
        artwork.logo;
      item.titleLogoAlternates = (artwork.logos || []).filter(function(path){return path!==artwork.logo;}).map(tmdbUrl);
      if (artwork.titleLogoPinned) item.titleLogoPinned = true;
    }

    if (artwork.genres.length) {
      item.genreTitle =
        artwork.genres.join(" · ");
    }

    if (artwork.network) {
      item.originalNetwork =
        artwork.network;
    }

    if (artwork.networkLogo) {
      item.networkLogoPath =
        artwork.networkLogo;
    }
  }



  return item;
}

function dailyAdjustedRating(rating, votes) {
  var r = Number(rating), v = Number(votes);
  if (!Number.isFinite(r) || r <= 0 || r > 10 ||
      !Number.isFinite(v) || v <= 0) return null;
  return (v * r + 100 * 6.5) / (v + 100);
}

function dailyQualityScore(subject, artwork) {
  var trakt = dailyAdjustedRating(subject && subject.rating, subject && subject.votes);
  var tmdb = dailyAdjustedRating(artwork && artwork.rating, artwork && artwork.votes);
  var scores = [trakt, tmdb].filter(function(value) { return value !== null; });
  return scores.length ? scores.reduce(function(a,b) { return a+b; }, 0) / scores.length : null;
}

async function fetchDailyImdbRatings(items) {
  var ids = [], mediaById = Object.create(null), ratings = Object.create(null);
  items.forEach(function(item) {
    var id = item._dailyImdbId;
    if (!/^tt\d+$/.test(id || "") || mediaById[id]) return;
    ids.push(id);
    mediaById[id] = item.mediaType === "movie" ? "movie" : "series";
  });
  var groups = [];
  for (var i = 0; i < ids.length; i += 5) groups.push(ids.slice(i, i + 5));
  await Promise.all(groups.map(async function(group) {
    try {
      var query = group.map(function(id) { return "titleIds=" + encodeURIComponent(id); }).join("&");
      var data = unwrap(await Widget.http.get(
        "https://api.imdbapi.dev/titles:batchGet?" + query,
        { headers: { Accept: "application/json" } }
      ));
      var rows = Array.isArray(data) ? data : data && data.titles;
      if (!Array.isArray(rows)) return;
      rows.forEach(function(row) {
        if (!row || group.indexOf(row.id) < 0 || !row.rating) return;
        var score = dailyAdjustedRating(row.rating.aggregateRating, row.rating.voteCount);
        if (score !== null) ratings[row.id] = { score: score, rawRating: Number(row.rating.aggregateRating), votes: Number(row.rating.voteCount), source: "IMDbAPI" };
      });
    } catch (error) {
      console.warn("IMDb batch unavailable:", errorText(error));
    }
  }));
  var missing = ids.filter(function(id) { return !ratings[id]; });
  // Cinemeta provides IMDb's weighted rating, but does not guarantee vote counts.
  for (var start = 0; start < missing.length; start += BATCH_SIZE) {
    await Promise.all(missing.slice(start, start + BATCH_SIZE).map(async function(id) {
      try {
        var data = unwrap(await Widget.http.get(
          "https://cinemeta-live.strem.io/meta/" + mediaById[id] + "/" + id + ".json",
          { headers: { Accept: "application/json" } }
        ));
        var meta = data && data.meta;
        if (!meta || (meta.imdb_id !== id && meta.id !== id)) return;
        var score = Number(meta.imdbRating);
        if (Number.isFinite(score) && score > 0 && score <= 10) {
          ratings[id] = { score: score, rawRating: score, votes: null, source: "Cinemeta IMDb" };
        }
      } catch (error) {
        console.warn("Cinemeta IMDb unavailable:", id, errorText(error));
      }
    }));
  }
  return ratings;
}

function rankDailyItems(items, imdbRatings) {
  imdbRatings = imdbRatings || {};
  var count = 0;
  var scored = items.map(function(item) {
    var community = item._dailyQuality;
    var record = imdbRatings[item._dailyImdbId];
    var imdb = record && record.score;
    var hasCommunity = Number.isFinite(community);
    var hasImdb = Number.isFinite(imdb);
    if (hasImdb) count++;
    var quality = hasImdb && hasCommunity ? 0.85 * imdb + 0.15 * community :
      hasImdb ? imdb : hasCommunity ? community : 6.5;
    return { item: item, score: quality, imdb: hasImdb ? imdb : null,
      community: hasCommunity ? community : null,
      source: hasImdb ? record.source : "TMDB/Trakt fallback",
      originalRank: item.rank };
  });
  scored.sort(function(a,b) { return b.score - a.score || a.originalRank - b.originalRank; });
  var canLog = typeof console !== "undefined" && typeof console.log === "function";
  if (canLog) console.log("Daily Top 20 IMDb coverage: " + count + "/" + items.length);
  return scored.map(function(row, index) {
    var item = row.item;
    item.rank = index + 1;
    item.position = index + 1;
    if (canLog) console.log("Daily rank " + item.rank + " | " + item.title +
      " | source=" + row.source + " | IMDb=" +
      (row.imdb === null ? "N/A" : row.imdb.toFixed(3)) +
      " | community=" + (row.community === null ? "N/A" : row.community.toFixed(3)) +
      " | score=" + row.score.toFixed(3) + " | original rank=" + row.originalRank);
    delete item._dailyQuality;
    delete item._dailyImdbId;
    return item;
  });
}

function dailyMovieImdbScore(record) {
  if (!record) return null;
  var rating = Number(record.rawRating);
  if (!Number.isFinite(rating) || rating <= 0 || rating > 10) return null;
  var votes = Number(record.votes);
  // IMDb has already weighted its published score. Only shrink very small
  // samples when an actual vote count is known, and avoid inventing counts.
  if (Number.isFinite(votes) && votes > 0 && votes < 100) {
    return (rating * votes + 20 * 6.5) / (votes + 20);
  }
  return rating;
}

function movieRawRating(value) {
  var n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= 10 ? n : null;
}

function movieRatingDisagrees(item, record) {
  var imdb = movieRawRating(record && record.rawRating);
  if (imdb === null) return false;
  var community = [movieRawRating(item._dailyTmdbRaw), movieRawRating(item._dailyTraktRaw)]
    .filter(function(n) { return n !== null; });
  if (!community.length) return false;
  // A single third-party IMDb value cannot dominate when it lies well
  // outside the range of the independent community sources.
  return imdb > Math.max.apply(null, community) + 0.75 ||
    imdb < Math.min.apply(null, community) - 0.75;
}

function dailyMovieScore(item, record) {
  var imdb = dailyMovieImdbScore(record);
  var disagrees = movieRatingDisagrees(item, record);
  var community = item._dailyQuality;
  var raw = [movieRawRating(item._dailyTmdbRaw), movieRawRating(item._dailyTraktRaw)]
    .filter(function(n) { return n !== null; });
  if (!Number.isFinite(community) && raw.length) {
    // Without votes, retain the observed score with conservative shrinkage.
    community = 0.8 * raw.reduce(function(a,b) { return a+b; },0) / raw.length + 0.2 * 6.5;
  }
  var hasCommunity = Number.isFinite(community);
  var hasImdb = Number.isFinite(imdb) && !disagrees;
  return {
    score: hasImdb && hasCommunity ? 0.9 * imdb + 0.1 * community :
      hasImdb ? imdb : hasCommunity ? community - 0.25 : 6.25,
    imdb: hasImdb ? imdb : null,
    community: community,
    source: hasImdb ? record.source : disagrees ? "Community fallback: IMDb outlier rejected" : "TMDB/Trakt fallback"
  };
}

async function completeDailyMovieRatings(items, ratings) {
  var missing = [];
  items.forEach(function(item) {
    var id = item._dailyImdbId;
    if (/^tt\d+$/.test(id || "") && (!ratings[id] || movieRatingDisagrees(item, ratings[id])) && missing.indexOf(id) < 0) missing.push(id);
  });
  for (var i = 0; i < missing.length; i += BATCH_SIZE) {
    await Promise.all(missing.slice(i, i+BATCH_SIZE).map(async function(id) {
      try {
        var data = unwrap(await Widget.http.get(
          "https://api.imdbapi.dev/titles/" + encodeURIComponent(id),
          { headers: { Accept: "application/json" } }
        ));
        var row = data && (data.title || data);
        if (!row || row.id !== id || !row.rating) return;
        var raw = Number(row.rating.aggregateRating);
        var votes = Number(row.rating.voteCount);
        var score = dailyAdjustedRating(raw, votes);
        if (!Number.isFinite(raw) || raw <= 0 || raw > 10) return;
        ratings[id] = { score: score === null ? raw : score, rawRating: raw,
          votes: Number.isFinite(votes) && votes > 0 ? votes : null, source: "IMDbAPI single title" };
      } catch (error) {
        console.warn("Movie IMDb lookup unavailable:", id, errorText(error));
      }
    }));
  }
  return ratings;
}

function rankDailyMovies(items, imdbRatings) {
  var scored = items.map(function(item) {
    var record = imdbRatings[item._dailyImdbId];
    var quality = dailyMovieScore(item, record);
    return { item: item, score: quality.score, imdb: quality.imdb, community: quality.community,
      source: quality.source,
      originalRank: item.rank };
  });
  scored.sort(function(a,b) {
    return b.score - a.score || a.originalRank - b.originalRank;
  });
  var canLog = typeof console !== "undefined" && typeof console.log === "function";
  if (canLog) console.log("Daily movie IMDb coverage: " + scored.filter(function(x) {
    return x.imdb !== null;
  }).length + "/" + scored.length);
  return scored.map(function(row, index) {
    var item = row.item;
    item.rank = index + 1;
    item.position = index + 1;
    if (canLog) console.log("Movie rank " + item.rank + " | " + item.title +
      " | source=" + row.source + " | IMDb=" +
      (row.imdb === null ? "N/A" : row.imdb.toFixed(3)) +
      " | score=" + row.score.toFixed(3) + " | original rank=" + row.originalRank);
    delete item._dailyQuality;
    delete item._dailyImdbId;
    delete item._dailyTmdbRaw;
    delete item._dailyTraktRaw;
    return item;
  });
}

async function loadNativeList(
  mediaType,
  slug,
  params
) {
  var entries = await fetchTraktList(
    slug,
    mediaType,
    (params || {}).traktClientId
  );

  if (!entries.length) {
    throw new Error(
      "Trakt returned no titles: " + slug
    );
  }

  // IMDb IDs are already present in the Trakt list, so retrieve ratings
  // concurrently with artwork instead of adding a second serial stage.
  var ratingCandidates = entries.map(function(entry) {
    var row = entry.row;
    var subject = row.movie || row.show || row;
    var ids = subject.ids || row.ids || {};
    return {
      _dailyImdbId: String(ids.imdb || subject.imdb_id || subject.imdbId || ""),
      mediaType: mediaType
    };
  });
  var imdbRatingsPromise = fetchDailyImdbRatings(ratingCandidates).catch(function(error) {
    console.warn("Daily IMDb ratings unavailable:", errorText(error));
    return Object.create(null);
  });

  // Rolling bounded worker pool: no waiting for a slow item at each batch boundary.
  var results = new Array(entries.length);
  var next = 0;
  async function worker() {
    while (next < entries.length) {
      var index = next++;
      var entry = entries[index];
      try {
        results[index] = await buildItem(entry, mediaType, false, true);
      } catch (error) {
        console.warn("Item failed:", entry.rank, errorText(error));
        results[index] = null;
      }
    }
  }
  var workers = [];
  for (var w = 0; w < Math.min(DAILY_WORKERS, entries.length); w++) workers.push(worker());
  await Promise.all(workers);
  results = results.filter(Boolean);

  var imdbRatings = await imdbRatingsPromise;
  if (mediaType === "movie") {
    imdbRatings = await completeDailyMovieRatings(results, imdbRatings);
    return rankDailyMovies(results, imdbRatings);
  }
  return rankDailyItems(results, imdbRatings);
}

async function loadNativeMovies(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("daily-movies-trakt-ranked-v3620", MAX_ITEMS, function() {
    return loadNativeList("movie", MOVIES_LIST, params);
  });
}

async function loadNativeShows(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("daily-shows-trakt-ranked-v3620", MAX_ITEMS, function() {
    return loadNativeList("tv", TV_LIST, params);
  });
}

/*
 * Independent Trakt charts. Unlike the personal daily lists,
 * these are not limited to 20 titles. Preserve API ordering.
 */
async function fetchTraktChart(mediaType, chart, params, page) {
  var key = String((params || {}).traktClientId || "").trim();
  if (!key) throw new Error("Missing Trakt Client ID.");
  var plural = mediaType === "movie" ? "movies" : "shows";
  var response = await Widget.http.get(
    "https://api.trakt.tv/" + plural + "/" + chart,
    {
      headers: {
        Accept: "application/json",
        "trakt-api-version": "2",
        "trakt-api-key": key
      },
      params: { page: page, limit: CHART_PAGE_SIZE }
    }
  );
  var data = unwrap(response);
  if (data && !Array.isArray(data)) data = data.items || data.results;
  if (!Array.isArray(data)) throw new Error("Invalid Trakt chart response.");
  return data;
}

async function loadArtworkChart(mediaType, chart, params) {
  var results = [];
  var seen = Object.create(null);
  var sourceRank = 0;
  var subjectKey = mediaType === "movie" ? "movie" : "show";
  for (var page = 1; page <= CHART_MAX_PAGES && results.length < CHART_TARGET; page++) {
    var rows = await fetchTraktChart(mediaType, chart, params, page);
    if (!rows.length) break;
    var entries = [];
    for (var i = 0; i < rows.length; i++) {
      sourceRank++;
      var row = rows[i];
      if (!row || typeof row !== "object") continue;
      var subject = row[subjectKey] || row;
      var ids = subject.ids || row.ids || {};
      var identity = positiveId(ids.tmdb || subject.tmdb_id || subject.tmdbId) ||
        String(ids.imdb || subject.imdb_id || subject.imdbId || "") ||
        ("trakt:" + String(ids.trakt || subject.trakt_id || ""));
      if (!identity || identity === "trakt:") continue;
      if (seen[identity]) continue;
      seen[identity] = true;
      entries.push({ row: row, rank: sourceRank, index: sourceRank - 1 });
    }
    if (!entries.length) break;
    for (var start = 0; start < entries.length && results.length < CHART_TARGET; start += BATCH_SIZE) {
      var completed = await Promise.all(
        entries.slice(start, start + BATCH_SIZE).map(async function(entry) {
          try {
            var item = await buildItem(entry, mediaType, true);
            return item;
          } catch (error) {
            console.warn("Chart item failed:", entry.rank, errorText(error));
            return null;
          }
        })
      );
      results = results.concat(completed.filter(Boolean));
    }
  }
  return results.slice(0, CHART_TARGET);
}

async function loadTrendingMovies(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("trending-movies-v368", CHART_TARGET, function() {
    return loadArtworkChart("movie", "trending", params);
  });
}
async function loadTrendingShows(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("trending-shows-v368", CHART_TARGET, function() {
    return loadArtworkChart("tv", "trending", params);
  });
}
async function loadPopularMovies(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("popular-movies-v368", CHART_TARGET, function() {
    return loadArtworkChart("movie", "popular", params);
  });
}
async function loadPopularShows(params) {
  if (!String((params || {}).traktClientId || "").trim()) throw new Error("Missing Trakt Client ID.");
  return loadCachedRow("popular-shows-v368", CHART_TARGET, function() {
    return loadArtworkChart("tv", "popular", params);
  });
}

/*
 * Native mixed-media TMDB trending chart. Keeps the original chart order
 * for accepted titles and prevents TV shows from dominating the rail.
 * Unlike active Trakt watcher counts, upcoming titles can qualify.
 */
async function loadCombinedTrending(params) {
  return loadCachedRow("combined-trending-v368", CHART_TARGET, function() {
    return loadCombinedTrendingUncached(params);
  });
}

async function loadCombinedTrendingUncached(params) {
  var results = [];
  var seen = Object.create(null);
  var tvCount = 0;
  var tvCap = Math.floor(CHART_TARGET / 2);
  var sourceRank = 0;
  var maxPages = 5;

  for (var page = 1; page <= maxPages && results.length < CHART_TARGET; page++) {
    var response = await Widget.tmdb.get("trending/all/day", {
      params: { language: "en-US", page: page }
    });
    var data = unwrap(response);
    var rows = Array.isArray(data) ? data : data && data.results;
    if (!Array.isArray(rows)) throw new Error("Invalid TMDB trending response.");
    if (!rows.length) break;

    var candidates = [];
    for (var i = 0; i < rows.length; i++) {
      sourceRank++;
      var row = rows[i];
      if (!row || (row.media_type !== "movie" && row.media_type !== "tv")) continue;
      var id = positiveId(row.id);
      if (!id) continue;
      var key = row.media_type + ":" + id;
      if (seen[key]) continue;
      seen[key] = true;
      candidates.push({
        mediaType: row.media_type,
        rank: sourceRank,
        row: {
          title: row.title || row.name || "Untitled",
          ids: { tmdb: id }, poster_path: row.poster_path, backdrop_path: row.backdrop_path
        }
      });
    }

    for (var start = 0; start < candidates.length && results.length < CHART_TARGET;) {
      var batch = [];
      var reservedTV = 0;
      while (start < candidates.length && batch.length < BATCH_SIZE) {
        var candidate = candidates[start];
        if (candidate.mediaType === "tv" && tvCount >= tvCap) {
          start++;
          continue;
        }
        // Do not discard a TV candidate until preceding TV lookups finish.
        if (candidate.mediaType === "tv" && tvCount + reservedTV >= tvCap) break;
        start++;
        batch.push(candidate);
        if (candidate.mediaType === "tv") reservedTV++;
      }
      if (!batch.length) continue;
      var completed = await Promise.all(batch.map(async function(candidate) {
        try {
          var item = await buildItem({
            row: candidate.row,
            rank: candidate.rank,
            index: candidate.rank - 1
          }, candidate.mediaType, true, false, true);
          if (!item) return null;
          return { item: item, mediaType: candidate.mediaType };
        } catch (error) {
          console.warn("TMDB trending item failed:", candidate.rank, errorText(error));
          return null;
        }
      }));
      completed.forEach(function(entry) {
        if (!entry || results.length >= CHART_TARGET) return;
        if (entry.mediaType === "tv") {
          if (tvCount >= tvCap) return;
          tvCount++;
        }
        results.push(entry.item);
      });
    }
    if (data && Number(data.total_pages) > 0 && page >= Number(data.total_pages)) break;
  }

  if (!results.length) throw new Error("No eligible TMDB trending titles.");
  return results;
}

/* Native Apple TV carousel: use landscape art in every artwork transport field. */
function appleTitledCandidate(records){
  var rows=(Array.isArray(records)?records:[]).filter(function(p){
    return p&&p.iso_639_1==="en"&&/^\/[A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(p.file_path||"")&&Number(p.width)>0&&Number(p.height)>0&&Math.abs(p.width/p.height-16/9)<.08;
  });
  rows.sort(function(a,b){
    var ap=a.width>=3840&&a.height>=2160?1:0,bp=b.width>=3840&&b.height>=2160?1:0;
    return bp-ap||b.width*b.height-a.width*a.height||(Number(b.vote_average)||0)-(Number(a.vote_average)||0)||String(a.file_path).localeCompare(String(b.file_path));
  });
  return rows.length?{path:rows[0].file_path,width:Number(rows[0].width),height:Number(rows[0].height),provider:"tmdb",titleCheck:"english-metadata"}:null;
}
/* Strict eligibility: measured resolution and detail, OCR-confirmed safe-area title.
 * A compatible native fallback must itself pass the same rules. No weak fallback. */
var APPLE_MIN_WIDTH=3840,APPLE_MIN_HEIGHT=2160,APPLE_MIN_DETAIL=750;
var APPLE_MIN_FINE_DETAIL=.95,APPLE_MIN_DETAIL_COVERAGE=.25;
var APPLE_REJECTED_ARTWORK={"/yNy8KolDIEiBHviy7ovh1Ec8e3e.jpg":true,"/tPWnJ7aKux8Jw13xTq9cRA2by4o.jpg":true,"/hmYRtv9Wgy0bjTS1cQuqUG448kt.jpg":true,"/jZWGMehUzE3JdEBt9aWMP5GXh7A.jpg":true};
var APPLE_USER_TITLE_REVIEW={"/ryiMqjkrwNyMZ05KxQvOhk9q1rW.jpg":"Resident Evil","/2y6lz7YoGVHa2ZEQkvm47kCIfVZ.jpg":"The Chosen","/c6GuaxqjObdqISSXwTdHAj80Etv.jpg":"South Park","/ietwycQ8e6TVqU854HXPkgbAPeI.jpg":"Family Guy","/xSbCHliGcks410LZuy24BeWcLh6.jpg":"The Simpsons","/koIKSpNpGId6eKSFSeoIcbHdZ32.jpg":"Bleach","/zMVcQIAAAyBgJNEZ4EY2gkd4HCJ.jpg":"Signal","/2tXjk3lEu8eOBuiFTFQqnbSVAJH.jpg":"Stranger Things","/7n8JTVyb6Azo07eFlLbNhuX9tX2.jpg":"The Mentalist","https://static.tvmaze.com/uploads/images/original_untouched/423/1058258.jpg":"The Rookie","/2FEIbHSL9NIDXtDnPzmj2yzCAwO.jpg":"The Rookie","/h761VoXACaHfON8WxZ1D4SASzz7.jpg":"The Office","https://static.tvmaze.com/uploads/images/original_untouched/407/1017810.jpg":"Community","/RB3XlvvYrwRtMfcFVWrVEvpbDe.jpg":"Community","/csmmCptKjARYnGV0bEVcIYYXxBi.jpg":"Supernatural","https://static.tvmaze.com/uploads/images/original_untouched/413/1034786.jpg":"The Bear","/8uS7Gpc7tQjtlK5sQCyl2SPzNos.jpg":"Law & Order: Special Victims Unit","/gf1cTS5rYIgGDMvqjPZaTbD3Ycy.jpg":"Parasite","/8Rb7nzfUuEKgc4yF35aB7NUOBuP.jpg":"Titanic","/2qZCr4aePuDnbA4pBbCMDwbJDsP.jpg":"Bones","/jLKOIo0SXgn6F9WiKmzRMLzlGve.jpg":"Ghosts","/c0Svf0ok0JnyHce3hxpFeYyHXgB.jpg":"FBI","/ogE9h8PzZvpPVNYeCSXHlEZRm8X.jpg":"Rosebush Pruning","/d2dzvrP4H9CzedYTPbpJhkev66A.jpg":"Coco","/fuald0DcDeoL90kvLLuRK7Hb2mV.jpg":"Sinners","/6LdXgqxkzPglVu0fHvcpLompw92.jpg":"Survivor","/vXDOuY7Opnb3h0qKnCN1bTZ2Bfb.jpg":"Get Out","/evMpW6a4CP0ZVV1MXJP5hTmVzOC.jpg":"Joker","/s1VcwpTGeu5p6USUTYtaSCTKISF.jpg":"The West Wing","https://static.tvmaze.com/uploads/images/original_untouched/384/960581.jpg":"Severance","/gXfxRePv8TNlbiioneAzL9QXaW0.jpg":"Emmerdale","/lsJ7Pg49OqX5mGtyIR4OezLYuAr.jpg":"Iron Man 2","/65u00kwFndN5XROJPfd48A9YAWJ.jpg":"Shelter","/bcxwpA9eT6rExkUD8dJWpf7trC3.jpg":"Frozen","/k5DePJL0c8cWwmuUIFXHmqwIgFK.jpg":"Chicago Med","/ppF6t3eKHL0e6ggk3P8LhGav4fC.jpg":"GoodFellas","/ecCdWf2AKIXACu0PgG4KaXEVg0e.jpg":"Young Sheldon","/8BAjrNXtzXlznedNcWODDf3U4bU.jpg":"Send Help","/6HTP8xan3HdBCdUi15SDqjWKAOB.jpg":"Shrinking","/rCtrWOY576kEPLYVcPHXXjL0i0t.jpg":"2001: A Space Odyssey","/btgJvRUzdPtPgqVXwU2rlsDGlTl.jpg":"The Prestige","/z7D92Edbp3hHYd9YrWQqUBxY7eO.jpg":"Is God Is","/2ehYIUJbQMOKXojAcy7wga7vKjw.jpg":"How to Make a Killing","/ltefqrqK6L6un0gy5jyWz7dtxuf.jpg":"Francesca Next Door","/b1TssUuZZ9WwgIxBvY8XUimQ4dB.jpg":"Masterplan","/sNsGvt7xILxjuzIc2vHsrWwvi9V.jpg":"Law & Order Toronto: Criminal Intent","/fKwpqW5DFl9BUCKItodU5ck4pj5.jpg":"Scrubs","/17P1vwKOtR7sPP2W9eDImCl4WPJ.jpg":"Gotham","/6peYEDo1KGiGIVhRle79afp5O21.jpg":"Tangled","/ojmIpLtJOoRlGLpcsLeFdoHbyiH.jpg":"M*A*S*H","/ot2imy34uDkUzAvm3VzCSE9XKjz.jpg":"Lucifer","https://static.tvmaze.com/uploads/images/original_untouched/436/1090002.jpg":"1923","/j4UReAKou3KO0i7wmXVAVgubqtf.jpg":"St. Denis Medical","/5LDTitLE8qTLcyqnjiBMLcvqc1F.jpg":"Yellowstone","/tdhf2onm709zZmiDANSTYVybMON.jpg":"Star Trek","/76qjwzIKVXBTqhkE6gmxWUYTvBp.jpg":"Elf","/fMpyTEVdalxaGItSxQd1ECEzO65.jpg":"MacGyver","/jzbFHvQkuqRLFCXvhgpNpJlWXvr.jpg":"QI","/hRdMCVdj2gvI7OBqoRcakNtM5PG.jpg":"2 Broke Girls","/kuMhUcoFQaTm0bMJrogkRY5nsNZ.jpg":"Exit 8","/cOOYuvwRMnaHSdQOmldnkjLJ0Jq.jpg":"The Marvels","/jKNdT94rJbRjUyYhddGGfypSI73.jpg":"One Flew Over the Cuckoo's Nest","/vObOyIYCWdR1WhvuwxzbnGNWMUX.jpg":"Riverdale","/wjQ6jH6YUijR2Y7OFMTSbZGUUhq.jpg":"Skyfall","/3FuNUcxHzX0bqLrSg3fkCKPAsXK.jpg":"Challengers","/27fB3R2S3obIfjFgoWjcAo2NS8y.jpg":"Sicario","/8G4bHoujP0wHGaMxqPg1m7dJrZu.jpg":"Cinderella","/5Bzmhobfe4OiF0beUOnqhDSll4r.jpg":"The Waltons","/jYuLKepFfuqwnYf1nRRq1sOkYI7.jpg":"The Shield"};
var APPLE_SCAN_PAGES=100;
var APPLE_VISUAL_PILOT={"/wNa8cZp4fjF5Fa1oE5HhF6Km7kK.jpg":"Deadpool & Wolverine","/6b7bk6zMwOji2qlecI35sFPw5hE.jpg":"The Godfather","/fogJrNMYHRRlyBEXJ5JNn7Otikn.jpg":"Bugs Bunny Builders","/bjD1UloH9usE7tnMVARLX8bFVtb.jpg":"The Way Home","/iVpi0RR7wMrsuM5NXC6lzA7Fxab.jpg":"The Fast and the Furious","/kDJeufyEUsg1w7uFlxTf2uKigiF.jpg":"Street Fighter","/ibliI4dhs3hjmDAYEBqhB4pSA6n.jpg":"Nosferatu","/s7LxtjukKglXZ1jBf26Bmgwxq27.jpg":"Will & Grace","/1VVeneRRPxfNzNHpIpku4gGERXK.jpg":"It","/cz189Pb1NF4sqjtzVo9143BTNFS.jpg":"Smile 2","/DFR0W7HUJUTKfnagXpptwFOJFp.jpg":"13 Hours: The Secret Soldiers of Benghazi","/sD9ynT5hDvpAhOCia8InPo5TRne.jpg":"American Sniper","/g4mHSm5sultGaNKoSq1RIHKgjal.jpg":"The Witch","/nBlEHQOZAITRsrSkh6GAyCJvI4W.jpg":"Average Joe","/yRlN27rYpplJ93EPRp82PJQLSLM.jpg":"Victoria of Many Faces","/mz29Y6lpFvBNgQSFx1wus0T7qbh.jpg":"Wizards Beyond Waverly Place","/376hydmxp1k2z2mD9QtXHl5Fn9S.jpg":"The Beginning After the End","/dOtYuoeBrKk7ltDhybOBjKDJT8.jpg":"Night of the Reaper","/lEBAuhxxoE121HIUTusjsjF9gP8.jpg":"The Carpenter's Son","/lghmDUUttPCZYurB5jgIv64dVJ7.jpg":"Wall to Wall","/jSA3JInvWvfNYXDvVMqJa8ZxwMO.jpg":"The Head","/9kXsMSK7dhzsP14xFd0BD6WDoIi.jpg":"Gogglebox","/kVfywnYmfu9prnSRAVA6ttlPobl.jpg":"Land Less","/lidECSmNnn3TLYmMRYD30zI0su0.jpg":"Homicide for the Holidays","/eK88tpm8BWdIQd8pGhfLTn06PcT.jpg":"Lil Kev","/cnjHjdBZTtrPHLurcqcxNp7jTUC.jpg":"Batman Forever","/p0mUUiPVi2yLAtdykLYf2XDjumo.jpg":"The Great Canadian Baking Show","/ahuU0Edu9dJHa994gbq2jyY3imd.jpg":"Inter~twined","/qpR9SIoLnx1NFvVtmxRPNmKKZTu.jpg":"Dogma","/kyemcB4xpSSL5lJw27DYAnWKQ74.jpg":"Mr. & Mrs. Christmas","/fjoUZgtwNie2nMwmNanGFjh3wkY.jpg":"Operation Fortune: Ruse de Guerre","/n2xp8qZVXFNI1dWFvoyjaLnPhW4.jpg":"Dog Man","/6LFqa8GpBJMVeef46vCiZrIEdqr.jpg":"我的身后是祖国","/gi3zRweB9RUrMLPyHF759suOjv7.jpg":"Ant Anstead: Born Mechanic","/dgohFUrEvFXYBgFYNJk7YfKMOfv.jpg":"Rambo: Last Blood","/hFemeJHpYTitoaFBfjwClILYMFt.jpg":"Big","/lK7UqShyDzOEXgQO4YwqaBksbDg.jpg":"The Final Destination","/hlLvuQbXuVKOW3UJxsZorhT9LKX.jpg":"Deepwater Horizon","/1UYCLedjLfzM2wnuUERd1gEv0kD.jpg":"1408","/1W197SPATEHKHRaHgFvAv8InVpj.jpg":"Camp Lazlo","/ecKCt8tb0qxgCqyzgJypJu67QjG.jpg":"Carlito's Way","/uNwl4q6ITeRp99v9qR429RyBTqH.jpg":"We Baby Bears","/stXM6lsmhyqdfRdD0JaklpG10Ir.jpg":"90 Day: The Last Resort Between the Sheets","/2nWn4HP3K4PQ6PDNjfKv4XWrLHE.jpg":"Punk'd","/gtb7yp5XErBWdntMZonPQuyMAwA.jpg":"Hunter Killer","/iVZHi8vnUKcEizJtDT0WcBC5Omw.jpg":"The Thundermans","/fYLb0p1DZ9CFQkzvjiCDFNjgIQ4.jpg":"Herbie Fully Loaded","/qE8jNlH9eb6XRWxC0cDxSwGoydv.jpg":"Tron","/kQOGKRzgSQDjPDtRYpKxISHm12i.jpg":"Scary Stories to Tell in the Dark","/6I3lo1acSKh6ENEXe7Xo2yBvLcd.jpg":"The Bridges of Madison County","/vAIWTnUEU2E91hiy2JOrtmlHKJb.jpg":"Fly Me to the Moon","/vBt3OUzHVDgAdPFkFnOh054L2Tv.jpg":"Alone Australia","/t9qsJxzgFZzkdlzFO6tD1FcrZZL.jpg":"The Ninth Gate","/eEyVVSJBdC1bCvVMNGA75hrujoC.jpg":"ParaNorman","/8Rd42UnaKId7mBJFvXnZJageF2q.jpg":"Hell or High Water","/h1JdgjfkGJPBuSblmLIeEFjO9kO.jpg":"Proud","/6JqsdAma2cMTkiWXmDJlr7qMDvk.jpg":"Winnie the Pooh","/zmmWqsgJUEvrCLIhsMcCqwP1NsT.jpg":"Final Project","/hMii0RWGbSwnfT1GotjULez2yng.jpg":"The Marvelous Misadventures of Flapjack","/de3OlsmAOAlvPHJnePWrt71eDt2.jpg":"Shōgun","/4mbjQB7WkhdkhA8tnricxZPthbB.jpg":"Vida the Vet","/72lgdlRJH9blCTyofSrW6tdyA9v.jpg":"Way Too Early","/hHH4RFr59XGBTvlFmmz2aYHg9ub.jpg":"Lake Placid vs. Anaconda","/1zBi20b6htCVtXC0A15RUOEBHUD.jpg":"The Last Emperor","/hFDtUh5C1LyCyepkd9P6AfapJam.jpg":"Drag Me to Hell","/zMz6ZGi6uGbphSx7vSFmGx02Dcu.jpg":"Ally McBeal","/8vG3nZGDLyb0e5JheKGrWEiiIUK.jpg":"My Hero Academia: Vigilantes","/fJdaCQoX6tmuzqpmVvbo8D8F0TX.jpg":"The Crow","/khDeaeNAesIER4xJpShHYIIjKXI.jpg":"O Brother, Where Art Thou?","/uZsX5nSIuETnt2n2POKoS1WRvR.jpg":"WIND BREAKER","/e3H19eQI6ZgwZK8cfT5RPupQouI.jpg":"Rudolph the Red-Nosed Reindeer","/xT96Xv09xeUthvF2i05IfUQtqiQ.jpg":"Beowulf","/1yAxDNoUjnv8ApQ5uzktDagZJI2.jpg":"Atlantis: The Lost Empire","/9BfTNfFtM77QSYRiJp1CmiXolxf.jpg":"The Ghost and Molly McGee","/dXFAVq32n2f19iICIuxod6H2adX.jpg":"Erin Brockovich","/zhBEeEVAndyi5g9SAg2xXJBS8dM.jpg":"Eyeshield 21","/hegMHNsxYGlGgVgaGz9FqxPqImr.jpg":"Knock at the Cabin","/nNUmSF50ISSMndJA7y4HhuAvyTV.jpg":"Room","/kHS6DwSQj8S519W7hB8FnYJHXSj.jpg":"Blow","/vvY97D8QaMFIgMV9t8CvQfYB0kG.jpg":"Shadowhunters","/qFdhR3oWZ40Ls9iCa70xDMcIk5L.jpg":"Insomnia","/9NQcCUzgcogxYqpcC6DTjVILUE1.jpg":"Anna","/ixtfJ1Z0Kg0hJVtXRqLpFYUzxKI.jpg":"Five Feet Apart","/1IYskKF1deXzVKaQcwBMLyh5r1d.jpg":"Cinderella III: A Twist in Time","/kqUOIuZkL7310xQZ9bqAAcuzEYI.jpg":"Happy Gilmore","/yUOMCJ3oC7WQOX0G1xamUHiSwTy.jpg":"Um, Actually...","/jz0idmnGZxHqY23xQDUOuWd9JWP.jpg":"Wolfwalkers","/nGN5P9Na5ovi5K0LotcRydm6fCV.jpg":"House of Gucci","/kuiJbDlxrqEcfJGD8tSBk0BcIA5.jpg":"Rocko's Modern Life","/nRnOaXm7p2sBoA5cqsKpyOS12R3.jpg":"Krapopolis","/fK0NgZdPEAVrPKZtjj1bhO8Aicy.jpg":"American Gods","/tpDEQQYWOfUhJGfJivR6T6N7VRA.jpg":"The Dead Don't Die","/hVHCwrDEjcEmn7NFJiXG1gMix2Q.jpg":"The Next Three Days","/7kENzLoPD4WLQV4Qe2L6rLpdyKb.jpg":"Inspector Morse","/i1kEPaqXfWFPZscc4icD14Y3MKk.jpg":"Superhero Movie","/e1pxC4qHLL0uc1Num5jek3GXaK3.jpg":"The Elephant Man","/rVHchAmOEQQ88oJX4hK3Ua6yBYz.jpg":"Ace Ventura: When Nature Calls","/7azZ1mHhnSuG1u72vHfTHGMADio.jpg":"Suspiria","/gPSmjSYvY6eNpkhd5UBdldaK2CI.jpg":"Blazing Saddles","/cpYYKq1TlEuTUY1RKOvfVkAJOeB.jpg":"Greek","/m530zu12mpjhkO5F62jyqJZzGtT.jpg":"My Gym Partner's a Monkey","/vMahK5aLyPzrc1zVxmS7bGfY94X.jpg":"Breakdown","/y7Ukc2NKeKtm0ggEAs4rgCz8Gci.jpg":"Doctor Sleep","/6pu65hXLmXA34nBV203fpxtD6zZ.jpg":"The Family Stone","/gnVqrUTDWSCNz1678vhiZXAJOrB.jpg":"The Mighty Ones","/wVDpv4kvwxGkUyr20LrOoVZKUtW.jpg":"The $100,000 Pyramid","/4buzB5Hi80If9FS3AgOkF6BeH3S.jpg":"Ennio","/dXhMxAz56xZ2Ym3VxH42AHbEpVI.jpg":"R.I.P.D.","/kyrEuGedwgqcSuVkvR866wadPjg.jpg":"Diary of a Wimpy Kid: Rodrick Rules","/gswPQt2j22dzLY9nvhqI5flOCn5.jpg":"The Ren & Stimpy Show","/ijaVrtIP6OhPW2KRogUbYwcL9gY.jpg":"Underworld: Rise of the Lycans","/fhESapQOE9S0WeVz7llWuPpnWMk.jpg":"The Daily Life of a Part-time Torturer","/3RxgKxEm7dO53hwQbf1XMIw4x7b.jpg":"Last Holiday","/pjNDU6SF8M8BMDXhQMKnekGUFip.jpg":"Saw IV","/s3hpuiDFt8DatyCIYvyPcYNPhSh.jpg":"Tinker Bell","/8kOJj0Vjx8vCwr2q5F5VS3yVUEQ.jpg":"The King of Comedy","/keRYjB8GZCBkdqe1tcim14U8vA5.jpg":"The Iron Claw","/rExyUFFYJ8Vgb69zKvs9rNgi3Rj.jpg":"Life As We Know It","/z1nYG9o78i4lZ4nVTzA7ePVJfnD.jpg":"What's New, Scooby-Doo?","/jBZyL3zcvXsaeUkdFWeZxQZmxnE.jpg":"Days of Being Wild","/j4x3ik3ABB10ptjgKjzok620cUI.jpg":"Nurse Jackie","/lffEOwsdyUgVghJhDNoy9LLJrRK.jpg":"Avengers: Endgame","/xyBrBjmcHJYRdLpTARamK9L0pYo.jpg":"Game of Thrones","/fHHp11clYsuNLy5Bjof5strLA50.jpg":"The Shining","/vhQPKrDCqsfDdBNlg8ompbjYeoI.jpg":"Spider-Noir","/uTeWVW4mmafuQTIqJhXcQ83t2zV.jpg":"TRON: Ares","/m5Vqh9qjKmFi51VyB2wh1XLykEY.jpg":"The Curse of Oak Island","/ii5TJE80miHXeQeNUpxss0SqtxA.jpg":"Scream VI","/b6dzPNcQMKN3xMDf8P0pGteEdBo.jpg":"Iron Maiden: Burning Ambition","/t0y3K6gUltE5bvHWNpSHlX9t5Jj.jpg":"The Bourne Identity","/pty2hQlrKL2I0gMEEraMbWdJLwB.jpg":"Salmokji: Whispering Water","/aM4vZyPr1F3TEinXA2MRAzljgUN.jpg":"The Parent Trap","/bi6wof8m2p1d74zNW4nYdqPtphK.jpg":"Hazbin Hotel","/h0nkCUMCjYEGpDJfe0n4pRx7gLk.jpg":"Bookish","/cgC9VXCkQmYVAAsK0PA24iUZswK.jpg":"Clifford the Big Red Dog","/glWCqLOuJTFKSLkX5C6gbG0jovd.jpg":"Suicide Squad","/xRFEEGVvPgWqXAe5VA8AnoHxLuY.jpg":"Fountain of Youth","/5HF9CqRKloSnQsIiUAViQnNEti2.jpg":"Homestead","/3om3vt1GC3hd5pOerSt9MC234f4.jpg":"Your Fault","/b49Fl7cRG8ScvkF7yuCSob58V5T.jpg":"Arrietty","/5sOvfK6UIREGRlFqi3GVKlSe7mB.jpg":"Caillou","/4BjMapzgYhoXXxC7dhsS6Y268UL.jpg":"The Challenge","/b3Zsy83aaq3lXKNrK0mFI5ZOaqf.jpg":"Let This Grieving Soul Retire","/sl2a6AYDzTNOF3ecQO5l9ko8XYB.jpg":"Married at First Sight","/fDmxms6GehZ0jdcPLBN0l8MpSfa.jpg":"Jack Reacher","/d5BP41uK68d9Yd5RZBIT4S8C7qz.jpg":"Superbad","/2rFvFzxNdnEpCz7vGMK0i6b3esY.jpg":"The Spy Who Loved Me","/vxxGsAjhuN9PDDXQl3bBoLtZri8.jpg":"Eyes of Wakanda","/vw63RLtfBmhumNa8XSyWD9PqO07.jpg":"Mary Poppins","/stMVhkZjk9nwGEGE7okK1e0Z6AO.jpg":"The Goonies","/vEhcJnYEXgiLrvG3VMcUP99Y25t.jpg":"Despicable Me 3","/30I33fBY6CdXWi5i3iOlJEKXjfJ.jpg":"Everwood","/2fUJaStfJoFliBnXnTbsiiJfvdf.jpg":"Decision to Leave","/g8fQd0VQDZx0te6E9ejWkye4GoM.jpg":"Inside Man","/zA6zoiW9S4U1LjtR0njUKRDHWwA.jpg":"Sgt. Frog","/lzAoAXmPM5eDezGyakBL3oFPug9.jpg":"Insidious: Chapter 2","/xUHZwK3NGxYVgGmhovQA0y2rj9X.jpg":"Magellan","/ow5z2yWnSb5J2wQWAgGYbO0nBcw.jpg":"Freelance","/u3D267iKNvi84Z7aA9KOecLFmFo.jpg":"Siren's Kiss","/2RutLFSmKL9mfRSZHJWhZ2jhPaP.jpg":"The Tudors","/6pZcmD61NxXV8mhuthal6qOJgSr.jpg":"Who's the Boss?","/p59dhIltEZ0MBU9ODlR64sXkQ0x.jpg":"Fallen Angels","/eKAqVU43nimdIy8GIDgabEfabvt.jpg":"Escape Plan","/qo36qQ5PQEfK8AMqjOV3JGhuC9C.jpg":"Uncle Grandpa","/dKnAuoc8cmdD2GjhlNfrn0mDlsG.jpg":"Samurai Jack","/kMFYGJiuTnfIZEAUj4yjTHT2EBw.jpg":"A Christmas Story","/plWNzKA57ISELOMbYsGdWmt9ojL.jpg":"The Butterfly Effect","/fSnzLeyNgPm5hKzztr0844iLTMx.jpg":"Licence to Kill","/6WFOKsqhtf15NalkowPqFpnkRn2.jpg":"Bumblebee","/bcFuqueMYxkwWFKwdO54cFbxbCC.jpg":"Trolls","/jmqsLm5Jof153B7SE76Zb9yFNUB.jpg":"The Young and the Restless","/fsuEu1jSWz8DnWovExcDpM9mjJH.jpg":"Mickey Mouse Clubhouse","/bx9YxNXIMgCNtDGXImYo9kaU2cO.jpg":"Chicken Run","/9k9fo6C0lMVfFfIjP90bveEewh5.jpg":"The Man with the Golden Gun","/3j7e9BNX9u3VOhzWExFgYdrRABh.jpg":"Farscape","/nOejFY4FsrmZB1hGzkm827cYvtl.jpg":"The Twilight Saga: Eclipse","/w6Im5IkxThJ0ZBccFjwzFbsd4if.jpg":"Johnny Bravo","/ypfffhGkmZSgr9xxlWCxCrBInPl.jpg":"Good Luck Charlie","/5mYdZBZo3PGqQ1gGIiwb3QEC5fm.jpg":"Robots","/vznH0sXgmHnLbbkp0ZG67nWYUB0.jpg":"Clueless","/fn2mu7Yu4ILLXcYNb8nbcXgQd2T.jpg":"The Fosters","/pl2YJqo2lxkFKRtIW7lOsiPCdXd.jpg":"Alice Through the Looking Glass","/xt8bzXBzTekOVLN9vIcJ01ZiCCT.jpg":"Variety Studio: Actors on Actors","/tDJVbycZ9KGBLISq1SiBiZj2fBQ.jpg":"The Exorcist: Believer","/5WzDZorFJCHyYHvAkYIAlIXWuUe.jpg":"The Accountant","/v2xclTnEXFUsuv2iI5fx2jM8Bnb.jpg":"Mars Attacks!","/2i9S68taBn9cbWSFeijX2SJsWUi.jpg":"You Only Live Twice","/57q28LASuGecIY0lS7hHyya0L00.jpg":"Batman: The Brave and the Bold","/eGG09VXrl8dvl3SjG3rbDLuJ3fZ.jpg":"Longmire","/1Pgd3CubII7NG5ULdoMWFnYyStM.jpg":"Superman & Lois","/ckLvbtslkBnkRivTVEZ5TFfEkDH.jpg":"Rambo: First Blood Part II","/sJ2kODZDEx5reXZPEkfLojWRGH2.jpg":"The World Is Not Enough","/xaoluC6b2tpvbvDygqhqP9quEOH.jpg":"Almost Famous","/cSF1I7P2rQqT88Q0SsH85ItUDtA.jpg":"The Transporter","/fcrmV5zpT0VlFr2olt5k5YQpuua.jpg":"The Man from U.N.C.L.E.","/38TnqiMcKIdlJqHn7FcmdLmJ0Ct.jpg":"Cloud Atlas","/bD5PahZGNeDh0ycWYJUkgWRAXis.jpg":"Tomorrow's Joe","/mwjT3VgCWgPrFmrtMbZnVsrfEAj.jpg":"Mirror Mirror","/n9lOuPxdnb6YceTjePhOBAJggOm.jpg":"Dora and the Lost City of Gold","/hcKFLhihbCB2LsahXwDrYUAbjLV.jpg":"For Your Eyes Only","/2l6zzSz5BE3URT06FJvVAsGOhgD.jpg":"The Prince of Egypt","/u6JJsNO4p7ohZssydScVSqAhTCe.jpg":"Superman Returns","/ulTTmxUUh92z06NXAAIhwQNrV9Y.jpg":"Back to the Future Part III","/2eYxvXhDeCSzrA5XLItzsrTbAwW.jpg":"Twister","/jzTAHnSehzDWvDq0TufqM7rj0PT.jpg":"We Bury the Dead","/vvp81DNqhtfQY0xPF0acaavsXOb.jpg":"Deep Impact","/n5jr8rFwVmg2YWIL4y5HZOJx5C3.jpg":"Evangelion: 3.0+1.0 Thrice Upon a Time","/e6EbWBJDlpKrYIdNZyJvMLLePJp.jpg":"The Evil Dead","/gSfy4OVFT4ftdV5rmUuFT6zFqoW.jpg":"Finnegan's Foursome","/cZ2MVDyp4Mt0SLfXlXHaHNz8v9k.jpg":"Star Trek: Lower Decks","/ucJV2LSJQeZPWhFMtpMuNHnBlIT.jpg":"Miss Congeniality","/8CdK9p7laDsX2h1rPginOoxsnnf.jpg":"Three Wisest Men","/j5HveqHVj5zkItpHHPBP6XdsLrI.jpg":"The Misfit of Demon King Academy","/aQX13hyNAIE9CogGB2b6ZDkTmHs.jpg":"Bates Motel","/jXlo9zc1JuXLVUe49ugAySO0qcT.jpg":"33 Photos from the Ghetto","/sBhOBTHyD7H38TgkbH5sNQ47qn1.jpg":"Contagion","/q8TLl8Lqidi1lOdPoAstuwBkAJ3.jpg":"Big Brother Canada","/1Ub0dpudjYZzKKBh3jw5PMLczmn.jpg":"Star Trek: Picard","/u1kYwbAWhoPEoIpMpUHhEdyzL4V.jpg":"Addams Family Values","/r14GYnHxLT2EAP38JMPu8aRIGrr.jpg":"Beetlejuice Beetlejuice","/xdTB7Mk1uxan1leQvC9BL7Rgj7s.jpg":"Fish Hooks","/7yjkj6gJHxUKKvdxySLkvtQ1HmE.jpg":"Event Horizon","/1v8En1kVu2khiiYuilegVFR7pIY.jpg":"Red Dwarf","/7xvnwLZ9SNWTXh5AOe9GKJPOKDI.jpg":"Wolfs","/qkCcydVDQy7xgo9PvlODthrSiMq.jpg":"Wizards of Waverly Place","/k6y98mRfqjZHMTanTtcPJu42SrW.jpg":"101 Dalmatians","/kyOjRDlph64ObGEL1WRbY6G5dO9.jpg":"Kujima: Why Sing, When You Can Warble?","/nsn5kdO5HyVB7zt4zypUYcOYlIj.jpg":"Moonraker","/jjGJvt3UFHYT309InBC8cnLPYI6.jpg":"The Thundermans: Undercover","/kfo2jPmyCUPsBnMSrO881oAfqTC.jpg":"Amphibia","/182kZtjDeuJdJxBfjMlzRzK2jgV.jpg":"Always a Catch!","/eEfhUZfRyXJjFf6Rs5hp0GlI7wR.jpg":"Dawn of the Dead","/jakNTH7uC33j50GlbUjwZsCKRd.jpg":"Food for the Soul","/2jOTrgk7stU9gn2e1oG0QI5te8E.jpg":"Looper","/nFrpxJPyTFON9qCD7IxrQAyJEI5.jpg":"The Umbrella Academy","/gT17JEgTTn4HBK36p8wHdKYKbeS.jpg":"Superman: The Animated Series","/s1GmfnnZTlTVn28pk052LlBy06B.jpg":"When Marnie Was There","/iYDjZQhyOKoZnBMpJu91ZSlTCav.jpg":"Star Trek: The Motion Picture","/wPW15b2NAOAL7s93xpODH6ut5Ax.jpg":"Dragons: Race to the Edge","/9TxG1AAM3TjuwYJWioTKAb3Y4Ju.jpg":"Younger","/81StVHLoqmBWcFYgcSlRufSTZVL.jpg":"To Kill a Mockingbird","/9aoMZRvJAxtmSz7o6fx5yWjTr8M.jpg":"Good Trouble","/wTxXaUfYpSpcpeAtjqThXqkaM3K.jpg":"Dream Productions","/23GjGDQdMHW5C2UYwSV00fE3FNi.jpg":"Band of Brothers","/apdgD0jMVALkUg2AXBdcf2Dfpw8.jpg":"Alien Resurrection","/oiWfGYrBZtnaWow8yyR0CrsVqse.jpg":"Aliens vs Predator: Requiem","/69weP3TYYhD1JWSrKwp6lS7t7jn.jpg":"Queer as Folk","/lnbAHh4HcqvqPWS9UndugU5kJB3.jpg":"The Golden Compass","/pbCwcvGagWIJrP8jOb7STcftFE5.jpg":"Olympus Has Fallen","/uwyqfW3jx96kBGi27xdpWTRCjWQ.jpg":"The Banished Court Magician Aims to Become the Strongest","/qzaXCPFQ2Q8Y9P1V7M5O2MNp66l.jpg":"Elena of Avalor","/tb2Md4ixE4At3g5HtONL2Q2gUAe.jpg":"Lilo & Stitch: The Series","/5OEIwfo4pu6zad36r4sl6OaWwRw.jpg":"Speed and Love","/69hLqlynHm0JUocBqPm9HZWuyfI.jpg":"North by Northwest","/cFXBXRmS18J9EoQuqNB1y51lxLb.jpg":"The Chi","/5mPmXhPY5rXrAuOUX2mykWz8mgd.jpg":"BUNK'D: Learning the Ropes","/5wqFdapzffnj2Iw8z5F1NVaEMpB.jpg":"Vanilla Sky","/lGMXp0O8G6ILIp87Q6voiqJscqw.jpg":"Hocus Pocus","/dTPdkrV00uuApyRFVGDxtTEVbpZ.jpg":"Evil","/uCqPWFxH0Pb5lgXahcEnNtgg2oB.jpg":"The Cleveland Show","/kcfpEqDnKStgVgNDtVdqK9TzkB5.jpg":"13 Going on 30","/eRkBZExfzvFYIiRHlG7kfZoLLPa.jpg":"Another Simple Favor","/r2KLJsQ9k3A3zE0LgAeMHDcLksd.jpg":"In Bruges","/5hTTmX3ONS3t8FUrOIh0uLMUibq.jpg":"Bubble Guppies","/YaF17rK71bGS9sTQ2l5KARn7nh.jpg":"17 Again","/mPkjI1Fwq4yvLXN0OGUJPR1PSZJ.jpg":"Dragon Ball DAIMA","/oRqXx47Nal4eUQ4g7Le6wQL2P8L.jpg":"Freaky Friday","/bLICmQ3FT7mdEqZarAWZkEPaM8a.jpg":"Mickey Mouse","/r6CER7IcLMXync0MJKk1kaQAngi.jpg":"Pokémon: The First Movie","/pBXLN8N52ltupTI3NGMpIywcDTH.jpg":"iZombie","/a4JyhbPlPWiFpywVhUPSOARdOBY.jpg":"Jessie","/ziVb61RKgSseya8ehiX8pemvaQx.jpg":"Puppy Dog Pals","/e1rH8uU1ZMvTX6TykP4MATgrOFj.jpg":"See","/o3zL3oNNX9Hv4EaQGiZOco9eiXW.jpg":"Bridget Jones: Mad About the Boy","/9dnONatdzmji7JKQQSCUhih41wR.jpg":"Deadwood","/xzBic1mOqqFqQiFdDpk3uqGKtUt.jpg":"The First Omen","/1nahQPlWV5T53LGb2T1I3LbGOR5.jpg":"The Librarians","/pOLxcd5XhsXxrq9pGHOtHw3HRyl.jpg":"Dark Winds","/zxt9xiPpdLg2xOkT8pOdBb9tXXT.jpg":"Flex X Cop","/5q04IgJAwjPiKsXNcq5Gjm49jiV.jpg":"The Comeback","/uw2uyGHgDqHRrEa6o7jmlYkfFAN.jpg":"Dream Home","/vIGQVGprMf32XUA2xLATvNsa89z.jpg":"The Real Housewives of Salt Lake City","/48YcqBIy9AxowLuo8sUsqlJhcbt.jpg":"The First 48","/gTUchPHmNjP48jIkrBPfgg4czVE.jpg":"Bluey Minisodes","/eukbp831bJAsTF1oXKOBSaqLGXK.jpg":"Pavane","/cMJsUNTf4xEuwsnlRYyt2MFL3Hp.jpg":"Under the Stars","/zCpfUGxPSaWtRfTva1VX62K9WkS.jpg":"Legends of the Condor Heroes: The Gallants","/s8T3z373yJU0vupyJlQPQCjJBvX.jpg":"The Wolverine","/xrmOIOxivuu9IIQqBkRzYjOkDHa.jpg":"Den of Thieves","/xNa90kh5CrRmkXqwkrPPY06WpZB.jpg":"Clean Slate","/teI30kDRuIRduxukupSh9WRAxqP.jpg":"Please Put Them On, Takamine-san","/dW7I5orYTLm7bEvQmZKSkyPObOl.jpg":"R.L. Stine's Pumpkinhead","/uyE1E8FB9VFgFbCmzI9cOQubBJF.jpg":"The Last Anniversary","/u4aaz8rH7zu0fWJey8EkROCqVcE.jpg":"Designated Survivor","/3BdTgwpQZmvoCWP4J3mSWO0Vlxk.jpg":"Bloody Trophy","/fCLnEZGPfZMcWqyGynyyFjQ0lc8.jpg":"The Better Sister","/er1Bz4uzBDNWnQKJS3Y1g5mDxTr.jpg":"Alert: Missing Persons Unit","/mTeY25K5pp1wO9ISp14gjM24yD.jpg":"A Beautiful Day in the Neighborhood","/hcGbAs1jkEgOyF85473KlmiVTQ6.jpg":"Winter Spring Summer or Fall","/eKmmQhXEfn1Jv1meZQsntznHg9J.jpg":"The Snowflake Effect","/cbaAom8C8rIS9V5T9nQvURznjoo.jpg":"Christmas by the Spoonful","/hABkvZchOLcZMePYklnDmLlFcaf.jpg":"Tournament of Champions: All-Star Christmas","/oeC8cQWz3teWfClQ8gAJvksNlhc.jpg":"Good Morning STARTO","/bSm83BO7EVh0MkYwJ2q3aT3C7wT.jpg":"Winter Wonderlanes","/yM2GvoIlK8QX1BDfP572vofCmqI.jpg":"Blue Lights","/7dlup4brptOJJ0h2ObUA7kOZkvp.jpg":"Riddick","/c6eLkf3qPpF4wH7XKCpQm14MFZK.jpg":"Salon de Nabi","/5GHGegwjUrX1euGolMCuESvHW7O.jpg":"The Stunt Driver","/zgeIyvSerOtg7z3KYkTxFd4X1yX.jpg":"Zack and Miri Make a Porno","/6tGCFnNWxlukLmwnLG8HMxqhsVM.jpg":"Binge Queens","/2lxr3hhOLgWgarB2rXFFhdb8Vdd.jpg":"The Cider House Rules","/1Za5YlRMkonlJP9Kxx7BOjDWJhP.jpg":"Moonstruck","/hxTZ0j5KKx9YfUk1cphfsnOhqQC.jpg":"Totally Killer","/mFuD8iLJ8KeCbWhc04xYBJGTJGf.jpg":"Invasion of the Body Snatchers","/xSDP5Cny2XxoIC8toZnHNAFE2pM.jpg":"Shakespeare & Hathaway - Private Investigators","/8dkD13xlSr51S6xCjDJB6F4Q7Ax.jpg":"Freddy vs. Jason","/qsQn1dMeMQIcYSkcLfO7XwNJ5um.jpg":"The Addams Family 2","/bMEjgQJlPo22lfXq4j5jwLbfFXW.jpg":"Billy Lynn's Long Halftime Walk","/9qqOROQB1j03u8xxzRY2JMzkhUp.jpg":"The Mule"};
function appleValidRecord(r){
  var e=r&&r.titleEvidence;
  return !!(r&&r.titlePolicy===2&&r.dateCheck===1&&e&&((e.method==="visual-review"&&e.reviewed===true&&APPLE_VISUAL_PILOT[r.path]===e.title)|| (e.method==="user-visual"&&e.reviewed===true&&APPLE_USER_TITLE_REVIEW[r.path]===e.title)|| (Number(e.confidence)>=65&&Number(e.width)>=.025&&Number(e.letterHeight)>=.032&&Number(e.passes)>=1))&&r.titleCheck==="ocr-title"&&!APPLE_REJECTED_ARTWORK[r.path]&&approvedPosterRef(r.path)&&Number(r.width)>=APPLE_MIN_WIDTH&&Number(r.height)>=APPLE_MIN_HEIGHT&&Math.abs(r.width/r.height-16/9)<.08&&Number(r.detail)>=APPLE_MIN_DETAIL&&Number(r.fineDetail)>=APPLE_MIN_FINE_DETAIL&&Number(r.detailCoverage)>=APPLE_MIN_DETAIL_COVERAGE);
}
async function appleTitledRegistry(){
  var key="landscape-registry-v2";
  var cached=startupCacheRead(key,300);
  if(cached&&cached.schemaVersion===1&&cached.posters)return cached;
  try{
    var data=unwrap(await Widget.http.get("https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/apple_tv_titled_landscapes.json",{headers:{Accept:"application/json"}}));
    if(data&&data.schemaVersion===1&&data.posters){startupCacheWrite(key,data);return data;}
  }catch(e){}
  return startupCacheRead(key,Infinity)||{posters:{}};
}
function appleMenuSafeRecord(record){
  return appleValidRecord(record)&&record.menuSafe===true&&Array.isArray(record.safeZone)&&record.qualityVersion===5&&record.safeZone.join(",")==="0.06,0.08,0.94,0.64";
}
// Exact, source-verified 4K lock for a requested artwork replacement.
var APPLE_GODFATHER_LOCK={"path":"/6b7bk6zMwOji2qlecI35sFPw5hE.jpg","provider":"tmdb","width":3840,"height":2160,"titleCheck":"ocr-title","titlePolicy":2,"titleEvidence":{"method":"visual-review","reviewed":true,"title":"The Godfather","source":"visual-title-pilot-v1"},"menuSafe":true,"safeZone":[0.06,0.08,0.94,0.64],"qualityVersion":5,"dateCheck":1,"score":5.2482,"detail":1319.54,"fineDetail":1.143,"detailCoverage":0.5806};
function appleMenuSafeCatalog(data){
  var filtered={schemaVersion:1,posters:{},chartRows:[],retainedRows:[]};
  if(!data||data.schemaVersion!==1||data.qualityVersion!==5||data.titlePolicy!==2||!data.posters)return filtered;
  filtered.chartRows=appleParseRankings(data);
  var dates=Object.create(null);
  filtered.chartRows.forEach(function(row){dates[row.mediaType+":"+row.tmdbId]=row.releaseDate;});
  Object.keys(data.posters).forEach(function(key){
    var r=data.posters[key];
    if(!r)return;
    if(key==="movie:238"&&appleNativeRecord(APPLE_GODFATHER_LOCK)){
      r=Object.assign({},r,{best:APPLE_GODFATHER_LOCK,native:APPLE_GODFATHER_LOCK});
    }
    var best=appleMenuSafeRecord(r.best)?r.best:null;
    var native=appleMenuSafeRecord(r.native)?r.native:null;
    if(best||native){
      filtered.posters[key]={best:best,native:native,checkedAt:r.checkedAt};
      // These records were discovered exclusively from trending/popular charts.
      // Retain previously qualified titles even when current rank membership shifts.
      var parts=key.split(":"),kind=parts[0],id=positiveId(parts[1]);
      if(id&&(kind==="movie"||kind==="tv")&&appleStrictSelection(filtered.posters[key])){
        filtered.retainedRows.push({id:id,tmdbId:id,type:"tmdb",mediaType:kind,
          title:r.title||"Untitled",releaseDate:dates[key]||nativeReleaseDate(r.releaseDate||r.release_date),sourceChart:"previously-trending-popular",retained:true});
      }
    }
  });
  return filtered;
}
function appleParseRankings(data){
  var rows=[];
  if(data&&data.schemaVersion===1&&data.chart==="tmdb/combined-trending-popular"&&Array.isArray(data.chartRows)){
    var seen=Object.create(null);
    var validCharts={"trending-movies":true,"trending-tv":true,"popular-movies":true,"popular-tv":true};
    data.chartRows.forEach(function(row){
      if(!row||!validCharts[row.chart]||(row.media_type!=="movie"&&row.media_type!=="tv"))return;
      var id=positiveId(row.id);
      if(!id)return;
      var key=row.media_type+":"+id;
      if(seen[key])return;
      seen[key]=true;
      var rank=rows.length+1;
      rows.push({id:id,tmdbId:id,type:"tmdb",mediaType:row.media_type,title:row.title||"Untitled",rank:rank,position:rank,releaseDate:nativeReleaseDate(row.release_date),sourceChart:row.chart,sourceChartRank:row.chartRank});
    });
  }
  return rows;
}
async function appleFetchRankings(){
  var key="apple-independent-rankings-v1";
  var cached=startupCacheRead(key,300);
  if(Array.isArray(cached)&&cached.length)return cached;
  try{
    var data=unwrap(await Widget.http.get("https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/apple_tv_combined_rankings.json",{headers:{Accept:"application/json"}}));
    var counts=data&&data.chartCounts;
    var charts=["trending-movies","trending-tv","popular-movies","popular-tv"];
    if(counts&&charts.every(function(name){return Number(counts[name])>0;})){
      var rows=appleParseRankings(data);
      if(rows.length){startupCacheWrite(key,rows);return rows;}
    }
  }catch(e){}
  var old=startupCacheRead(key,Infinity);
  return Array.isArray(old)?old:[];
}
async function appleFetchMenuSafe(){
  var key="ultra-combined-registry-v5-title-policy2-detail750-reviewed";
  var cached=startupCacheRead(key,300);
  if(cached&&cached.qualityVersion===5&&cached.titlePolicy===2&&cached.posters)return appleMenuSafeCatalog(cached);
  try{
    var data=unwrap(await Widget.http.get("https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/apple_tv_ultra_landscapes.json",{headers:{Accept:"application/json"}}));
    if(data&&data.schemaVersion===1&&data.qualityVersion===5&&data.titlePolicy===2&&data.posters){
      startupCacheWrite(key,data);
      return appleMenuSafeCatalog(data);
    }
  }catch(e){}
  return appleMenuSafeCatalog(startupCacheRead(key,Infinity));
}
function appleNativeRecord(r){
  return appleMenuSafeRecord(r)&&r.provider==="tmdb"&&/^[\/][A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(r.path);
}
function appleStrictSelection(record){
  if(!record)return null;
  var best=appleMenuSafeRecord(record.best)?record.best:null;
  var native=appleNativeRecord(record.native)?record.native:null;
  if(appleNativeRecord(best))native=best;
  if(!native)return null;
  return {best:best||native,native:native};
}
function appleTitledItem(item,registry){
  var key=item.mediaType+":"+item.tmdbId;
  var choice=appleStrictSelection(registry&&registry.posters&&registry.posters[key]);
  if(!choice)return null;
  var chosen=choice.best,nativePath=choice.native.path,url=tmdbUrl(chosen.path);
  var out=Object.assign({},item);
  out.posterPath=nativePath;
  out.detailPoster=nativePath;
  out.coverUrl=url;
  out.cleanPosterPath=url;
  out.faceSafePosterPath=url;
  out.lockedPosterPath=url;
  out.backdropPath=nativePath;
  out.backdropPaths=[nativePath];
  out.nativePosterOnly=true;
  out.posterTitleCheck="ocr-title";
  out.posterTitlePolicy=2;
  out.posterProvider=chosen.provider;
  out.posterWidth=chosen.width;
  out.posterHeight=chosen.height;
  out.posterDetail=chosen.detail;
  ["titleLogoPath","titleLogoUrl","logoUrl","logoPath","titleLogoRawPath","titleLogoAlternates","titleLogoPinned","rexPosterOverride","cleanPosterAlternates","_appleNativeTitle","_appleLandscapeFallback"].forEach(function(k){delete out[k];});
  return out;
}
/* Read the raw ranked feed, not the textless-eligible result. This lets lower
 * ranked entries replace weak artwork and avoids extra per-title network calls. */
async function appleRawTrending(){
  var key="ultra-raw-trending-v3-meta";
  var cached=startupCacheRead(key,CACHE_SECONDS);
  if(Array.isArray(cached)&&cached.length)return cached;
  var rows=[],seen=Object.create(null),rank=0;
  try{
    for(var page=1;page<=APPLE_SCAN_PAGES;page++){
      var data=unwrap(await Widget.tmdb.get("trending/all/day",{params:{language:"en-US",page:page}}));
      var list=Array.isArray(data)?data:data&&data.results;
      if(!Array.isArray(list))throw Error("Invalid trending chart");
      if(!list.length)break;
      list.forEach(function(row){
        rank++;
        if(!row||(row.media_type!=="movie"&&row.media_type!=="tv"))return;
        var id=positiveId(row.id);
        if(!id)return;
        var key=row.media_type+":"+id;
        if(seen[key])return;
        seen[key]=true;
        rows.push({id:id,tmdbId:id,type:"tmdb",mediaType:row.media_type,title:row.title||row.name||"Untitled",rank:rank,position:rank,releaseDate:nativeReleaseDate(row.release_date||row.first_air_date),overview:typeof row.overview==="string"?row.overview:"",voteAverage:Number(row.vote_average)||0,voteCount:Number(row.vote_count)||0,originalLanguage:row.original_language||""});
      });
      if(data&&Number(data.total_pages)>0&&page>=Number(data.total_pages))break;
    }
    if(rows.length)startupCacheWrite(key,rows);
  }catch(error){
    var prior=startupCacheRead(key,Infinity);
    if(Array.isArray(prior)&&prior.length)return prior;
    if(!rows.length)throw error;
  }
  return rows;
}
// User excluded the original permanently from this feed, not from the catalog.
var APPLE_EXCLUDED_TITLES={"tv:4556":true, "tv:63174":true, "movie:16871":true, "movie:8413":true, "movie:713704":true, "movie:1461254":true, "movie:11906":true, "movie:764":true, "movie:807172":true};
function appleHQBackfill(rows,registry){
  var out=[],seen=Object.create(null);
  for(var i=0;i<rows.length;i++){
    var row=rows[i],key=row.mediaType+":"+row.tmdbId;
    if(seen[key]||APPLE_EXCLUDED_TITLES[key])continue;
    seen[key]=true;
    var item=appleTitledItem(row,registry);
    if(item)out.push(item);
  }
  // Every verified title is eligible immediately, even in a partial last page.
  return out;
}
/* Top Shelf rotation is request-driven. Do not invalidate the 30-minute
 * underlying chart cache or any per-title artwork cache. */
var APPLE_ROTATION_SIZE=8;
var APPLE_ROTATION_MS=30000;
var appleRotationMemory=null;

// Keep one seed for the whole cycle, then draw a new one to regroup the titles.
function appleNewCycleSeed(now){
  return "rex-balanced-2:"+now.toString(36)+":"+Math.floor(Math.random()*4294967296).toString(36);
}
var APPLE_INITIAL_SPOTLIGHT={
  "tv:218344":true,"tv:130103":true,"movie:1715":true,"tv:77493":true,
  "movie:10358":true,"movie:974931":true,"movie:1773195":true,"movie:1562777":true,
  "movie:87421":true,"tv:139541":true,"movie:2039":true,"movie:11850":true,
  "movie:6466":true,"movie:639721":true,"movie:293767":true,"movie:504172":true
};
// Older staged reviews can predate publication: seed the launch cohort above.
var APPLE_SPOTLIGHT_BASELINE=Date.parse("2026-12-03T17:52:30.892Z");
function appleRotationHash(s){
  var h=2166136261;
  for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
  h^=h>>>16;h=Math.imul(h,0x85ebca6b);
  h^=h>>>13;h=Math.imul(h,0xc2b2ae35);
  return (h^(h>>>16))>>>0;
}
function appleBalancedOrder(rows,registry,seed){
  if(rows.length<2)return rows;
  var pages=Math.ceil(rows.length/APPLE_ROTATION_SIZE);
  var entries=rows.map(function(row){
    var key=row.mediaType+":"+row.tmdbId;
    var record=registry.posters[key];
    var at=Date.parse(record&&record.checkedAt||"")||0;
    return {row:row,key:key,at:at,hash:appleRotationHash(seed+":"+key)};
  });
  function byHash(a,b){
    return a.hash-b.hash||(a.key<b.key?-1:a.key>b.key?1:0);
  }
  var focus=entries.filter(function(e){
    return e.at>APPLE_SPOTLIGHT_BASELINE||APPLE_INITIAL_SPOTLIGHT[e.key];
  }).sort(function(a,b){return b.at-a.at||byHash(a,b);})
    .slice(0,Math.min(pages,16,Math.max(1,Math.floor(rows.length/4))));
  // Put one newer poster in the first group, then one in each remaining band.
  // Shuffle the other recent posters within those bands so they aren't in date order.
  focus=focus.slice(0,1).concat(focus.slice(1).sort(byHash));
  var out=new Array(rows.length),reserved=Object.create(null);
  focus.forEach(function(e,i){
    var begin=Math.floor(i*pages/focus.length)*APPLE_ROTATION_SIZE;
    var end=Math.min(rows.length,Math.floor((i+1)*pages/focus.length)*APPLE_ROTATION_SIZE);
    var window=i===0?Math.min(end-begin,APPLE_ROTATION_SIZE):end-begin;
    out[begin+appleRotationHash(seed+":slot:"+e.key)%window]=e.row;
    reserved[e.key]=true;
  });
  // Mix the remaining movies and TV shows in their overall proportions.
  var movies=[],tv=[];
  entries.filter(function(e){return !reserved[e.key];}).sort(byHash).forEach(function(e){
    (e.row.mediaType==="tv"?tv:movies).push(e.row);
  });
  var total=movies.length+tv.length,m=0,t=0,filled=0;
  for(var j=0;j<out.length;j++){
    if(out[j])continue;
    filled++;
    if(t<tv.length&&(m===movies.length||t<Math.round(filled*tv.length/total)))out[j]=tv[t++];
    else out[j]=movies[m++];
  }
  return out;
}

var APPLE_PRIORITY_LAUNCH=Date.parse("2026-12-04T02:29:42Z");
function appleRotationPage(rows,now,previous,safe){
  var byKey=new Map();
  (Array.isArray(rows)?rows:[]).forEach(function(row){
    var key=row.mediaType+":"+row.tmdbId;
    if(!byKey.has(key))byKey.set(key,row);
  });
  if(!byKey.size)return {items:[],state:previous};
  var valid=previous&&Array.isArray(previous.current)&&Array.isArray(previous.shown)&&
    Number.isFinite(previous.at);
  var at=valid?Math.min(previous.at,now):now;
  // Migrate old cached state without losing any posters already shown.
  var cycleSeed=valid&&typeof previous.cycleSeed==="string"&&previous.cycleSeed?previous.cycleSeed:appleNewCycleSeed(now);
  var current=valid?previous.current.filter(function(key){return byKey.has(key);}):[];
  var roster=Array.from(byKey.keys());
  var priorRoster=valid&&Array.isArray(previous.roster)?new Set(previous.roster):null;
  function verifiedAt(key){
    var record=safe&&safe.posters&&safe.posters[key];
    return Date.parse(record&&record.checkedAt||"")||0;
  }
  var admissions=roster.filter(function(key){
    if(byKey.get(key).retained)return false;
    return priorRoster?!priorRoster.has(key):verifiedAt(key)>APPLE_PRIORITY_LAUNCH;
  });
  admissions.sort(function(a,b){
    return (!priorRoster?verifiedAt(b)-verifiedAt(a):0)||
      (Number(byKey.get(a).rank)||Infinity)-(Number(byKey.get(b).rank)||Infinity);
  });
  var keepPriority=valid&&Array.isArray(previous.priority)?previous.priority:[];
  if(admissions.length&&keepPriority.length){
    var alreadyShown=new Set(previous.shown);
    keepPriority=keepPriority.filter(function(key){return !alreadyShown.has(key);});
  }
  // Keep earlier admissions behind the latest arrivals so simultaneous waves
  // can fill following groups, rather than falling back into the shuffle.
  var priority=Array.from(new Set(admissions.concat(keepPriority))).filter(function(key){
    return byKey.has(key)&&!byKey.get(key).retained;
  });
  if(current.length&&now-at<APPLE_ROTATION_MS){
    // Record arrivals now but leave the currently visible group alone.
    return {items:current.map(function(key){return byKey.get(key);}),
      state:{current:previous.current,shown:previous.shown,at:at,roster:roster,priority:priority,cycleSeed:cycleSeed}};
  }
  var shown=new Set(valid?previous.shown:[]);
  // Do not pad the last group, or reshuffle while the current group is on screen.
  // Start a new cycle only after every currently eligible title was served.
  var rollover=roster.every(function(key){return shown.has(key);});
  if(rollover){
    shown.clear();
    cycleSeed=appleNewCycleSeed(now);
    // Earlier admissions were already served in the cycle that just ended.
    priority=[];
  }
  var chosen=new Set(priority);
  var balanced=appleBalancedOrder(Array.from(byKey.values()),safe||{posters:{}},cycleSeed).map(function(row){
    return row.mediaType+":"+row.tmdbId;
  });
  var unseen=priority.concat(balanced.filter(function(key){return !chosen.has(key);}))
    .filter(function(key){return !shown.has(key);});
  if(rollover&&unseen.length>=APPLE_ROTATION_SIZE+current.length){
    // Keep the previous cycle's final group out of the next opening group.
    var lastGroup=new Set(current);
    unseen=unseen.filter(function(key){return !lastGroup.has(key);})
      .concat(unseen.filter(function(key){return lastGroup.has(key);}));
  }
  current=unseen.slice(0,APPLE_ROTATION_SIZE);
  current.forEach(function(key){shown.add(key);});
  return {items:current.map(function(key){return byKey.get(key);}),
    state:{current:current,shown:Array.from(shown),at:now,roster:roster,priority:priority,cycleSeed:cycleSeed}};
}

/* Metadata enrichment is independent of the locked artwork and rank. */
function appleTitleDetails(data,kind){
  if(!data||typeof data!=="object")return {};
  var out={};
  var overview=typeof data.overview==="string"?data.overview.trim():"";
  if(overview){out.overview=overview;out.synopsis=overview;out.description=overview;}
  var genres=(Array.isArray(data.genres)?data.genres:[]).map(function(x){return x&&x.name;}).filter(Boolean);
  if(genres.length){out.genres=genres;out.genreTitle=genres.join(" / ");out.genreItems=data.genres.filter(function(g){return g&&g.id!=null&&g.name;}).map(function(g){return {id:String(g.id),title:String(g.name)};});}
  var rate=Number(data.vote_average),votes=Number(data.vote_count);
  if(Number.isFinite(rate)&&rate>0&&rate<=10&&votes>0){out.rating=rate;out.voteAverage=rate;out.voteCount=votes;out.tmdbRating=rate;}
  var runtime=kind==="movie"?Number(data.runtime):Number((data.episode_run_time||[])[0]);
  if(runtime>0){out.runtime=runtime;out.duration=runtime*60;out.durationText=(Math.floor(runtime/60)>0?Math.floor(runtime/60)+"h ":"")+(runtime%60)+"m";}
  var date=nativeReleaseDate(kind==="movie"?data.release_date:data.first_air_date);
  if(date){out.releaseDate=date;out.year=Number(date.slice(0,4));}
  var credits=data.credits||{};
  var cast=(Array.isArray(credits.cast)?credits.cast:[]).slice(0,6).map(function(x){return x&&x.name;}).filter(Boolean);
  if(cast.length){out.cast=cast;out.castTitle=cast.join(", ");}
  var creators=(kind==="tv"?(data.created_by||[]):(credits.crew||[]).filter(function(x){return x&&x.job==="Director";})).map(function(x){return x&&x.name;}).filter(Boolean);
  if(creators.length){if(kind==="tv")out.creators=creators;else out.directors=creators;out.directorTitle=creators.join(", ");}
  // Rex's published VideoItem schema consumes peoples, not cast/directors.
  var people=[],seen=Object.create(null);
  function addPerson(person,role){
    if(!person||person.id==null||!person.name)return;
    var key=String(person.id)+":"+role;
    if(seen[key])return;
    seen[key]=true;
    var p={id:String(person.id),title:String(person.name),role:role};
    if(tmdbPath(person.profile_path))p.avatar=tmdbUrl(person.profile_path);
    people.push(p);
  }
  (Array.isArray(credits.cast)?credits.cast:[]).slice(0,6).forEach(function(p){addPerson(p,"Actor");});
  (Array.isArray(credits.crew)?credits.crew:[]).filter(function(p){return p&&p.job==="Director";}).slice(0,3).forEach(function(p){addPerson(p,"Director");});
  if(kind==="tv")(Array.isArray(data.created_by)?data.created_by:[]).slice(0,3).forEach(function(p){addPerson(p,"Creator");});
  if(people.length)out.peoples=people;
  if(kind==="tv"){
    if(Number(data.number_of_seasons)>0)out.numberOfSeasons=Number(data.number_of_seasons);
    if(Number(data.number_of_episodes)>0)out.numberOfEpisodes=Number(data.number_of_episodes);
    var network=(data.networks||[])[0];if(network&&network.name){out.originalNetwork=network.name;if(network.logo_path)out.networkLogoPath=network.logo_path;}
  }
  var ratingRows=kind==="tv"?(data.content_ratings||{}).results:(data.release_dates||{}).results;
  if(Array.isArray(ratingRows)){
    var ca=ratingRows.find(function(x){return x&&x.iso_3166_1==="CA";});
    var us=ratingRows.find(function(x){return x&&x.iso_3166_1==="US";});
    var cert=function(row){if(!row)return "";if(kind==="tv")return row.rating||"";var found=(row.release_dates||[]).find(function(x){return x&&x.certification;});return found&&found.certification||"";};
    var certification=cert(ca)||cert(us);
    if(certification){out.certification=certification;out.contentRating=certification;out.certificationCountry=cert(ca)?"CA":"US";}
  }
  if(typeof data.status==="string"&&data.status)out.status=data.status;
  if(typeof data.original_language==="string"&&data.original_language)out.language=data.original_language;
  return out;
}
async function appleEnrichDetails(item){
  var key="apple-detail-rex-native-v2:"+item.mediaType+":"+item.tmdbId;
  var cached=startupCacheRead(key,86400);
  if(!cached){
    try{
      var detail=unwrap(await Widget.tmdb.get(item.mediaType+"/"+item.tmdbId,{params:{language:"en-US",append_to_response:item.mediaType==="movie"?"credits,release_dates":"credits,content_ratings"}}));
      if(detail&&Number(detail.id)===Number(item.tmdbId)){
        cached=appleTitleDetails(detail,item.mediaType);
        startupCacheWrite(key,cached);
      }
    }catch(e){cached=startupCacheRead(key,Infinity);}
  }
  var out=Object.assign({},item,cached||{});
  var synopsis=out.overview||out.synopsis||out.description;
  if(synopsis){out.overview=synopsis;out.synopsis=synopsis;out.description=synopsis;}
  if(!out.rating&&out.voteAverage>0&&out.voteCount>0){out.rating=out.voteAverage;out.tmdbRating=out.voteAverage;}
  if(!out.year&&out.releaseDate)out.year=Number(out.releaseDate.slice(0,4));
  return out;
}
async function appleEnrichGroup(items){
  var results=[];
  for(var i=0;i<items.length;i+=4){
    var batch=await Promise.all(items.slice(i,i+4).map(appleEnrichDetails));
    results=results.concat(batch);
  }
  return results;
}
function appleDisplayTitleKey(title){
  return String(title||"").normalize("NFKC").replace(/[‘’]/g,"'")
    .replace(/[“”]/g,'"').trim().replace(/\s+/g," ").toLowerCase();
}
async function appleNewestTitles(rows){
  var groups=Object.create(null),keep=new Set();
  rows.forEach(function(item){
    var key=appleDisplayTitleKey(item.title);
    if(!key||key==="untitled"){keep.add(item);return;}
    (groups[key]||(groups[key]=[])).push(item);
  });
  await Promise.all(Object.keys(groups).map(async function(key){
    var group=groups[key];
    if(group.length===1){keep.add(group[0]);return;}
    // Retained rows can be absent from today's charts. Resolve missing
    // release dates only for collisions to keep the normal carousel fast.
    var dates=await Promise.all(group.map(async function(item){
      var date=nativeReleaseDate(item.releaseDate);
      if(date)return date;
      try{return nativeReleaseDate((await appleEnrichDetails(item)).releaseDate);}
      catch(e){return "";}
    }));
    var winner=0;
    for(var i=1;i<group.length;i++)if(dates[i]>dates[winner])winner=i;
    if(dates[winner]&&!group[winner].releaseDate)group[winner].releaseDate=dates[winner];
    keep.add(group[winner]);
  }));
  // Keep the winner's existing position; a tie keeps the higher-ranked entry.
  return rows.filter(function(item){return keep.has(item);});
}
var APPLE_ACTIVE_TITLE_CAP=500;
async function appleActiveTopShelfRows(rankedRows,safe){
  // Keep chart priority (then retained titles); shuffle only the selected roster.
  var eligible=await appleNewestTitles(appleHQBackfill(rankedRows.concat(safe.retainedRows||[]),safe));
  return eligible.slice(0,APPLE_ACTIVE_TITLE_CAP);
}
async function loadAppleTVTrending(params){
  var sources=await Promise.all([appleFetchMenuSafe(),appleFetchRankings()]);
  var safe=sources[0],rankings=sources[1];
  // Refresh membership independently; only the verified artwork catalog
  // decides whether any ranked title is eligible for the carousel.
  var raw=rankings.length?rankings:(safe.chartRows.length?safe.chartRows:await appleRawTrending());
  var rows=await appleActiveTopShelfRows(raw,safe);
  // Fail closed: only current Ultra HQ records, never older catalogs.
  var key="top-shelf-ultra-combined-v7-no-repeat";
  var stored=startupCacheRead(key,Infinity);
  var previous=stored||appleRotationMemory;
  var next=appleRotationPage(rows,Date.now(),previous,safe);
  if(next.state){
    appleRotationMemory=next.state;
    startupCacheWrite(key,next.state);
  }
  return appleEnrichGroup(next.items);
}
