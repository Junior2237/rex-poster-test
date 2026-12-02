/*
 * Rex standalone curated row — no custom artwork or external credentials.
 * Standard TMDB metadata only; titles are curated, not popularity-ranked.
 */
var WidgetMetadata = {
  id: "junior.mind.bending.plot.twists",
  title: "Mind-Bending & Plot Twists",
  description: "A curated collection of 120 movies and 60 TV shows.",
  author: "Junior",
  version: "1.1.0",
  requiredVersion: "0.0.1",
  modules: [{
    id: "mind-bending-plot-twists",
    title: "Mind-Bending & Plot Twists",
    functionName: "loadPlotTwists",
    cacheDuration: 300,
    params: []
  }]
};
var TITLES = [
  [
    "movie",
    "The Prestige",
    2006
  ],
  [
    "movie",
    "Incendies",
    2010
  ],
  [
    "tv",
    "Dark",
    2017
  ],
  [
    "movie",
    "Predestination",
    2014
  ],
  [
    "movie",
    "Shutter Island",
    2010
  ],
  [
    "tv",
    "Mr. Robot",
    2015
  ],
  [
    "movie",
    "Oldboy",
    2003
  ],
  [
    "movie",
    "The Usual Suspects",
    1995
  ],
  [
    "tv",
    "Severance",
    2022
  ],
  [
    "movie",
    "Fight Club",
    1999
  ],
  [
    "movie",
    "The Sixth Sense",
    1999
  ],
  [
    "tv",
    "Behind Her Eyes",
    2021
  ],
  [
    "movie",
    "Memento",
    2000
  ],
  [
    "movie",
    "The Invisible Guest",
    2016,
    "Contratiempo"
  ],
  [
    "tv",
    "Westworld",
    2016
  ],
  [
    "movie",
    "Coherence",
    2013
  ],
  [
    "movie",
    "The Game",
    1997
  ],
  [
    "tv",
    "The OA",
    2016
  ],
  [
    "movie",
    "Arrival",
    2016
  ],
  [
    "movie",
    "Primal Fear",
    1996
  ],
  [
    "tv",
    "Lost",
    2004
  ],
  [
    "movie",
    "Se7en",
    1995,
    "Seven"
  ],
  [
    "movie",
    "The Others",
    2001
  ],
  [
    "tv",
    "Black Mirror",
    2011
  ],
  [
    "movie",
    "Identity",
    2003
  ],
  [
    "movie",
    "The Machinist",
    2004
  ],
  [
    "tv",
    "12 Monkeys",
    2015
  ],
  [
    "movie",
    "Forgotten",
    2017,
    "기억의 밤"
  ],
  [
    "movie",
    "Triangle",
    2009
  ],
  [
    "tv",
    "Devs",
    2020
  ],
  [
    "movie",
    "The Butterfly Effect",
    2004
  ],
  [
    "movie",
    "Gone Girl",
    2014
  ],
  [
    "tv",
    "Dark Matter",
    2024
  ],
  [
    "movie",
    "Mulholland Drive",
    2001,
    "Mulholland Dr."
  ],
  [
    "movie",
    "Enemy",
    2013
  ],
  [
    "tv",
    "1899",
    2022
  ],
  [
    "movie",
    "The Handmaiden",
    2016,
    "아가씨"
  ],
  [
    "movie",
    "The Secret in Their Eyes",
    2009,
    "El secreto de sus ojos"
  ],
  [
    "tv",
    "Attack on Titan",
    2013,
    "進撃の巨人"
  ],
  [
    "movie",
    "Parasite",
    2019,
    "기생충"
  ],
  [
    "movie",
    "A Tale of Two Sisters",
    2003,
    "장화, 홍련"
  ],
  [
    "tv",
    "Sharp Objects",
    2018
  ],
  [
    "movie",
    "The Body",
    2012,
    "El cuerpo"
  ],
  [
    "movie",
    "Source Code",
    2011
  ],
  [
    "tv",
    "The Good Place",
    2016
  ],
  [
    "movie",
    "The Truman Show",
    1998
  ],
  [
    "movie",
    "The Matrix",
    1999
  ],
  [
    "tv",
    "Orphan Black",
    2013
  ],
  [
    "movie",
    "Inception",
    2010
  ],
  [
    "movie",
    "Interstellar",
    2014
  ],
  [
    "tv",
    "Fringe",
    2008
  ],
  [
    "movie",
    "Tenet",
    2020
  ],
  [
    "movie",
    "Donnie Darko",
    2001
  ],
  [
    "tv",
    "The Leftovers",
    2014
  ],
  [
    "movie",
    "Primer",
    2004
  ],
  [
    "movie",
    "Timecrimes",
    2007,
    "Los cronocrímenes"
  ],
  [
    "tv",
    "Legion",
    2017
  ],
  [
    "movie",
    "12 Monkeys",
    1995,
    "Twelve Monkeys"
  ],
  [
    "movie",
    "The Illusionist",
    2006
  ],
  [
    "tv",
    "From",
    2022
  ],
  [
    "movie",
    "Saw",
    2004
  ],
  [
    "movie",
    "Psycho",
    1960
  ],
  [
    "tv",
    "Silo",
    2023
  ],
  [
    "movie",
    "Vertigo",
    1958
  ],
  [
    "movie",
    "Witness for the Prosecution",
    1957
  ],
  [
    "tv",
    "The Twilight Zone",
    1959
  ],
  [
    "movie",
    "Diabolique",
    1955,
    "Les Diaboliques"
  ],
  [
    "movie",
    "Planet of the Apes",
    1968
  ],
  [
    "tv",
    "Twin Peaks",
    1990
  ],
  [
    "movie",
    "The Wicker Man",
    1973
  ],
  [
    "movie",
    "Angel Heart",
    1987
  ],
  [
    "tv",
    "The Prisoner",
    1967
  ],
  [
    "movie",
    "Jacob's Ladder",
    1990
  ],
  [
    "movie",
    "Total Recall",
    1990
  ],
  [
    "tv",
    "Utopia",
    2013
  ],
  [
    "movie",
    "Dark City",
    1998
  ],
  [
    "movie",
    "The Thirteenth Floor",
    1999
  ],
  [
    "tv",
    "Homecoming",
    2018
  ],
  [
    "movie",
    "eXistenZ",
    1999
  ],
  [
    "movie",
    "Vanilla Sky",
    2001
  ],
  [
    "tv",
    "Tabula Rasa",
    2017
  ],
  [
    "movie",
    "Open Your Eyes",
    1997,
    "Abre los ojos"
  ],
  [
    "movie",
    "Unbreakable",
    2000
  ],
  [
    "tv",
    "Constellation",
    2024
  ],
  [
    "movie",
    "Split",
    2016
  ],
  [
    "movie",
    "The Village",
    2004
  ],
  [
    "tv",
    "Shining Girls",
    2022
  ],
  [
    "movie",
    "Signs",
    2002
  ],
  [
    "movie",
    "The Visit",
    2015
  ],
  [
    "tv",
    "The Devil's Hour",
    2022
  ],
  [
    "movie",
    "The Mist",
    2007
  ],
  [
    "movie",
    "Moon",
    2009
  ],
  [
    "tv",
    "Bodies",
    2023
  ],
  [
    "movie",
    "The Man from Earth",
    2007
  ],
  [
    "movie",
    "Mr. Nobody",
    2009
  ],
  [
    "tv",
    "3 Body Problem",
    2024
  ],
  [
    "movie",
    "Eternal Sunshine of the Spotless Mind",
    2004
  ],
  [
    "movie",
    "The Fountain",
    2006
  ],
  [
    "tv",
    "Counterpart",
    2017
  ],
  [
    "movie",
    "The Double",
    2013
  ],
  [
    "movie",
    "Black Swan",
    2010
  ],
  [
    "tv",
    "Maniac",
    2018
  ],
  [
    "movie",
    "Perfect Blue",
    1997,
    "パーフェクトブルー"
  ],
  [
    "movie",
    "Paprika",
    2006,
    "パプリカ"
  ],
  [
    "tv",
    "Russian Doll",
    2019
  ],
  [
    "movie",
    "The Skin I Live In",
    2011,
    "La piel que habito"
  ],
  [
    "movie",
    "Secret Window",
    2004
  ],
  [
    "tv",
    "Undone",
    2019
  ],
  [
    "movie",
    "Side Effects",
    2013
  ],
  [
    "movie",
    "Fracture",
    2007
  ],
  [
    "tv",
    "Sense8",
    2015
  ],
  [
    "movie",
    "Lucky Number Slevin",
    2006
  ],
  [
    "movie",
    "The Departed",
    2006
  ],
  [
    "tv",
    "Awake",
    2012
  ],
  [
    "movie",
    "The Shawshank Redemption",
    1994
  ],
  [
    "movie",
    "The Life of David Gale",
    2003
  ],
  [
    "tv",
    "Life on Mars",
    2006
  ],
  [
    "movie",
    "Arlington Road",
    1999
  ],
  [
    "movie",
    "The Crying Game",
    1992
  ],
  [
    "tv",
    "Dirk Gently's Holistic Detective Agency",
    2016
  ],
  [
    "movie",
    "The Skeleton Key",
    2005
  ],
  [
    "movie",
    "The Orphanage",
    2007,
    "El orfanato"
  ],
  [
    "tv",
    "Inside No. 9",
    2014
  ],
  [
    "movie",
    "Orphan",
    2009
  ],
  [
    "movie",
    "Get Out",
    2017
  ],
  [
    "tv",
    "Room 104",
    2017
  ],
  [
    "movie",
    "Us",
    2019
  ],
  [
    "movie",
    "Malignant",
    2021
  ],
  [
    "tv",
    "The Haunting of Hill House",
    2018
  ],
  [
    "movie",
    "The Cabin in the Woods",
    2012
  ],
  [
    "movie",
    "The Invitation",
    2015
  ],
  [
    "tv",
    "The Haunting of Bly Manor",
    2020
  ],
  [
    "movie",
    "The Gift",
    2015
  ],
  [
    "movie",
    "The Uninvited",
    2009
  ],
  [
    "tv",
    "Midnight Mass",
    2021
  ],
  [
    "movie",
    "The Night House",
    2020
  ],
  [
    "movie",
    "The Empty Man",
    2020
  ],
  [
    "tv",
    "The Fall of the House of Usher",
    2023
  ],
  [
    "movie",
    "Oculus",
    2013
  ],
  [
    "movie",
    "The Autopsy of Jane Doe",
    2016
  ],
  [
    "tv",
    "Archive 81",
    2022
  ],
  [
    "movie",
    "10 Cloverfield Lane",
    2016
  ],
  [
    "movie",
    "Barbarian",
    2022
  ],
  [
    "tv",
    "The Sinner",
    2017
  ],
  [
    "movie",
    "The Menu",
    2022
  ],
  [
    "movie",
    "Searching",
    2018
  ],
  [
    "tv",
    "The Night Of",
    2016
  ],
  [
    "movie",
    "Missing",
    2023
  ],
  [
    "movie",
    "Prisoners",
    2013
  ],
  [
    "tv",
    "Mare of Easttown",
    2021
  ],
  [
    "movie",
    "Wind River",
    2017
  ],
  [
    "movie",
    "A Simple Favor",
    2018
  ],
  [
    "tv",
    "Broadchurch",
    2013
  ],
  [
    "movie",
    "Knives Out",
    2019
  ],
  [
    "movie",
    "Glass Onion: A Knives Out Mystery",
    2022,
    "Glass Onion"
  ],
  [
    "tv",
    "The Undoing",
    2020
  ],
  [
    "movie",
    "The Outfit",
    2022
  ],
  [
    "movie",
    "The Guilty",
    2018,
    "Den skyldige"
  ],
  [
    "tv",
    "The Afterparty",
    2022
  ],
  [
    "movie",
    "The Call",
    2020,
    "콜"
  ],
  [
    "movie",
    "The Chaser",
    2008,
    "추격자"
  ],
  [
    "tv",
    "The Resort",
    2022
  ],
  [
    "movie",
    "Mother",
    2009,
    "마더"
  ],
  [
    "movie",
    "Burning",
    2018,
    "버닝"
  ],
  [
    "tv",
    "The Tourist",
    2022
  ],
  [
    "movie",
    "Memoir of a Murderer",
    2017,
    "살인자의 기억법"
  ],
  [
    "movie",
    "The Wailing",
    2016,
    "곡성"
  ],
  [
    "tv",
    "The Innocent",
    2021,
    "El inocente"
  ],
  [
    "movie",
    "Decision to Leave",
    2022,
    "헤어질 결심"
  ],
  [
    "movie",
    "Mirage",
    2018,
    "Durante la tormenta"
  ],
  [
    "tv",
    "The Chestnut Man",
    2021,
    "Kastanjemanden"
  ],
  [
    "movie",
    "Sleep Tight",
    2011,
    "Mientras duermes"
  ],
  [
    "movie",
    "The Hidden Face",
    2011,
    "La cara oculta"
  ],
  [
    "tv",
    "Mouse",
    2021,
    "마우스"
  ],
  [
    "movie",
    "The Best Offer",
    2013,
    "La migliore offerta"
  ],
  [
    "movie",
    "The Pale Blue Eye",
    2022
  ],
  [
    "tv",
    "Beyond Evil",
    2021,
    "괴물"
  ],
  [
    "movie",
    "The Kid Detective",
    2020
  ],
  [
    "movie",
    "The One I Love",
    2014
  ],
  [
    "tv",
    "Signal",
    2016,
    "시그널"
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
function plotCacheKey(entry) {return "plot-twist-native-v1:"+entry[0]+":"+entry[2]+":"+entry[1];}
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
async function loadPlotTwists(params) {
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
    if(typeof console!=="undefined"&&console.warn)console.warn("Plot twists: "+errors.join("; "));
  }
  var seen={};
  var result=rows.filter(function(x){if(!x)return false;var key=x.mediaType+":"+x.id;if(seen[key])return false;seen[key]=true;return true;});
  if(!result.length)throw new Error("Unable to load the curated TMDB list.");
  return result;
}
