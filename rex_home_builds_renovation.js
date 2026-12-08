/* Curated television series for Rex. Each row pins the intended TMDB TV listing. */
var WidgetMetadata = {
  "id": "junior.home.builds.renovation",
  "title": "Home Builds & Renovation",
  "description": "New builds, home restoration, renovation, and residential design.",
  "author": "Junior",
  "version": "1.0.0",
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
  [2394,"This Old House","1979","Tradespeople explain the work behind real home renovations."],
  [1831,"Grand Designs","1999","Kevin McCloud follows ambitious self-builds from plans to move-in."],
  [12261,"Holmes on Homes","2003","Mike Holmes investigates and repairs botched renovations."],
  [82204,"Building Off the Grid","2014","Builders tackle remote homes without conventional utilities."],
  [60911,"Fixer Upper","2013","Chip and Joanna Gaines transform homes around Waco, Texas."],
  [71359,"Home Town","2016","Ben and Erin Napier update older houses in Laurel, Mississippi."],
  [23545,"Ask This Old House","2002","Experts walk homeowners through repairs and practical upgrades."],
  [74908,"Building Alaska","2012","Remote crews build homes through Alaska’s demanding conditions."],
  [66766,"Barnwood Builders","2013","Craftspeople dismantle and rebuild historic timber structures."],
  [38245,"Grand Designs Australia","2010","Australian owner-builders take on unusual residential projects."],
  [55549,"George Clarke's Amazing Spaces","2012","Small spaces become inventive places to live, work, or escape."],
  [62415,"Tiny House Nation","2014","Tiny-home builds put space-saving design to the test."],
  [38877,"Restoration Home","2011","Owners bring historic British buildings back into use."],
  [64680,"The Restoration Man","2010","George Clarke follows conversions of neglected historic buildings."],
  [76837,"Escape to the Chateau","2016","A couple renovates and adapts a French château."],
  [88696,"Island of Bryan","2019","Bryan and Sarah Baeumler renovate a run-down Bahamas resort, also known as Renovation Island."],
  [109611,"Help! I Wrecked My House","2020","Jasmine Roth rescues homes from stalled DIY renovations."],
  [119332,"Farmhouse Fixer","2021","Jonathan Knight restores older New England farmhouses."],
  [35058,"Property Brothers","2011","Drew and Jonathan Scott help buyers find and remodel homes."],
  [33927,"Love It or List It","2008","Homeowners choose between their renovated home and a new property."],
  [71796,"The World's Most Extraordinary Homes","2017","An architecture-led tour of distinctive homes around the world."],
  [29173,"House Hunters International","2006","House hunters weigh tradeoffs in housing markets abroad."]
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
