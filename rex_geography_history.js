/* Standalone Rex list: traditional geography and history documentary series. */
var WidgetMetadata = {
  id: "junior.geography.history",
  title: "Geography & History",
  description: "23 documentaries about landscapes, trade routes, archaeology, and civilizations.",
  author: "Junior",
  version: "1.2.0",
  requiredVersion: "0.0.1",
  modules: [{id:"geography-history", title:"Geography & History", functionName:"loadGeographyHistory", cacheDuration:300, params:[]}]
};
var GEO_TITLES = [
  [
    "How Earth Made Us",
    2010,
    "How the Earth Changed History"
  ],
  [
    "Rise of the Continents",
    2013
  ],
  [
    "Lost Cities of the Bible",
    2022
  ],
  [
    "Bible's Buried Secrets",
    2011
  ],
  [
    "Finding Jesus: Faith, Fact, Forgery",
    2015
  ],
  [
    "The Story of the Jews",
    2013
  ],
  [
    "Expedition Unknown",
    2015
  ],
  [
    "Unearthed",
    2016
  ],
  [
    "Mysteries of the Abandoned",
    2017
  ],
  [
    "Expedition Files",
    2024
  ],
  [
    "What on Earth?",
    2015
  ],
  [
    "How the Earth Works",
    2013
  ],
  [
    "Drain the Oceans",
    2018
  ],
  [
    "The Civil War",
    1990
  ],
  [
    "The Vietnam War",
    2017
  ],
  [
    "The Story of China",
    2016,
    "The Story of China with Michael Wood"
  ],
  [
    "First Civilizations",
    2018
  ],
  [
    "Lost Cities with Albert Lin",
    2019
  ],
  [
    "Europe from Above",
    2019
  ],
  [
    "Earth from Space",
    2019,
    "Life from Above"
  ],
  [
    "Lost Treasures of Egypt",
    2019
  ],
  [
    "Civilisations",
    2018,
    "Civilizations"
  ],
  [
    "Earth",
    2023
  ]
];
var GEO_FIXED = {
  "How Earth Made Us:2010": {
    "id": 64574,
    "date": "2010-01-19",
    "description": "Iain Stewart explores how water, wind, and geology helped shape civilizations."
  },
  "Rise of the Continents:2013": {
    "id": 60578,
    "date": "2013-06-09",
    "description": "Iain Stewart traces how the continents formed and how geology shaped their landscapes."
  },
  "Europe from Above:2019": {
    "id": 95755,
    "date": "2019-11-10",
    "description": "An aerial look at European landscapes, cities, and the ways people have shaped them."
  },
  "Lost Treasures of Egypt:2019": {
    "id": 87994,
    "date": "2019-03-05",
    "description": "Archaeologists excavate and investigate sites from ancient Egypt."
  },
  "Civilisations:2018": {
    "id": 78012,
    "date": "2018-03-01",
    "description": "A global history of art and visual culture, from early societies to the modern world."
  },
  "Earth:2023": {
    "id": 230803,
    "date": "2023-07-17",
    "description": "Chris Packham explores turning points in Earth’s geological and biological history."
  },
  "The Story of China:2016": {
    "id": 73004,
    "date": "2016-01-21",
    "description": "Michael Wood follows the landscapes, trade routes, and communities that shaped Chinese history."
  },
  "First Civilizations:2018": {
    "id": 78919,
    "date": "2018-04-24",
    "description": "An archaeological look at how cities, trade, religion, and conflict shaped early societies."
  },
  "Lost Cities with Albert Lin:2019": {
    "id": 95739,
    "date": "2019-10-20",
    "description": "Albert Lin uses modern mapping tools to investigate the remains of ancient places."
  },
  "Earth from Space:2019": {
    "id": 88307,
    "date": "2019-04-17",
    "description": "Satellite views show patterns in landscapes and how human activity changes them."
  },
  "Expedition Unknown:2015": {
    "id": 61833,
    "date": "2015-01-08",
    "description": "Josh Gates travels the world investigating lost cities, archaeological finds, and historical mysteries."
  },
  "Unearthed:2016": {
    "id": 71845,
    "date": "2016-07-05",
    "description": "Archaeology and digital reconstructions reveal how ancient monuments were built."
  },
  "Mysteries of the Abandoned:2017": {
    "id": 71356,
    "date": "2017-04-20",
    "description": "The history of abandoned settlements, infrastructure, and engineering projects."
  },
  "Expedition Files:2024": {
    "id": 275106,
    "date": "2024-10-30",
    "description": "Josh Gates revisits historical mysteries and the evidence behind them."
  },
  "What on Earth?:2015": {
    "id": 70189,
    "date": "2015-02-10",
    "description": "Satellite images reveal unusual landscapes, structures, and traces of the past."
  },
  "How the Earth Works:2013": {
    "id": 66148,
    "date": "2013-10-09",
    "description": "Field investigations explain geological forces that shape landscapes."
  },
  "Drain the Oceans:2018": {
    "id": 37158,
    "date": "2018-05-28",
    "description": "Seafloor mapping and digital models uncover shipwrecks and submerged sites."
  },
  "The Civil War:1990": {
    "id": 9693,
    "date": "1990-09-23",
    "description": "Ken Burns chronicles the American Civil War through archival materials and personal accounts."
  },
  "The Vietnam War:2017": {
    "id": 46434,
    "date": "2017-09-17",
    "description": "Ken Burns and Lynn Novick trace the war through interviews, archival footage, and perspectives from multiple sides."
  },
  "Lost Cities of the Bible:2022": {
    "id": 213517,
    "date": "2022-04-17",
    "description": "Archaeologists investigate ancient Mesopotamia, including Nineveh and Babylon, and explore links to biblical accounts."
  },
  "Bible's Buried Secrets:2011": {
    "id": 31765,
    "date": "2011-03-15",
    "description": "Biblical scholar Francesca Stavrakopoulou visits excavation sites and examines debated interpretations of the Hebrew Bible."
  },
  "Finding Jesus: Faith, Fact, Forgery:2015": {
    "id": 62752,
    "date": "2015-03-01",
    "description": "Experts assess the origins and authenticity of artifacts and texts associated with Jesus and early Christianity, alongside dramatized scenes."
  },
  "The Story of the Jews:2013": {
    "id": 63267,
    "date": "2013-09-01",
    "description": "Simon Schama traces Jewish history from antiquity onward, including the Hebrew Bible and the Dead Sea Scrolls."
  }
};
var GEO_TTL = 7 * 86400000;
function geoUnwrap(value) {
  for (var i=0;i<3 && value && typeof value==="object" && value.data!==undefined;i++) value=value.data;
  return typeof value==="string"?JSON.parse(value):value;
}
function geoNormalize(s) {
  return String(s||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g,"");
}
function geoMatch(data, entry) {
  var names=[geoNormalize(entry[0]),geoNormalize(entry[2])].filter(Boolean);
  return (data && Array.isArray(data.results)?data.results:[]).filter(function(row){
    return row && Number.isSafeInteger(Number(row.id)) && Number(row.id)>0 &&
      Number(String(row.first_air_date||"").slice(0,4))===entry[1] &&
      [row.name,row.original_name].some(function(n){return names.indexOf(geoNormalize(n))>=0;}) &&
      (!Array.isArray(row.genre_ids)||!row.genre_ids.length||row.genre_ids.indexOf(99)>=0);
  }).sort(function(a,b){return (Number(b.vote_count)||0)-(Number(a.vote_count)||0);})[0];
}
function geoGet(key,stale) {
  try {
    if(!Widget.storage||typeof Widget.storage.get!=="function")return null;
    var raw=Widget.storage.get(key), value=typeof raw==="string"?JSON.parse(raw):raw;
    var item=value&&value.item, age=value?Date.now()-value.at:Infinity;
    return item && item.type==="tmdb" && item.mediaType==="tv" && Number.isSafeInteger(item.id) &&
      item.id>0 && item.id===item.tmdbId && Number.isFinite(age) && age>=0 && (stale||age<GEO_TTL)?item:null;
  } catch(e){return null;}
}
async function geoLookup(entry) {
  var key="geography-history-v1:"+entry[1]+":"+entry[0];
  var saved=geoGet(key,false);
  if(saved)return saved;
  var fixed=GEO_FIXED[entry[0]+":"+entry[1]];
  if(fixed){
    var details=null;
    try {
      var candidate=geoUnwrap(await Widget.tmdb.get("tv/"+fixed.id,{params:{language:"en-US"}}));
      if(candidate&&Number(candidate.id)===fixed.id)details=candidate;
    } catch(e){}
    if(!details){var stale=geoGet(key,true);if(stale&&stale.id===fixed.id)return stale;}
    var d=details||{};
    var pinned={id:fixed.id,tmdbId:fixed.id,type:"tmdb",mediaType:"tv",title:entry[0],
      posterPath:d.poster_path||fixed.poster||"",backdropPath:d.backdrop_path||fixed.backdrop||"",
      releaseDate:fixed.date,description:d.overview||fixed.description,rating:Number(d.vote_average)||0,
      genreTitle:"Documentary",genreItems:[{id:"99",title:"Documentary"}]};
    if(details){
      try {if(Widget.storage&&typeof Widget.storage.set==="function")Widget.storage.set(key,JSON.stringify({at:Date.now(),item:pinned}));}catch(e){}
    }
    return pinned;
  }
  var names=[entry[0],entry[2]].filter(Boolean), row=null;
  for(var attempt=0;attempt<2&&!row;attempt++){
    for(var i=0;i<names.length&&!row;i++){
      try {
        row=geoMatch(geoUnwrap(await Widget.tmdb.get("search/tv",{
          params:{query:names[i],language:"en-US",include_adult:false,page:1}
        })),entry);
      } catch(e){}
    }
  }
  if(!row)return geoGet(key,true);
  var id=Number(row.id);
  var genre={id:"99",title:"Documentary"};
  var item={id:id,tmdbId:id,type:"tmdb",mediaType:"tv",title:entry[0],
    posterPath:row.poster_path||"",backdropPath:row.backdrop_path||"",releaseDate:row.first_air_date,
    description:row.overview||"",rating:Number(row.vote_average)||0,
    genreTitle:genre.title,genreItems:[genre]};
  try {
    if(Widget.storage&&typeof Widget.storage.set==="function")
      Widget.storage.set(key,JSON.stringify({at:Date.now(),item:item}));
  } catch(e){}
  return item;
}
async function loadGeographyHistory(params) {
  var rows=new Array(GEO_TITLES.length),next=0;
  async function worker(){
    while(next<GEO_TITLES.length){
      var i=next++;
      rows[i]=await geoLookup(GEO_TITLES[i]);
    }
  }
  await Promise.all([worker(),worker(),worker(),worker()]);
  var seen=new Set();
  var result=rows.filter(function(row){if(!row||seen.has(row.id))return false;seen.add(row.id);return true;});
  if(!result.length)throw new Error("Unable to load Geography & History from TMDB.");
  return result;
}
