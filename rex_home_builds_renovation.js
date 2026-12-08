/* Curated television series for Rex. Each row pins the intended TMDB TV listing. */
var WidgetMetadata = {
  "id": "junior.home.builds.renovation",
  "title": "Home Builds & Renovation",
  "description": "Magnolia Network favorites, famous renovations, and landmark home builds.",
  "author": "Junior",
  "version": "1.1.0",
  "requiredVersion": "0.0.1",
  "modules": [
    {
      "id": "home-builds-renovation",
      "title": "Home Builds & Renovation",
      "functionName": "loadHomeBuildsRenovation",
      "cacheDuration": 300,
      "params": []
    }
  ]
};
var SERIES = [
  [60911,"Fixer Upper","2013","Chip and Joanna Gaines transform homes around Waco, Texas."],
  [69898,"Maine Cabin Masters","2017-01-09","Chase Morrill and his crew restore old camps and cabins across Maine."],
  [114661,"Fixer Upper: Welcome Home","2021-01-29","Chip and Joanna Gaines return to renovate homes for clients around Waco."],
  [116899,"Restoration Road with Clint Harp","2021-01-03","Carpenter Clint Harp follows work to save historic buildings and give them new uses."],
  [89371,"Restoring Galveston","2019-04-06","Ashley and Michael Cordray restore historic houses in Galveston, Texas."],
  [225438,"Fixer Upper: The Lakehouse","2024-06-02","Chip and Joanna update a midcentury lake house while uncovering its original design."],
  [307966,"Fixer Upper: Colorado Mountain House","2025-12-09","The Gaineses renovate a 1960s mountain property for their family in Colorado."],
  [225358,"Fixer Upper: The Hotel","2023-11-08","Chip and Joanna turn a historic downtown Waco property into a hotel."],
  [210662,"Fixer Upper: The Castle","2022-10-14","Chip and Joanna take on the restoration of Waco’s historic Cottonland Castle."],
  [66766,"Barnwood Builders","2013","Craftspeople dismantle and rebuild historic timber structures."],
  [197178,"The Established Home","2021-12-31","Designer Jean Stoffer and her family rework older homes in and around Grand Rapids."],
  [102534,"Bargain Mansions","2016-06-15","Tamara Day revives aging houses in the Kansas City area."],
  [273187,"Maine Cabin Masters: Building Italy","2024-06-17","The Morrill family takes on a renovation across the Atlantic."],
  [2394,"This Old House","1979","Tradespeople explain the work behind real home renovations."],
  [1831,"Grand Designs","1999","Kevin McCloud follows ambitious self-builds from plans to move-in."],
  [12261,"Holmes on Homes","2003","Mike Holmes investigates and repairs botched renovations."],
  [71359,"Home Town","2016","Ben and Erin Napier update older houses in Laurel, Mississippi."],
  [35058,"Property Brothers","2011","Drew and Jonathan Scott help buyers find and remodel homes."],
  [33927,"Love It or List It","2008","Homeowners choose between their renovated home and a new property."]
];
var SERIES_TTL = 7 * 86400000;
function unwrapSeries(value) {
  for (var n=0;n<3 && value && typeof value==="object" && value.data!==undefined;n++) value=value.data;
  return typeof value==="string"?JSON.parse(value):value;
}
function readSeries(key,id,allowStale) {
  try {
    if(!Widget.storage||typeof Widget.storage.get!=="function") return null;
    var raw=Widget.storage.get(key), record=typeof raw==="string"?JSON.parse(raw):raw;
    var item=record&&record.item, age=record?Date.now()-record.at:Infinity;
    return item&&item.id===id&&item.tmdbId===id&&item.type==="tmdb"&&item.mediaType==="tv"&&age>=0&&Number.isFinite(age)&&(allowStale||age<SERIES_TTL)?item:null;
  } catch(e){return null;}
}
async function lookupSeries(row) {
  var id=row[0], key=WidgetMetadata.id+":1:"+id, saved=readSeries(key,id,false);
  if(saved) return saved;
  var details=null;
  try {
    var value=unwrapSeries(await Widget.tmdb.get("tv/"+id,{params:{language:"en-US"}}));
    if(value&&Number(value.id)===id) details=value;
  } catch(e){}
  if(!details){
    var stale=readSeries(key,id,true);
    if(stale) return stale;
  }
  var d=details||{}, genres=(Array.isArray(d.genres)?d.genres:[]).filter(function(g){
    return g&&g.id&&g.name;
  }).map(function(g){return {id:String(g.id),title:g.name};});
  var item={id:id,tmdbId:id,type:"tmdb",mediaType:"tv",title:row[1],
    posterPath:d.poster_path||"",backdropPath:d.backdrop_path||"",
    releaseDate:d.first_air_date||row[2],description:d.overview||row[3],
    rating:Number(d.vote_average)||0,genreTitle:genres.length?genres[0].title:"",genreItems:genres};
  if(details){
    try {if(Widget.storage&&typeof Widget.storage.set==="function") Widget.storage.set(key,JSON.stringify({at:Date.now(),item:item}));} catch(e){}
  }
  return item;
}
async function loadHomeBuildsRenovation(params) {
  var rows=new Array(SERIES.length), next=0;
  async function work(){
    while(next<SERIES.length){ var i=next++; rows[i]=await lookupSeries(SERIES[i]); }
  }
  await Promise.all([work(),work(),work(),work()]);
  return rows;
}
