/*
 * Rex standalone curated row — no custom artwork or external credentials.
 * Standard TMDB metadata only; titles are curated, not popularity-ranked.
 */
var WidgetMetadata = {
  id: "junior.mind.bending.plot.twists",
  title: "Mind-Bending & Plot Twists",
  description: "A curated collection of 32 movies and 16 TV shows.",
  author: "Junior",
  version: "1.0.1",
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
async function loadPlotTwists(params) {
  var rows=new Array(TITLES.length), next=0, errors=[];
  async function worker(){
    while(next<TITLES.length){
      var i=next++;
      try { rows[i]=await lookup(TITLES[i]); }
      catch(e){
        try {rows[i]=await lookup(TITLES[i]);}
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
