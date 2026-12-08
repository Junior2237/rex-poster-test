/* Curated television series for Rex. Each row pins the intended TMDB TV listing. */
var WidgetMetadata = {
  "id": "junior.cooking.baking",
  "title": "Cooking & Baking",
  "description": "Chef's Table, globally recognized cooking shows, and favorite baking competitions.",
  "author": "Junior",
  "version": "1.1.0",
  "requiredVersion": "0.0.1",
  "modules": [
    {
      "id": "cooking-baking",
      "title": "Cooking & Baking",
      "functionName": "loadCookingBaking",
      "cacheDuration": 300,
      "params": []
    }
  ]
};
var SERIES = [
  [62391,"Chef's Table","2015","Netflix profiles chefs around the world and the ideas behind their food. Includes the Pastry volume."],
  [87012,"The Great British Bake Off","2017","Amateur bakers face weekly challenges in the tent; the Channel 4 edition."],
  [40290,"MasterChef (U.S.)","2010","American home cooks compete through skills tests and elimination challenges."],
  [41822,"Top Chef","2006","Professional chefs compete in the original U.S. series."],
  [2370,"Hell's Kitchen (U.S.)","2005","Gordon Ramsay puts aspiring chefs through demanding restaurant-service challenges."],
  [75817,"The Great Canadian Baking Show","2017","Canadian home bakers compete in signature, technical, and showstopper challenges."],
  [208589,"Chef's Table: Pizza","2022","Pizza makers around the world share their craft and stories."],
  [107671,"Chef's Table: BBQ","2020","Pitmasters explore the traditions, techniques, and cultures of cooking over fire."],
  [273212,"Chef's Table: Legends","2025","A 10th-anniversary series profiles chefs whose influence changed how people cook and eat."],
  [83039,"Salt Fat Acid Heat","2018","Samin Nosrat explores four elements that make food taste good."],
  [115596,"Magnolia Table with Joanna Gaines","2021-01-03","Joanna Gaines makes family favorites, from everyday meals to baked treats."],
  [17404,"Chopped","2009","Chefs create multiple courses from surprise ingredients."],
  [158646,"Is It Cake?","2022","Decorators bake lifelike cakes that try to fool celebrity judges."],
  [77791,"Nailed It!","2018","Amateur bakers attempt elaborate cakes and confections in a comedy competition."],
  [18664,"Cake Boss","2009","Buddy Valastro and his family create elaborate cakes at Carlo’s Bakery."],
  [64203,"MasterChef Brasil","2014","Brazilian home cooks compete in the Portuguese-language edition of MasterChef."],
  [4381,"Good Eats","1999","Alton Brown explains the science behind familiar dishes."],
  [45135,"Bake with Anna Olson","2012","Anna Olson teaches baking techniques from simple to advanced."],
  [4410,"Barefoot Contessa","2002","Ina Garten cooks approachable meals for entertaining."]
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
async function loadCookingBaking(params) {
  var rows=new Array(SERIES.length), next=0;
  async function work(){
    while(next<SERIES.length){ var i=next++; rows[i]=await lookupSeries(SERIES[i]); }
  }
  await Promise.all([work(),work(),work(),work()]);
  return rows;
}
