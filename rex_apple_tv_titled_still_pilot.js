/* One-card diagnostic: no live feed, chart, or rotation dependencies.
 * Backdrop: https://image.tmdb.org/t/p/original/tXNt66khUBZcusc22INKCeGRr4l.jpg
 * Logo: https://commons.wikimedia.org/wiki/File:Avengers-_Doomsday_Logoart.webp
 */
var WidgetMetadata = {
  id: "junior.apple.tv.titled.still.pilot.dec15",
  title: "Apple TV — 4K Titled Still Test",
  description: "One externally hosted titled backdrop to test Rex on tvOS.",
  author: "Junior", version: "1.0.1", requiredVersion: "0.0.1",
  modules: [{id:"4k-titled-still-test",title:"4K Titled Still Test",
    functionName:"loadAppleTVTitledStillTest",cacheDuration:60,params:[]}]
};
async function loadAppleTVTitledStillTest() {
  var image = "https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/rex-titled-still-pilot-dec15/pilot/avengers-doomsday-4k-menu-safe-v2.jpg";
  return [{
    id:1003596,tmdbId:1003596,type:"tmdb",mediaType:"movie",
    title:"Avengers: Doomsday",year:2026,
    posterPath:image,detailPoster:image,coverUrl:image,cleanPosterPath:image,
    faceSafePosterPath:image,lockedPosterPath:image,backdropPath:image,backdropPaths:[image],
    nativePosterOnly:true,posterWidth:3840,posterHeight:2160,posterProvider:"github-pilot"
  }];
}
