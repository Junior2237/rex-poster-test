/* Rex standalone list. Standard TMDB metadata via Rex; no custom artwork. */
var WidgetMetadata = {
  id: "junior.nature.documentaries",
  title: "Nature Documentaries",
  description: "25 curated wildlife, natural history and extreme-weather series, starting with Our Planet.",
  author: "Junior",
  version: "1.1.2",
  requiredVersion: "0.0.1",
  modules: [{
    id: "nature-documentaries",
    title: "Nature Documentaries",
    functionName: "loadNatureDocumentaries",
    cacheDuration: 300,
    params: []
  }]
};
var NATURE_TITLES = [
  ["Our Planet",2019],
  ["Earthstorm",2022],
  ["In the Eye of the Storm",2024],
  ["Storm Chasers",2007],
  ["Megastorm",2026],
  ["Planet Earth",2006],
  ["Planet Earth II",2016],
  ["Planet Earth III",2023],
  ["Blue Planet II",2017],
  ["Seven Worlds, One Planet",2019],
  ["Frozen Planet II",2022],
  ["The Green Planet",2022],
  ["A Perfect Planet",2021],
  ["Our Living World",2024],
  ["Life on Our Planet",2023],
  ["Prehistoric Planet",2022],
  ["The Secret Lives of Animals",2024],
  ["Tiny World",2020],
  ["Earth at Night in Color",2020,"Earth at Night in Colour"],
  ["Secrets of the Whales",2021],
  ["A Real Bug's Life",2024],
  ["Dynasties",2018],
  ["Wild Isles",2023],
  ["Chimp Empire",2023],
  ["Penguin Town",2021]
];
var NATURE_TTL = 7 * 86400000;
function natureUnwrap(value) {
  for (var i=0;i<3 && value && typeof value==="object" && value.data!==undefined;i++) value=value.data;
  return typeof value==="string"?JSON.parse(value):value;
}
function natureNormalize(s) {
  return String(s||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g,"");
}
function natureMatch(data, entry) {
  var names=[natureNormalize(entry[0]),natureNormalize(entry[2])].filter(Boolean);
  return (data && Array.isArray(data.results)?data.results:[]).filter(function(row){
    return row && Number.isSafeInteger(Number(row.id)) && Number(row.id)>0 &&
      Number(String(row.first_air_date||"").slice(0,4))===entry[1] &&
      [row.name,row.original_name].some(function(n){return names.indexOf(natureNormalize(n))>=0;}) &&
      (!Array.isArray(row.genre_ids)||!row.genre_ids.length||row.genre_ids.indexOf(99)>=0||
        (entry[0]==="Storm Chasers"&&entry[1]===2007&&row.genre_ids.indexOf(10764)>=0));
  }).sort(function(a,b){return (Number(b.vote_count)||0)-(Number(a.vote_count)||0);})[0];
}
function natureGet(key,stale) {
  try {
    if(!Widget.storage||typeof Widget.storage.get!=="function")return null;
    var raw=Widget.storage.get(key), value=typeof raw==="string"?JSON.parse(raw):raw;
    var item=value&&value.item, age=value?Date.now()-value.at:Infinity;
    return item && item.type==="tmdb" && item.mediaType==="tv" && Number.isSafeInteger(item.id) &&
      item.id>0 && item.id===item.tmdbId && Number.isFinite(age) && age>=0 && (stale||age<NATURE_TTL)?item:null;
  } catch(e){return null;}
}
async function natureLookup(entry) {
  // Pin the original BBC series; never depend on a title-search result for it.
  if(entry[0]==="Planet Earth"&&entry[1]===2006)return {
    id:1044,tmdbId:1044,type:"tmdb",mediaType:"tv",title:"Planet Earth",
    posterPath:"/bNcNxUtZ520d5de5s78onoiSiwQ.jpg",backdropPath:"/rsQDFOcMvmX93MNot0bwLaRi9hK.jpg",
    releaseDate:"2006-03-05",description:"David Attenborough narrates this BBC series exploring Earth’s habitats and wildlife.",
    rating:8.6,genreTitle:"Documentary",genreItems:[{id:"99",title:"Documentary"}]
  };
  var key="nature-documentaries-v1:"+entry[1]+":"+entry[0];
  var saved=natureGet(key,false);
  if(saved)return saved;
  var names=[entry[0],entry[2]].filter(Boolean), row=null;
  for(var attempt=0;attempt<2&&!row;attempt++){
    for(var i=0;i<names.length&&!row;i++){
      try {
        row=natureMatch(natureUnwrap(await Widget.tmdb.get("search/tv",{
          params:{query:names[i],language:"en-US",include_adult:false,page:1}
        })),entry);
      } catch(e){}
    }
  }
  if(!row)return natureGet(key,true);
  var id=Number(row.id);
  var genre=row.genre_ids&&row.genre_ids.indexOf(99)<0&&row.genre_ids.indexOf(10764)>=0?{id:"10764",title:"Reality"}:{id:"99",title:"Documentary"};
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
async function loadNatureDocumentaries(params) {
  var rows=new Array(NATURE_TITLES.length),next=0;
  async function worker(){
    while(next<NATURE_TITLES.length){
      var i=next++;
      rows[i]=await natureLookup(NATURE_TITLES[i]);
    }
  }
  await Promise.all([worker(),worker(),worker(),worker()]);
  var seen=new Set();
  var result=rows.filter(function(row){if(!row||seen.has(row.id))return false;seen.add(row.id);return true;});
  if(!result.length)throw new Error("Unable to load Nature Documentaries from TMDB.");
  return result;
}
