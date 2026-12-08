/* Curated television series for Rex. Each row pins the intended TMDB TV listing. */
var WidgetMetadata = {
  "id": "junior.cooking.baking",
  "title": "Cooking & Baking",
  "description": "Hands-on cooking, baking, and standout food competitions.",
  "author": "Junior",
  "version": "1.0.0",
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
  [75817,"The Great Canadian Baking Show","2017","Canadian home bakers compete in signature, technical, and showstopper challenges."],
  [87012,"The Great British Bake Off","2017","Amateur bakers face weekly challenges in the tent; the Channel 4 edition."],
  [45135,"Bake with Anna Olson","2012","Anna Olson teaches baking techniques from simple to advanced."],
  [4381,"Good Eats","1999","Alton Brown explains the science behind familiar dishes."],
  [4591,"America's Test Kitchen From Cook's Illustrated","2001","Test cooks compare techniques, ingredients, and kitchen equipment."],
  [4410,"Barefoot Contessa","2002","Ina Garten cooks approachable meals for entertaining."],
  [110594,"Nadiya Bakes","2020","Nadiya Hussain shares sweet and savory bakes."],
  [83039,"Salt Fat Acid Heat","2018","Samin Nosrat explores four elements that make food taste good."],
  [18940,"Cook's Country","2008","Test cooks explore regional American recipes and cooking methods."],
  [59442,"Gordon Ramsay's Ultimate Cookery Course","2012","Gordon Ramsay demonstrates practical techniques for home cooking."],
  [35605,"Jamie's 30-Minute Meals","2010","Jamie Oliver shows how to put full meals together quickly."],
  [4593,"The French Chef","1963","Julia Child teaches classic French cooking step by step."],
  [43093,"Julia and Jacques Cooking at Home","1999","Julia Child and Jacques Pépin demonstrate their approaches to kitchen classics."],
  [21023,"Baking with Julia","1996","Julia Child hosts guest bakers who demonstrate breads and pastries."],
  [39459,"Martha Bakes","2011","Martha Stewart teaches foundational baking recipes and methods."],
  [46847,"Paul Hollywood's Bread","2013","Paul Hollywood explores bread making, from flatbreads to sourdough."],
  [89557,"The Chef Show","2019","Roy Choi and Jon Favreau cook with guest chefs and friends."],
  [79207,"Bake Off: The Professionals","2018","Professional pastry teams compete in technically demanding challenges."],
  [16395,"MasterChef Australia","2009","Home cooks tackle skills tests, team challenges, and eliminations."],
  [41822,"Top Chef","2006","Professional chefs compete in the original U.S. series."],
  [68598,"Holiday Baking Championship","2014","Bakers compete with seasonal desserts and festive showpieces."]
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
