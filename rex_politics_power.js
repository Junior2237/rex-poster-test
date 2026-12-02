/*
 * Rex standalone curated row — no custom artwork or external credentials.
 * Standard TMDB metadata only; titles are curated, not popularity-ranked.
 */
var WidgetMetadata = {
  id: "junior.politics.power",
  title: "Politics & Power",
  description: "A curated collection of 100 movies and 50 TV shows.",
  author: "Junior",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  modules: [{
    id: "politics-power",
    title: "Politics & Power",
    functionName: "loadPoliticsPower",
    cacheDuration: 300,
    params: []
  }]
};
var TITLES = [
  [
    "movie",
    "All the President's Men",
    1976
  ],
  [
    "movie",
    "The Ides of March",
    2011
  ],
  [
    "tv",
    "House of Cards",
    2013
  ],
  [
    "movie",
    "The Manchurian Candidate",
    1962
  ],
  [
    "movie",
    "The Contender",
    2000
  ],
  [
    "tv",
    "The West Wing",
    1999
  ],
  [
    "movie",
    "Primary Colors",
    1998
  ],
  [
    "movie",
    "Wag the Dog",
    1997
  ],
  [
    "tv",
    "The Diplomat",
    2023
  ],
  [
    "movie",
    "The Candidate",
    1972
  ],
  [
    "movie",
    "The American President",
    1995
  ],
  [
    "tv",
    "Borgen",
    2010
  ],
  [
    "movie",
    "The Campaign",
    2012
  ],
  [
    "movie",
    "The Great Debaters",
    2007
  ],
  [
    "tv",
    "Designated Survivor",
    2016
  ],
  [
    "movie",
    "Dave",
    1993
  ],
  [
    "movie",
    "Mr. Smith Goes to Washington",
    1939
  ],
  [
    "tv",
    "Madam Secretary",
    2014
  ],
  [
    "movie",
    "Advise & Consent",
    1962
  ],
  [
    "movie",
    "The Best Man",
    1964
  ],
  [
    "tv",
    "Veep",
    2012
  ],
  [
    "movie",
    "The Last Hurrah",
    1958
  ],
  [
    "movie",
    "A Face in the Crowd",
    1957
  ],
  [
    "tv",
    "The Thick of It",
    2005
  ],
  [
    "movie",
    "The Great McGinty",
    1940
  ],
  [
    "movie",
    "Bob Roberts",
    1992
  ],
  [
    "tv",
    "Yes Minister",
    1980
  ],
  [
    "movie",
    "Bulworth",
    1998
  ],
  [
    "movie",
    "The Distinguished Gentleman",
    1992
  ],
  [
    "tv",
    "Yes, Prime Minister",
    1986
  ],
  [
    "movie",
    "The Front Runner",
    2018
  ],
  [
    "movie",
    "Game Change",
    2012
  ],
  [
    "tv",
    "Scandal",
    2012
  ],
  [
    "movie",
    "Recount",
    2008
  ],
  [
    "movie",
    "The Special Relationship",
    2010
  ],
  [
    "tv",
    "The Newsroom",
    2012
  ],
  [
    "movie",
    "The Deal",
    2003
  ],
  [
    "movie",
    "The Queen",
    2006
  ],
  [
    "tv",
    "The Politician",
    2019
  ],
  [
    "movie",
    "The Iron Lady",
    2011
  ],
  [
    "movie",
    "Darkest Hour",
    2017
  ],
  [
    "tv",
    "The Good Wife",
    2009
  ],
  [
    "movie",
    "The King's Speech",
    2010
  ],
  [
    "movie",
    "Lincoln",
    2012
  ],
  [
    "tv",
    "The Good Fight",
    2017
  ],
  [
    "movie",
    "JFK",
    1991
  ],
  [
    "movie",
    "Thirteen Days",
    2000
  ],
  [
    "tv",
    "The Crown",
    2016
  ],
  [
    "movie",
    "Frost/Nixon",
    2008
  ],
  [
    "movie",
    "Nixon",
    1995
  ],
  [
    "tv",
    "John Adams",
    2008
  ],
  [
    "movie",
    "W.",
    2008
  ],
  [
    "movie",
    "Vice",
    2018
  ],
  [
    "tv",
    "The First Lady",
    2022
  ],
  [
    "movie",
    "The Butler",
    2013,
    "Lee Daniels' The Butler"
  ],
  [
    "movie",
    "Selma",
    2014
  ],
  [
    "tv",
    "The Loudest Voice",
    2019
  ],
  [
    "movie",
    "Milk",
    2008
  ],
  [
    "movie",
    "Malcolm X",
    1992
  ],
  [
    "tv",
    "The Comey Rule",
    2020
  ],
  [
    "movie",
    "Gandhi",
    1982
  ],
  [
    "movie",
    "Mandela: Long Walk to Freedom",
    2013
  ],
  [
    "tv",
    "Gaslit",
    2022
  ],
  [
    "movie",
    "Invictus",
    2009
  ],
  [
    "movie",
    "The Last King of Scotland",
    2006
  ],
  [
    "tv",
    "White House Plumbers",
    2023
  ],
  [
    "movie",
    "The Death of Stalin",
    2017
  ],
  [
    "movie",
    "The Great Dictator",
    1940
  ],
  [
    "tv",
    "Mrs. America",
    2020
  ],
  [
    "movie",
    "The Lives of Others",
    2006,
    "Das Leben der Anderen"
  ],
  [
    "movie",
    "Good Bye, Lenin!",
    2003
  ],
  [
    "tv",
    "The Regime",
    2024
  ],
  [
    "movie",
    "Downfall",
    2004,
    "Der Untergang"
  ],
  [
    "movie",
    "The Baader Meinhof Complex",
    2008,
    "Der Baader Meinhof Komplex"
  ],
  [
    "tv",
    "A Very English Scandal",
    2018
  ],
  [
    "movie",
    "Z",
    1969
  ],
  [
    "movie",
    "The Battle of Algiers",
    1966,
    "La battaglia di Algeri"
  ],
  [
    "tv",
    "A Very British Scandal",
    2021
  ],
  [
    "movie",
    "Missing",
    1982
  ],
  [
    "movie",
    "State of Siege",
    1972,
    "État de siège"
  ],
  [
    "tv",
    "The State Within",
    2006
  ],
  [
    "movie",
    "The Official Story",
    1985,
    "La historia oficial"
  ],
  [
    "movie",
    "Argentina, 1985",
    2022
  ],
  [
    "tv",
    "Bodyguard",
    2018
  ],
  [
    "movie",
    "No",
    2012
  ],
  [
    "movie",
    "The Secret in Their Eyes",
    2009,
    "El secreto de sus ojos"
  ],
  [
    "tv",
    "State of Play",
    2003
  ],
  [
    "movie",
    "The Motorcycle Diaries",
    2004,
    "Diarios de motocicleta"
  ],
  [
    "movie",
    "Che: Part One",
    2008,
    "Che: El argentino"
  ],
  [
    "tv",
    "Secret State",
    2012
  ],
  [
    "movie",
    "Che: Part Two",
    2008,
    "Che: Guerrilla"
  ],
  [
    "movie",
    "The Year of Living Dangerously",
    1982
  ],
  [
    "tv",
    "The Honourable Woman",
    2014
  ],
  [
    "movie",
    "The Killing Fields",
    1984
  ],
  [
    "movie",
    "Hotel Rwanda",
    2004
  ],
  [
    "tv",
    "The Americans",
    2013
  ],
  [
    "movie",
    "Sometimes in April",
    2005
  ],
  [
    "movie",
    "The Constant Gardener",
    2005
  ],
  [
    "tv",
    "Homeland",
    2011
  ],
  [
    "movie",
    "The Interpreter",
    2005
  ],
  [
    "movie",
    "Syriana",
    2005
  ],
  [
    "tv",
    "The Bureau",
    2015,
    "Le Bureau des légendes"
  ],
  [
    "movie",
    "The Good Shepherd",
    2006
  ],
  [
    "movie",
    "Tinker Tailor Soldier Spy",
    2011
  ],
  [
    "tv",
    "Slow Horses",
    2022
  ],
  [
    "movie",
    "The Spy Who Came in from the Cold",
    1965
  ],
  [
    "movie",
    "Bridge of Spies",
    2015
  ],
  [
    "tv",
    "The Night Manager",
    2016
  ],
  [
    "movie",
    "Argo",
    2012
  ],
  [
    "movie",
    "Munich",
    2005
  ],
  [
    "tv",
    "The Little Drummer Girl",
    2018
  ],
  [
    "movie",
    "The Report",
    2019
  ],
  [
    "movie",
    "Official Secrets",
    2019
  ],
  [
    "tv",
    "Deutschland 83",
    2015
  ],
  [
    "movie",
    "The Post",
    2017
  ],
  [
    "movie",
    "Spotlight",
    2015
  ],
  [
    "tv",
    "The Spy",
    2019
  ],
  [
    "movie",
    "Snowden",
    2016
  ],
  [
    "movie",
    "Citizenfour",
    2014
  ],
  [
    "tv",
    "Tehran",
    2020
  ],
  [
    "movie",
    "The Fifth Estate",
    2013
  ],
  [
    "movie",
    "The Insider",
    1999
  ],
  [
    "tv",
    "Fauda",
    2015,
    "פאודה"
  ],
  [
    "movie",
    "The Parallax View",
    1974
  ],
  [
    "movie",
    "Three Days of the Condor",
    1975
  ],
  [
    "tv",
    "Occupied",
    2015,
    "Okkupert"
  ],
  [
    "movie",
    "The Conversation",
    1974
  ],
  [
    "movie",
    "Enemy of the State",
    1998
  ],
  [
    "tv",
    "Years and Years",
    2019
  ],
  [
    "movie",
    "Absolute Power",
    1997
  ],
  [
    "movie",
    "State of Play",
    2009
  ],
  [
    "tv",
    "The Plot Against America",
    2020
  ],
  [
    "movie",
    "The Pelican Brief",
    1993
  ],
  [
    "movie",
    "The Whistleblower",
    2010
  ],
  [
    "tv",
    "The Man in the High Castle",
    2015
  ],
  [
    "movie",
    "The Ghost Writer",
    2010
  ],
  [
    "movie",
    "The Trial of the Chicago 7",
    2020
  ],
  [
    "tv",
    "Chernobyl",
    2019
  ],
  [
    "movie",
    "The Mauritanian",
    2021
  ],
  [
    "movie",
    "Eye in the Sky",
    2015
  ],
  [
    "tv",
    "Servant of the People",
    2015,
    "Слуга народу"
  ],
  [
    "movie",
    "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",
    1964,
    "Dr. Strangelove"
  ],
  [
    "movie",
    "Fail Safe",
    1964
  ],
  [
    "tv",
    "The Mechanism",
    2018,
    "O Mecanismo"
  ],
  [
    "movie",
    "The War Game",
    1966
  ],
  [
    "movie",
    "The Fog of War",
    2003
  ],
  [
    "tv",
    "The Looming Tower",
    2018
  ],
  [
    "movie",
    "Civil War",
    2024
  ],
  [
    "movie",
    "Conclave",
    2024
  ],
  [
    "tv",
    "The Ipcress File",
    2022
  ]
];
function unwrap(response) {
  var value = response;
  for (var i=0;i<3;i++) {
    if (value && typeof value==="object" && !Array.isArray(value) && value.data!==undefined) value=value.data;
    else break;
  }
  if (typeof value==="string") return JSON.parse(value);
  return value;
}
function norm(value) {
  return String(value||"").toLowerCase().replace(/[\s.\-_:,'’!?"&]/g,"");
}
function pick(data, entry) {
  var names=[norm(entry[1]),norm(entry[3])].filter(Boolean);
  var type=entry[0], year=entry[2];
  var list=(data && Array.isArray(data.results)?data.results:[]).filter(function(x){
    if(!x||!Number.isSafeInteger(Number(x.id))||Number(x.id)<=0)return false;
    var n=type==="movie"?[x.title,x.original_title]:[x.name,x.original_name];
    return n.some(function(v){return names.indexOf(norm(v))>=0;});
  });
  function y(x){return Number(String(type==="movie"?x.release_date:x.first_air_date).slice(0,4));}
  list=list.filter(function(x){return Math.abs(y(x)-year)<=1;});
  list.sort(function(a,b){return Math.abs(y(a)-year)-Math.abs(y(b)-year)||(Number(b.vote_count)||0)-(Number(a.vote_count)||0);});
  return list[0]||null;
}
var MOVIE_GENRES={28:"Action",12:"Adventure",16:"Animation",35:"Comedy",80:"Crime",99:"Documentary",18:"Drama",10751:"Family",14:"Fantasy",36:"History",27:"Horror",10402:"Music",9648:"Mystery",10749:"Romance",878:"Science Fiction",10770:"TV Movie",53:"Thriller",10752:"War",37:"Western"};
var TV_GENRES={10759:"Action & Adventure",16:"Animation",35:"Comedy",80:"Crime",99:"Documentary",18:"Drama",10751:"Family",10762:"Kids",9648:"Mystery",10763:"News",10764:"Reality",10765:"Sci-Fi & Fantasy",10766:"Soap",10767:"Talk",10768:"War & Politics",37:"Western"};
async function lookup(entry) {
  var type=entry[0], queries=[entry[1]];
  if(entry[3])queries.push(entry[3]);
  var match=null;
  for(var i=0;i<queries.length&&!match;i++){
    var data=unwrap(await Widget.tmdb.get("search/"+type,{params:{query:queries[i],language:"en-US",include_adult:false,page:1}}));
    match=pick(data,entry);
  }
  if(!match)throw new Error("No exact title/year match: "+entry[1]);
  var dict=type==="movie"?MOVIE_GENRES:TV_GENRES;
  var genres=(match.genre_ids||[]).filter(function(id){return dict[id];}).map(function(id){return {id:String(id),title:dict[id]};});
  return {
    id:Number(match.id),
    tmdbId:Number(match.id),
    type:"tmdb",
    mediaType:type,
    title:match.title||match.name||entry[1],
    posterPath:match.poster_path||"",
    backdropPath:match.backdrop_path||"",
    releaseDate:(type==="movie"?match.release_date:match.first_air_date)||"",
    description:match.overview||"",
    rating:Number(match.vote_average)||0,
    genreTitle:genres.map(function(g){return g.title;}).join(" · "),
    genreItems:genres
  };
}
// Cache only successful native metadata; failed searches can retry next refresh.
var PLOT_CACHE_TTL = 7 * 86400000;
function plotCacheKey(entry) {return "politics-power-native-v1:"+entry[0]+":"+entry[2]+":"+entry[1];}
function readPlotCache(entry,allowStale) {
  try {
    if(!Widget.storage||typeof Widget.storage.get!=="function")return null;
    var raw=Widget.storage.get(plotCacheKey(entry));
    var data=typeof raw==="string"?JSON.parse(raw):raw;
    var item=data&&data.item, age=data?Date.now()-data.at:Infinity;
    if(!item||item.mediaType!==entry[0]||item.type!=="tmdb"||
      !Number.isSafeInteger(item.id)||item.id<=0||item.id!==item.tmdbId||
      !Number.isFinite(age)||age<0||(!allowStale&&age>=PLOT_CACHE_TTL))return null;
    return item;
  } catch(e){return null;}
}
function savePlotCache(entry,item) {
  try {
    if(Widget.storage&&typeof Widget.storage.set==="function")
      Widget.storage.set(plotCacheKey(entry),JSON.stringify({at:Date.now(),item:item}));
  }catch(e){}
}
async function cachedPlotLookup(entry) {
  var cached=readPlotCache(entry,false);
  if(cached)return cached;
  try {
    var item=await lookup(entry);
    savePlotCache(entry,item);
    return item;
  }catch(e){
    var stale=readPlotCache(entry,true);
    if(stale)return stale;
    throw e;
  }
}
async function loadPoliticsPower(params) {
  var rows=new Array(TITLES.length), next=0, errors=[];
  async function worker(){
    while(next<TITLES.length){
      var i=next++;
      try { rows[i]=await cachedPlotLookup(TITLES[i]); }
      catch(e){
        try {rows[i]=await cachedPlotLookup(TITLES[i]);}
        catch(err){errors.push(TITLES[i][1]+": "+String(err.message||err));}
      }
    }
  }
  await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
  if(errors.length) {
    if(typeof console!=="undefined"&&console.warn)console.warn("Politics & Power: "+errors.join("; "));
  }
  var seen={};
  var result=rows.filter(function(x){if(!x)return false;var key=x.mediaType+":"+x.id;if(seen[key])return false;seen[key]=true;return true;});
  if(!result.length)throw new Error("Unable to load the curated TMDB list.");
  return result;
}
