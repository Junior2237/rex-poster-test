/* Independent Apple TV pilot. Only reviewed native textless artwork is eligible. */
var WidgetMetadata = {
  id:"junior.apple.tv.today.trending.textless.4k",
  title:"Apple TV — Today’s Trending in 4K (Textless)",
  description:"Today’s TMDB Trending movies and shows with reviewed native 4K textless landscape artwork.",
  author:"Junior",version:"1.0.2",requiredVersion:"0.0.1",
  modules:[{id:"apple-tv-today-trending-textless-4k",title:"Today’s Trending — Textless 4K",functionName:"loadTodayTrendingTextless4K",cacheDuration:30,params:[]}]
};
var SOURCE="https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/apple_tv_today_trending_artwork.json";
var CDN="https://image.tmdb.org/t/p/original";
var STATE_KEY="junior.apple.tv.today.trending.textless.4k.rotation.v1";
var EXCLUDED=new Set(["tv:4556","tv:63174","movie:16871","movie:8413","movie:713704","movie:1461254","movie:11906","movie:764","movie:807172"]);
var reviewed=[
  {
    "key": "movie:1515392",
    "rank": 1,
    "title": "Bad Day",
    "path": "/uOzMDJN7qnvTWhqA15QWVxk3nvm.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 750.51,
    "fineDetail": 2.7825,
    "coverage": 0.9583
  },
  {
    "key": "movie:1003596",
    "rank": 2,
    "title": "Avengers: Doomsday",
    "path": "/tXNt66khUBZcusc22INKCeGRr4l.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 911.46,
    "fineDetail": 2.8759,
    "coverage": 0.8542
  },
  {
    "key": "movie:1625106",
    "rank": 6,
    "title": "Permafrost",
    "path": "/vuxT3TEvzfMB0PCFVt4O4A4DiDL.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 782.6,
    "fineDetail": 3.1049,
    "coverage": 0.9565
  },
  {
    "key": "movie:791523",
    "rank": 9,
    "title": "Wildwood",
    "path": "/kTkAxeGZeAPfjMxtb9LOWs6PHfx.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 871,
    "fineDetail": 3.9391,
    "coverage": 0.8
  },
  {
    "key": "movie:1437511",
    "rank": 10,
    "title": "How to Rob a Bank",
    "path": "/dA58Q4Sw8MG0JqMIZflopT7Y1l1.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 1287.06,
    "fineDetail": 3.3099,
    "coverage": 0.7073
  },
  {
    "key": "tv:103540",
    "rank": 13,
    "title": "Percy Jackson and the Olympians",
    "path": "/sAxx25ijwYQ8xsT56wu2IzvIRss.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 2185.56,
    "fineDetail": 5.4091,
    "coverage": 0.9565
  },
  {
    "key": "movie:1389765",
    "rank": 15,
    "title": "Batman: Knightfall Part 2: Knightquest",
    "path": "/3yyo3GsKNYKoQ0MHYZGjsLTZyur.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 925.89,
    "fineDetail": 2.4685,
    "coverage": 0.8261
  },
  {
    "key": "tv:153312",
    "rank": 17,
    "title": "Tulsa King",
    "path": "/v1d3baYqMfyQKxBHXu5Pmu6vTZ3.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 1542.2,
    "fineDetail": 5.5578,
    "coverage": 0.8723
  },
  {
    "key": "movie:1300968",
    "rank": 22,
    "title": "The Hunger Games: Sunrise on the Reaping",
    "path": "/Ac56cVxw43dUY7rUIjadk0ro0xt.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 1623.33,
    "fineDetail": 4.7781,
    "coverage": 0.8
  },
  {
    "key": "movie:1170608",
    "rank": 5,
    "title": "Dune: Part Three",
    "path": "/eRTve1oMUT3Ofo5Cwi34cAUuUKI.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 1178.24,
    "fineDetail": 2.4315,
    "coverage": 0.7111
  },
  {
    "key": "movie:969681",
    "rank": 12,
    "title": "Spider-Man: Brand New Day",
    "path": "/nueaXhQrAjX1mFDowITYCN5OtPC.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 1002.59,
    "fineDetail": 3.2644,
    "coverage": 0.9
  },
  {
    "key": "movie:1368337",
    "rank": 14,
    "title": "The Odyssey",
    "path": "/jxNQS1uw9Wd7k237zv5AerO0iz8.jpg",
    "width": 3840,
    "height": 2160,
    "detail": 959.73,
    "fineDetail": 3.6907,
    "coverage": 0.8649
  }
];
var memory=null;
function payload(res){
  for(var i=0;i<3&&res&&typeof res==="object"&&res.data!==undefined;i++)res=res.data;
  return typeof res==="string"?JSON.parse(res):res;
}
function validChart(d,now){
  var t=Date.parse(d&&d.generatedAt);
  return d&&d.schemaVersion===1&&t<=now+60000&&now-t<90*60000&&
    Array.isArray(d.chart)&&d.chart.length>0&&d.chart.length<=22&&
    new Set(d.chart.map(function(r){return r&&r.key;})).size===d.chart.length&&
    d.chart.every(function(r,i){return r&&/^(movie|tv):[1-9][0-9]*$/.test(r.key)&&r.rank===i+1&&typeof r.title==="string";});
}
function buildRows(chart) {
  var byKey=new Map(reviewed.map(function(a){return [a.key,a];}));
  var byTitle=new Map();
  chart.forEach(function(r){
    var a=byKey.get(r.key);
    if(!a||EXCLUDED.has(r.key)||!/^\/[A-Za-z0-9_-]+\.(jpe?g|png)$/i.test(a.path)||a.width<3840||a.height<2160||
      Math.abs(a.width/a.height-16/9)>=.08||a.detail<750||a.fineDetail<.95||a.coverage<.25)return;
    var n=r.title.normalize("NFKC").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').trim().replace(/\s+/g," ").toLowerCase()||r.key;
    var prev=byTitle.get(n);
    if(!prev||String(r.releaseDate||"")>String(prev.releaseDate||""))byTitle.set(n,r);
  });
  return Array.from(byTitle.values()).sort(function(a,b){return a.rank-b.rank;}).map(function(r){
    var a=byKey.get(r.key),parts=r.key.split(":"),id=Number(parts[1]),date=r.releaseDate||"";
    return {id:id,tmdbId:id,type:"tmdb",mediaType:parts[0],title:r.title,releaseDate:date,year:date?Number(date.slice(0,4)):undefined,
      posterPath:a.path,detailPoster:a.path,backdropPath:a.path,backdropPaths:[a.path],coverUrl:CDN+a.path,nativePosterOnly:true,
      posterWidth:a.width,posterHeight:a.height,sourceChart:"trending-all-day",sourceChartRank:r.rank};
  });
}
function readState(now){
  function valid(v){
    return v&&Number.isFinite(v.at)&&v.at<=now&&Array.isArray(v.shown)&&Array.isArray(v.page);
  }
  try{
    var v=Widget.storage.get(STATE_KEY);
    v=typeof v==="string"?JSON.parse(v):v;
    if(valid(v)&&(!valid(memory)||v.at>=memory.at))return v;
  }catch(e){}
  return valid(memory)?memory:null;
}
function pageRows(rows,now){
  if(!rows.length)return [];
  function key(r){return r.mediaType+":"+r.tmdbId;}
  var keys=rows.map(key),active=new Set(keys),s=readState(now);
  var page=s?s.page.filter(function(k){return active.has(k);}):[];
  if(!s||!page.length||now-s.at>=30000){
    // Rank changes never reset a cycle. A title that leaves and returns
    // before the cycle finishes is still considered shown.
    var seen=new Set(s?s.shown:[]);
    var remaining=keys.filter(function(k){return !seen.has(k);});
    if(!remaining.length){seen.clear();remaining=keys;}
    page=remaining.slice(0,8);
    page.forEach(function(k){seen.add(k);});
    s={at:now,shown:Array.from(seen).slice(-256),page:page};
    memory=s;
    try{Widget.storage.set(STATE_KEY,JSON.stringify(s));}catch(e){}
  }
  var current=new Set(page);
  return rows.filter(function(r){return current.has(key(r));});
}
async function loadTodayTrendingTextless4K(){
  var now=Date.now(),d;
  try{
    d=payload(await Widget.http.get(SOURCE,{headers:{Accept:"application/json"}}));
    if(!validChart(d,now))return [];
    return pageRows(buildRows(d.chart),now);
  }catch(e){return [];}
}
