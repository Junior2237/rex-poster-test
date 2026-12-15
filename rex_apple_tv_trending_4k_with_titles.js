/* Rex Apple TV Top Shelf: TMDB Daily Trending only.
 * Artwork validation is copied from the separate Ultra HQ widget v1.6.56.
 * This widget never uses its stable 500-title roster or Popular entries.
 */
var WidgetMetadata={
  id:"junior.apple.tv.today.trending.titled.stills.4k",
  title:"Apple TV — Trending 4K with Titles",
  description:"TMDB daily Trending Movies + TV with verified native 4K landscape title artwork. No Popular, weekly or off-chart entries.",
  author:"Junior",version:"1.0.0",requiredVersion:"0.0.1",
  modules:[{id:"apple-tv-trending-4k-with-titles",title:"Trending 4K with Titles",functionName:"loadAppleTVTodayTrending",cacheDuration:60,params:[]}]
};
var TMDB_BASE="https://image.tmdb.org/t/p/original";
var STARTUP_CACHE_PREFIX="rex-apple-tv-titled-stills-v1:";
var APPLE_ROTATION_SHARED_NAMESPACE="junior.apple.tv.today.trending.titled.stills.4k.rotation.v3";


var APPLE_MIN_WIDTH=3840,APPLE_MIN_HEIGHT=2160,APPLE_MIN_DETAIL=750;

var APPLE_MIN_FINE_DETAIL=.95,APPLE_MIN_DETAIL_COVERAGE=.25;

var APPLE_REJECTED_ARTWORK={"/yNy8KolDIEiBHviy7ovh1Ec8e3e.jpg":true,"/tPWnJ7aKux8Jw13xTq9cRA2by4o.jpg":true,"/hmYRtv9Wgy0bjTS1cQuqUG448kt.jpg":true,"/jZWGMehUzE3JdEBt9aWMP5GXh7A.jpg":true};

var APPLE_USER_TITLE_REVIEW={"/ryiMqjkrwNyMZ05KxQvOhk9q1rW.jpg":"Resident Evil","/2y6lz7YoGVHa2ZEQkvm47kCIfVZ.jpg":"The Chosen","/c6GuaxqjObdqISSXwTdHAj80Etv.jpg":"South Park","/ietwycQ8e6TVqU854HXPkgbAPeI.jpg":"Family Guy","/xSbCHliGcks410LZuy24BeWcLh6.jpg":"The Simpsons","/koIKSpNpGId6eKSFSeoIcbHdZ32.jpg":"Bleach","/zMVcQIAAAyBgJNEZ4EY2gkd4HCJ.jpg":"Signal","/2tXjk3lEu8eOBuiFTFQqnbSVAJH.jpg":"Stranger Things","/7n8JTVyb6Azo07eFlLbNhuX9tX2.jpg":"The Mentalist","https://static.tvmaze.com/uploads/images/original_untouched/423/1058258.jpg":"The Rookie","/2FEIbHSL9NIDXtDnPzmj2yzCAwO.jpg":"The Rookie","/h761VoXACaHfON8WxZ1D4SASzz7.jpg":"The Office","https://static.tvmaze.com/uploads/images/original_untouched/407/1017810.jpg":"Community","/RB3XlvvYrwRtMfcFVWrVEvpbDe.jpg":"Community","/csmmCptKjARYnGV0bEVcIYYXxBi.jpg":"Supernatural","https://static.tvmaze.com/uploads/images/original_untouched/413/1034786.jpg":"The Bear","/8uS7Gpc7tQjtlK5sQCyl2SPzNos.jpg":"Law & Order: Special Victims Unit","/gf1cTS5rYIgGDMvqjPZaTbD3Ycy.jpg":"Parasite","/8Rb7nzfUuEKgc4yF35aB7NUOBuP.jpg":"Titanic","/2qZCr4aePuDnbA4pBbCMDwbJDsP.jpg":"Bones","/jLKOIo0SXgn6F9WiKmzRMLzlGve.jpg":"Ghosts","/c0Svf0ok0JnyHce3hxpFeYyHXgB.jpg":"FBI","/ogE9h8PzZvpPVNYeCSXHlEZRm8X.jpg":"Rosebush Pruning","/d2dzvrP4H9CzedYTPbpJhkev66A.jpg":"Coco","/fuald0DcDeoL90kvLLuRK7Hb2mV.jpg":"Sinners","/6LdXgqxkzPglVu0fHvcpLompw92.jpg":"Survivor","/vXDOuY7Opnb3h0qKnCN1bTZ2Bfb.jpg":"Get Out","/evMpW6a4CP0ZVV1MXJP5hTmVzOC.jpg":"Joker","/s1VcwpTGeu5p6USUTYtaSCTKISF.jpg":"The West Wing","https://static.tvmaze.com/uploads/images/original_untouched/384/960581.jpg":"Severance","/gXfxRePv8TNlbiioneAzL9QXaW0.jpg":"Emmerdale","/lsJ7Pg49OqX5mGtyIR4OezLYuAr.jpg":"Iron Man 2","/65u00kwFndN5XROJPfd48A9YAWJ.jpg":"Shelter","/bcxwpA9eT6rExkUD8dJWpf7trC3.jpg":"Frozen","/k5DePJL0c8cWwmuUIFXHmqwIgFK.jpg":"Chicago Med","/ppF6t3eKHL0e6ggk3P8LhGav4fC.jpg":"GoodFellas","/ecCdWf2AKIXACu0PgG4KaXEVg0e.jpg":"Young Sheldon","/8BAjrNXtzXlznedNcWODDf3U4bU.jpg":"Send Help","/6HTP8xan3HdBCdUi15SDqjWKAOB.jpg":"Shrinking","/rCtrWOY576kEPLYVcPHXXjL0i0t.jpg":"2001: A Space Odyssey","/btgJvRUzdPtPgqVXwU2rlsDGlTl.jpg":"The Prestige","/z7D92Edbp3hHYd9YrWQqUBxY7eO.jpg":"Is God Is","/2ehYIUJbQMOKXojAcy7wga7vKjw.jpg":"How to Make a Killing","/ltefqrqK6L6un0gy5jyWz7dtxuf.jpg":"Francesca Next Door","/b1TssUuZZ9WwgIxBvY8XUimQ4dB.jpg":"Masterplan","/sNsGvt7xILxjuzIc2vHsrWwvi9V.jpg":"Law & Order Toronto: Criminal Intent","/fKwpqW5DFl9BUCKItodU5ck4pj5.jpg":"Scrubs","/17P1vwKOtR7sPP2W9eDImCl4WPJ.jpg":"Gotham","/6peYEDo1KGiGIVhRle79afp5O21.jpg":"Tangled","/ojmIpLtJOoRlGLpcsLeFdoHbyiH.jpg":"M*A*S*H","/ot2imy34uDkUzAvm3VzCSE9XKjz.jpg":"Lucifer","https://static.tvmaze.com/uploads/images/original_untouched/436/1090002.jpg":"1923","/j4UReAKou3KO0i7wmXVAVgubqtf.jpg":"St. Denis Medical","/5LDTitLE8qTLcyqnjiBMLcvqc1F.jpg":"Yellowstone","/tdhf2onm709zZmiDANSTYVybMON.jpg":"Star Trek","/76qjwzIKVXBTqhkE6gmxWUYTvBp.jpg":"Elf","/fMpyTEVdalxaGItSxQd1ECEzO65.jpg":"MacGyver","/jzbFHvQkuqRLFCXvhgpNpJlWXvr.jpg":"QI","/hRdMCVdj2gvI7OBqoRcakNtM5PG.jpg":"2 Broke Girls","/kuMhUcoFQaTm0bMJrogkRY5nsNZ.jpg":"Exit 8","/cOOYuvwRMnaHSdQOmldnkjLJ0Jq.jpg":"The Marvels","/jKNdT94rJbRjUyYhddGGfypSI73.jpg":"One Flew Over the Cuckoo's Nest","/vObOyIYCWdR1WhvuwxzbnGNWMUX.jpg":"Riverdale","/wjQ6jH6YUijR2Y7OFMTSbZGUUhq.jpg":"Skyfall","/3FuNUcxHzX0bqLrSg3fkCKPAsXK.jpg":"Challengers","/27fB3R2S3obIfjFgoWjcAo2NS8y.jpg":"Sicario","/8G4bHoujP0wHGaMxqPg1m7dJrZu.jpg":"Cinderella","/5Bzmhobfe4OiF0beUOnqhDSll4r.jpg":"The Waltons","/jYuLKepFfuqwnYf1nRRq1sOkYI7.jpg":"The Shield"};

var APPLE_VISUAL_PILOT={"/wNa8cZp4fjF5Fa1oE5HhF6Km7kK.jpg":"Deadpool & Wolverine","/6b7bk6zMwOji2qlecI35sFPw5hE.jpg":"The Godfather","/fogJrNMYHRRlyBEXJ5JNn7Otikn.jpg":"Bugs Bunny Builders","/bjD1UloH9usE7tnMVARLX8bFVtb.jpg":"The Way Home","/iVpi0RR7wMrsuM5NXC6lzA7Fxab.jpg":"The Fast and the Furious","/kDJeufyEUsg1w7uFlxTf2uKigiF.jpg":"Street Fighter","/ibliI4dhs3hjmDAYEBqhB4pSA6n.jpg":"Nosferatu","/s7LxtjukKglXZ1jBf26Bmgwxq27.jpg":"Will & Grace","/1VVeneRRPxfNzNHpIpku4gGERXK.jpg":"It","/cz189Pb1NF4sqjtzVo9143BTNFS.jpg":"Smile 2","/DFR0W7HUJUTKfnagXpptwFOJFp.jpg":"13 Hours: The Secret Soldiers of Benghazi","/sD9ynT5hDvpAhOCia8InPo5TRne.jpg":"American Sniper","/g4mHSm5sultGaNKoSq1RIHKgjal.jpg":"The Witch","/nBlEHQOZAITRsrSkh6GAyCJvI4W.jpg":"Average Joe","/yRlN27rYpplJ93EPRp82PJQLSLM.jpg":"Victoria of Many Faces","/mz29Y6lpFvBNgQSFx1wus0T7qbh.jpg":"Wizards Beyond Waverly Place","/376hydmxp1k2z2mD9QtXHl5Fn9S.jpg":"The Beginning After the End","/dOtYuoeBrKk7ltDhybOBjKDJT8.jpg":"Night of the Reaper","/lEBAuhxxoE121HIUTusjsjF9gP8.jpg":"The Carpenter's Son","/lghmDUUttPCZYurB5jgIv64dVJ7.jpg":"Wall to Wall","/jSA3JInvWvfNYXDvVMqJa8ZxwMO.jpg":"The Head","/9kXsMSK7dhzsP14xFd0BD6WDoIi.jpg":"Gogglebox","/kVfywnYmfu9prnSRAVA6ttlPobl.jpg":"Land Less","/lidECSmNnn3TLYmMRYD30zI0su0.jpg":"Homicide for the Holidays","/eK88tpm8BWdIQd8pGhfLTn06PcT.jpg":"Lil Kev","/cnjHjdBZTtrPHLurcqcxNp7jTUC.jpg":"Batman Forever","/p0mUUiPVi2yLAtdykLYf2XDjumo.jpg":"The Great Canadian Baking Show","/ahuU0Edu9dJHa994gbq2jyY3imd.jpg":"Inter~twined","/qpR9SIoLnx1NFvVtmxRPNmKKZTu.jpg":"Dogma","/kyemcB4xpSSL5lJw27DYAnWKQ74.jpg":"Mr. & Mrs. Christmas","/fjoUZgtwNie2nMwmNanGFjh3wkY.jpg":"Operation Fortune: Ruse de Guerre","/n2xp8qZVXFNI1dWFvoyjaLnPhW4.jpg":"Dog Man","/6LFqa8GpBJMVeef46vCiZrIEdqr.jpg":"我的身后是祖国","/gi3zRweB9RUrMLPyHF759suOjv7.jpg":"Ant Anstead: Born Mechanic","/dgohFUrEvFXYBgFYNJk7YfKMOfv.jpg":"Rambo: Last Blood","/hFemeJHpYTitoaFBfjwClILYMFt.jpg":"Big","/lK7UqShyDzOEXgQO4YwqaBksbDg.jpg":"The Final Destination","/hlLvuQbXuVKOW3UJxsZorhT9LKX.jpg":"Deepwater Horizon","/1UYCLedjLfzM2wnuUERd1gEv0kD.jpg":"1408","/1W197SPATEHKHRaHgFvAv8InVpj.jpg":"Camp Lazlo","/ecKCt8tb0qxgCqyzgJypJu67QjG.jpg":"Carlito's Way","/uNwl4q6ITeRp99v9qR429RyBTqH.jpg":"We Baby Bears","/stXM6lsmhyqdfRdD0JaklpG10Ir.jpg":"90 Day: The Last Resort Between the Sheets","/2nWn4HP3K4PQ6PDNjfKv4XWrLHE.jpg":"Punk'd","/gtb7yp5XErBWdntMZonPQuyMAwA.jpg":"Hunter Killer","/iVZHi8vnUKcEizJtDT0WcBC5Omw.jpg":"The Thundermans","/fYLb0p1DZ9CFQkzvjiCDFNjgIQ4.jpg":"Herbie Fully Loaded","/qE8jNlH9eb6XRWxC0cDxSwGoydv.jpg":"Tron","/kQOGKRzgSQDjPDtRYpKxISHm12i.jpg":"Scary Stories to Tell in the Dark","/6I3lo1acSKh6ENEXe7Xo2yBvLcd.jpg":"The Bridges of Madison County","/vAIWTnUEU2E91hiy2JOrtmlHKJb.jpg":"Fly Me to the Moon","/vBt3OUzHVDgAdPFkFnOh054L2Tv.jpg":"Alone Australia","/t9qsJxzgFZzkdlzFO6tD1FcrZZL.jpg":"The Ninth Gate","/eEyVVSJBdC1bCvVMNGA75hrujoC.jpg":"ParaNorman","/8Rd42UnaKId7mBJFvXnZJageF2q.jpg":"Hell or High Water","/h1JdgjfkGJPBuSblmLIeEFjO9kO.jpg":"Proud","/6JqsdAma2cMTkiWXmDJlr7qMDvk.jpg":"Winnie the Pooh","/zmmWqsgJUEvrCLIhsMcCqwP1NsT.jpg":"Final Project","/hMii0RWGbSwnfT1GotjULez2yng.jpg":"The Marvelous Misadventures of Flapjack","/de3OlsmAOAlvPHJnePWrt71eDt2.jpg":"Shōgun","/4mbjQB7WkhdkhA8tnricxZPthbB.jpg":"Vida the Vet","/72lgdlRJH9blCTyofSrW6tdyA9v.jpg":"Way Too Early","/hHH4RFr59XGBTvlFmmz2aYHg9ub.jpg":"Lake Placid vs. Anaconda","/1zBi20b6htCVtXC0A15RUOEBHUD.jpg":"The Last Emperor","/hFDtUh5C1LyCyepkd9P6AfapJam.jpg":"Drag Me to Hell","/zMz6ZGi6uGbphSx7vSFmGx02Dcu.jpg":"Ally McBeal","/8vG3nZGDLyb0e5JheKGrWEiiIUK.jpg":"My Hero Academia: Vigilantes","/fJdaCQoX6tmuzqpmVvbo8D8F0TX.jpg":"The Crow","/khDeaeNAesIER4xJpShHYIIjKXI.jpg":"O Brother, Where Art Thou?","/uZsX5nSIuETnt2n2POKoS1WRvR.jpg":"WIND BREAKER","/e3H19eQI6ZgwZK8cfT5RPupQouI.jpg":"Rudolph the Red-Nosed Reindeer","/xT96Xv09xeUthvF2i05IfUQtqiQ.jpg":"Beowulf","/1yAxDNoUjnv8ApQ5uzktDagZJI2.jpg":"Atlantis: The Lost Empire","/9BfTNfFtM77QSYRiJp1CmiXolxf.jpg":"The Ghost and Molly McGee","/dXFAVq32n2f19iICIuxod6H2adX.jpg":"Erin Brockovich","/zhBEeEVAndyi5g9SAg2xXJBS8dM.jpg":"Eyeshield 21","/hegMHNsxYGlGgVgaGz9FqxPqImr.jpg":"Knock at the Cabin","/nNUmSF50ISSMndJA7y4HhuAvyTV.jpg":"Room","/kHS6DwSQj8S519W7hB8FnYJHXSj.jpg":"Blow","/vvY97D8QaMFIgMV9t8CvQfYB0kG.jpg":"Shadowhunters","/qFdhR3oWZ40Ls9iCa70xDMcIk5L.jpg":"Insomnia","/9NQcCUzgcogxYqpcC6DTjVILUE1.jpg":"Anna","/ixtfJ1Z0Kg0hJVtXRqLpFYUzxKI.jpg":"Five Feet Apart","/1IYskKF1deXzVKaQcwBMLyh5r1d.jpg":"Cinderella III: A Twist in Time","/kqUOIuZkL7310xQZ9bqAAcuzEYI.jpg":"Happy Gilmore","/yUOMCJ3oC7WQOX0G1xamUHiSwTy.jpg":"Um, Actually...","/jz0idmnGZxHqY23xQDUOuWd9JWP.jpg":"Wolfwalkers","/nGN5P9Na5ovi5K0LotcRydm6fCV.jpg":"House of Gucci","/kuiJbDlxrqEcfJGD8tSBk0BcIA5.jpg":"Rocko's Modern Life","/nRnOaXm7p2sBoA5cqsKpyOS12R3.jpg":"Krapopolis","/fK0NgZdPEAVrPKZtjj1bhO8Aicy.jpg":"American Gods","/tpDEQQYWOfUhJGfJivR6T6N7VRA.jpg":"The Dead Don't Die","/hVHCwrDEjcEmn7NFJiXG1gMix2Q.jpg":"The Next Three Days","/7kENzLoPD4WLQV4Qe2L6rLpdyKb.jpg":"Inspector Morse","/i1kEPaqXfWFPZscc4icD14Y3MKk.jpg":"Superhero Movie","/e1pxC4qHLL0uc1Num5jek3GXaK3.jpg":"The Elephant Man","/rVHchAmOEQQ88oJX4hK3Ua6yBYz.jpg":"Ace Ventura: When Nature Calls","/7azZ1mHhnSuG1u72vHfTHGMADio.jpg":"Suspiria","/gPSmjSYvY6eNpkhd5UBdldaK2CI.jpg":"Blazing Saddles","/cpYYKq1TlEuTUY1RKOvfVkAJOeB.jpg":"Greek","/m530zu12mpjhkO5F62jyqJZzGtT.jpg":"My Gym Partner's a Monkey","/vMahK5aLyPzrc1zVxmS7bGfY94X.jpg":"Breakdown","/y7Ukc2NKeKtm0ggEAs4rgCz8Gci.jpg":"Doctor Sleep","/6pu65hXLmXA34nBV203fpxtD6zZ.jpg":"The Family Stone","/gnVqrUTDWSCNz1678vhiZXAJOrB.jpg":"The Mighty Ones","/wVDpv4kvwxGkUyr20LrOoVZKUtW.jpg":"The $100,000 Pyramid","/4buzB5Hi80If9FS3AgOkF6BeH3S.jpg":"Ennio","/dXhMxAz56xZ2Ym3VxH42AHbEpVI.jpg":"R.I.P.D.","/kyrEuGedwgqcSuVkvR866wadPjg.jpg":"Diary of a Wimpy Kid: Rodrick Rules","/gswPQt2j22dzLY9nvhqI5flOCn5.jpg":"The Ren & Stimpy Show","/ijaVrtIP6OhPW2KRogUbYwcL9gY.jpg":"Underworld: Rise of the Lycans","/fhESapQOE9S0WeVz7llWuPpnWMk.jpg":"The Daily Life of a Part-time Torturer","/3RxgKxEm7dO53hwQbf1XMIw4x7b.jpg":"Last Holiday","/pjNDU6SF8M8BMDXhQMKnekGUFip.jpg":"Saw IV","/s3hpuiDFt8DatyCIYvyPcYNPhSh.jpg":"Tinker Bell","/8kOJj0Vjx8vCwr2q5F5VS3yVUEQ.jpg":"The King of Comedy","/keRYjB8GZCBkdqe1tcim14U8vA5.jpg":"The Iron Claw","/rExyUFFYJ8Vgb69zKvs9rNgi3Rj.jpg":"Life As We Know It","/z1nYG9o78i4lZ4nVTzA7ePVJfnD.jpg":"What's New, Scooby-Doo?","/jBZyL3zcvXsaeUkdFWeZxQZmxnE.jpg":"Days of Being Wild","/j4x3ik3ABB10ptjgKjzok620cUI.jpg":"Nurse Jackie","/lffEOwsdyUgVghJhDNoy9LLJrRK.jpg":"Avengers: Endgame","/xyBrBjmcHJYRdLpTARamK9L0pYo.jpg":"Game of Thrones","/fHHp11clYsuNLy5Bjof5strLA50.jpg":"The Shining","/vhQPKrDCqsfDdBNlg8ompbjYeoI.jpg":"Spider-Noir","/uTeWVW4mmafuQTIqJhXcQ83t2zV.jpg":"TRON: Ares","/m5Vqh9qjKmFi51VyB2wh1XLykEY.jpg":"The Curse of Oak Island","/ii5TJE80miHXeQeNUpxss0SqtxA.jpg":"Scream VI","/b6dzPNcQMKN3xMDf8P0pGteEdBo.jpg":"Iron Maiden: Burning Ambition","/t0y3K6gUltE5bvHWNpSHlX9t5Jj.jpg":"The Bourne Identity","/pty2hQlrKL2I0gMEEraMbWdJLwB.jpg":"Salmokji: Whispering Water","/aM4vZyPr1F3TEinXA2MRAzljgUN.jpg":"The Parent Trap","/bi6wof8m2p1d74zNW4nYdqPtphK.jpg":"Hazbin Hotel","/h0nkCUMCjYEGpDJfe0n4pRx7gLk.jpg":"Bookish","/cgC9VXCkQmYVAAsK0PA24iUZswK.jpg":"Clifford the Big Red Dog","/glWCqLOuJTFKSLkX5C6gbG0jovd.jpg":"Suicide Squad","/xRFEEGVvPgWqXAe5VA8AnoHxLuY.jpg":"Fountain of Youth","/5HF9CqRKloSnQsIiUAViQnNEti2.jpg":"Homestead","/3om3vt1GC3hd5pOerSt9MC234f4.jpg":"Your Fault","/b49Fl7cRG8ScvkF7yuCSob58V5T.jpg":"Arrietty","/5sOvfK6UIREGRlFqi3GVKlSe7mB.jpg":"Caillou","/4BjMapzgYhoXXxC7dhsS6Y268UL.jpg":"The Challenge","/b3Zsy83aaq3lXKNrK0mFI5ZOaqf.jpg":"Let This Grieving Soul Retire","/sl2a6AYDzTNOF3ecQO5l9ko8XYB.jpg":"Married at First Sight","/fDmxms6GehZ0jdcPLBN0l8MpSfa.jpg":"Jack Reacher","/d5BP41uK68d9Yd5RZBIT4S8C7qz.jpg":"Superbad","/2rFvFzxNdnEpCz7vGMK0i6b3esY.jpg":"The Spy Who Loved Me","/vxxGsAjhuN9PDDXQl3bBoLtZri8.jpg":"Eyes of Wakanda","/vw63RLtfBmhumNa8XSyWD9PqO07.jpg":"Mary Poppins","/stMVhkZjk9nwGEGE7okK1e0Z6AO.jpg":"The Goonies","/vEhcJnYEXgiLrvG3VMcUP99Y25t.jpg":"Despicable Me 3","/30I33fBY6CdXWi5i3iOlJEKXjfJ.jpg":"Everwood","/2fUJaStfJoFliBnXnTbsiiJfvdf.jpg":"Decision to Leave","/g8fQd0VQDZx0te6E9ejWkye4GoM.jpg":"Inside Man","/zA6zoiW9S4U1LjtR0njUKRDHWwA.jpg":"Sgt. Frog","/lzAoAXmPM5eDezGyakBL3oFPug9.jpg":"Insidious: Chapter 2","/xUHZwK3NGxYVgGmhovQA0y2rj9X.jpg":"Magellan","/ow5z2yWnSb5J2wQWAgGYbO0nBcw.jpg":"Freelance","/u3D267iKNvi84Z7aA9KOecLFmFo.jpg":"Siren's Kiss","/2RutLFSmKL9mfRSZHJWhZ2jhPaP.jpg":"The Tudors","/6pZcmD61NxXV8mhuthal6qOJgSr.jpg":"Who's the Boss?","/p59dhIltEZ0MBU9ODlR64sXkQ0x.jpg":"Fallen Angels","/eKAqVU43nimdIy8GIDgabEfabvt.jpg":"Escape Plan","/qo36qQ5PQEfK8AMqjOV3JGhuC9C.jpg":"Uncle Grandpa","/dKnAuoc8cmdD2GjhlNfrn0mDlsG.jpg":"Samurai Jack","/kMFYGJiuTnfIZEAUj4yjTHT2EBw.jpg":"A Christmas Story","/plWNzKA57ISELOMbYsGdWmt9ojL.jpg":"The Butterfly Effect","/fSnzLeyNgPm5hKzztr0844iLTMx.jpg":"Licence to Kill","/6WFOKsqhtf15NalkowPqFpnkRn2.jpg":"Bumblebee","/bcFuqueMYxkwWFKwdO54cFbxbCC.jpg":"Trolls","/jmqsLm5Jof153B7SE76Zb9yFNUB.jpg":"The Young and the Restless","/fsuEu1jSWz8DnWovExcDpM9mjJH.jpg":"Mickey Mouse Clubhouse","/bx9YxNXIMgCNtDGXImYo9kaU2cO.jpg":"Chicken Run","/9k9fo6C0lMVfFfIjP90bveEewh5.jpg":"The Man with the Golden Gun","/3j7e9BNX9u3VOhzWExFgYdrRABh.jpg":"Farscape","/nOejFY4FsrmZB1hGzkm827cYvtl.jpg":"The Twilight Saga: Eclipse","/w6Im5IkxThJ0ZBccFjwzFbsd4if.jpg":"Johnny Bravo","/ypfffhGkmZSgr9xxlWCxCrBInPl.jpg":"Good Luck Charlie","/5mYdZBZo3PGqQ1gGIiwb3QEC5fm.jpg":"Robots","/vznH0sXgmHnLbbkp0ZG67nWYUB0.jpg":"Clueless","/fn2mu7Yu4ILLXcYNb8nbcXgQd2T.jpg":"The Fosters","/pl2YJqo2lxkFKRtIW7lOsiPCdXd.jpg":"Alice Through the Looking Glass","/xt8bzXBzTekOVLN9vIcJ01ZiCCT.jpg":"Variety Studio: Actors on Actors","/tDJVbycZ9KGBLISq1SiBiZj2fBQ.jpg":"The Exorcist: Believer","/5WzDZorFJCHyYHvAkYIAlIXWuUe.jpg":"The Accountant","/v2xclTnEXFUsuv2iI5fx2jM8Bnb.jpg":"Mars Attacks!","/2i9S68taBn9cbWSFeijX2SJsWUi.jpg":"You Only Live Twice","/57q28LASuGecIY0lS7hHyya0L00.jpg":"Batman: The Brave and the Bold","/eGG09VXrl8dvl3SjG3rbDLuJ3fZ.jpg":"Longmire","/1Pgd3CubII7NG5ULdoMWFnYyStM.jpg":"Superman & Lois","/ckLvbtslkBnkRivTVEZ5TFfEkDH.jpg":"Rambo: First Blood Part II","/sJ2kODZDEx5reXZPEkfLojWRGH2.jpg":"The World Is Not Enough","/xaoluC6b2tpvbvDygqhqP9quEOH.jpg":"Almost Famous","/cSF1I7P2rQqT88Q0SsH85ItUDtA.jpg":"The Transporter","/fcrmV5zpT0VlFr2olt5k5YQpuua.jpg":"The Man from U.N.C.L.E.","/38TnqiMcKIdlJqHn7FcmdLmJ0Ct.jpg":"Cloud Atlas","/bD5PahZGNeDh0ycWYJUkgWRAXis.jpg":"Tomorrow's Joe","/mwjT3VgCWgPrFmrtMbZnVsrfEAj.jpg":"Mirror Mirror","/n9lOuPxdnb6YceTjePhOBAJggOm.jpg":"Dora and the Lost City of Gold","/hcKFLhihbCB2LsahXwDrYUAbjLV.jpg":"For Your Eyes Only","/2l6zzSz5BE3URT06FJvVAsGOhgD.jpg":"The Prince of Egypt","/u6JJsNO4p7ohZssydScVSqAhTCe.jpg":"Superman Returns","/ulTTmxUUh92z06NXAAIhwQNrV9Y.jpg":"Back to the Future Part III","/2eYxvXhDeCSzrA5XLItzsrTbAwW.jpg":"Twister","/jzTAHnSehzDWvDq0TufqM7rj0PT.jpg":"We Bury the Dead","/vvp81DNqhtfQY0xPF0acaavsXOb.jpg":"Deep Impact","/n5jr8rFwVmg2YWIL4y5HZOJx5C3.jpg":"Evangelion: 3.0+1.0 Thrice Upon a Time","/e6EbWBJDlpKrYIdNZyJvMLLePJp.jpg":"The Evil Dead","/gSfy4OVFT4ftdV5rmUuFT6zFqoW.jpg":"Finnegan's Foursome","/cZ2MVDyp4Mt0SLfXlXHaHNz8v9k.jpg":"Star Trek: Lower Decks","/ucJV2LSJQeZPWhFMtpMuNHnBlIT.jpg":"Miss Congeniality","/8CdK9p7laDsX2h1rPginOoxsnnf.jpg":"Three Wisest Men","/j5HveqHVj5zkItpHHPBP6XdsLrI.jpg":"The Misfit of Demon King Academy","/aQX13hyNAIE9CogGB2b6ZDkTmHs.jpg":"Bates Motel","/jXlo9zc1JuXLVUe49ugAySO0qcT.jpg":"33 Photos from the Ghetto","/sBhOBTHyD7H38TgkbH5sNQ47qn1.jpg":"Contagion","/q8TLl8Lqidi1lOdPoAstuwBkAJ3.jpg":"Big Brother Canada","/1Ub0dpudjYZzKKBh3jw5PMLczmn.jpg":"Star Trek: Picard","/u1kYwbAWhoPEoIpMpUHhEdyzL4V.jpg":"Addams Family Values","/r14GYnHxLT2EAP38JMPu8aRIGrr.jpg":"Beetlejuice Beetlejuice","/xdTB7Mk1uxan1leQvC9BL7Rgj7s.jpg":"Fish Hooks","/7yjkj6gJHxUKKvdxySLkvtQ1HmE.jpg":"Event Horizon","/1v8En1kVu2khiiYuilegVFR7pIY.jpg":"Red Dwarf","/7xvnwLZ9SNWTXh5AOe9GKJPOKDI.jpg":"Wolfs","/qkCcydVDQy7xgo9PvlODthrSiMq.jpg":"Wizards of Waverly Place","/k6y98mRfqjZHMTanTtcPJu42SrW.jpg":"101 Dalmatians","/kyOjRDlph64ObGEL1WRbY6G5dO9.jpg":"Kujima: Why Sing, When You Can Warble?","/nsn5kdO5HyVB7zt4zypUYcOYlIj.jpg":"Moonraker","/jjGJvt3UFHYT309InBC8cnLPYI6.jpg":"The Thundermans: Undercover","/kfo2jPmyCUPsBnMSrO881oAfqTC.jpg":"Amphibia","/182kZtjDeuJdJxBfjMlzRzK2jgV.jpg":"Always a Catch!","/eEfhUZfRyXJjFf6Rs5hp0GlI7wR.jpg":"Dawn of the Dead","/jakNTH7uC33j50GlbUjwZsCKRd.jpg":"Food for the Soul","/2jOTrgk7stU9gn2e1oG0QI5te8E.jpg":"Looper","/nFrpxJPyTFON9qCD7IxrQAyJEI5.jpg":"The Umbrella Academy","/gT17JEgTTn4HBK36p8wHdKYKbeS.jpg":"Superman: The Animated Series","/s1GmfnnZTlTVn28pk052LlBy06B.jpg":"When Marnie Was There","/iYDjZQhyOKoZnBMpJu91ZSlTCav.jpg":"Star Trek: The Motion Picture","/wPW15b2NAOAL7s93xpODH6ut5Ax.jpg":"Dragons: Race to the Edge","/9TxG1AAM3TjuwYJWioTKAb3Y4Ju.jpg":"Younger","/81StVHLoqmBWcFYgcSlRufSTZVL.jpg":"To Kill a Mockingbird","/9aoMZRvJAxtmSz7o6fx5yWjTr8M.jpg":"Good Trouble","/wTxXaUfYpSpcpeAtjqThXqkaM3K.jpg":"Dream Productions","/23GjGDQdMHW5C2UYwSV00fE3FNi.jpg":"Band of Brothers","/apdgD0jMVALkUg2AXBdcf2Dfpw8.jpg":"Alien Resurrection","/oiWfGYrBZtnaWow8yyR0CrsVqse.jpg":"Aliens vs Predator: Requiem","/69weP3TYYhD1JWSrKwp6lS7t7jn.jpg":"Queer as Folk","/lnbAHh4HcqvqPWS9UndugU5kJB3.jpg":"The Golden Compass","/pbCwcvGagWIJrP8jOb7STcftFE5.jpg":"Olympus Has Fallen","/uwyqfW3jx96kBGi27xdpWTRCjWQ.jpg":"The Banished Court Magician Aims to Become the Strongest","/qzaXCPFQ2Q8Y9P1V7M5O2MNp66l.jpg":"Elena of Avalor","/tb2Md4ixE4At3g5HtONL2Q2gUAe.jpg":"Lilo & Stitch: The Series","/5OEIwfo4pu6zad36r4sl6OaWwRw.jpg":"Speed and Love","/69hLqlynHm0JUocBqPm9HZWuyfI.jpg":"North by Northwest","/cFXBXRmS18J9EoQuqNB1y51lxLb.jpg":"The Chi","/5mPmXhPY5rXrAuOUX2mykWz8mgd.jpg":"BUNK'D: Learning the Ropes","/5wqFdapzffnj2Iw8z5F1NVaEMpB.jpg":"Vanilla Sky","/lGMXp0O8G6ILIp87Q6voiqJscqw.jpg":"Hocus Pocus","/dTPdkrV00uuApyRFVGDxtTEVbpZ.jpg":"Evil","/uCqPWFxH0Pb5lgXahcEnNtgg2oB.jpg":"The Cleveland Show","/kcfpEqDnKStgVgNDtVdqK9TzkB5.jpg":"13 Going on 30","/eRkBZExfzvFYIiRHlG7kfZoLLPa.jpg":"Another Simple Favor","/r2KLJsQ9k3A3zE0LgAeMHDcLksd.jpg":"In Bruges","/5hTTmX3ONS3t8FUrOIh0uLMUibq.jpg":"Bubble Guppies","/YaF17rK71bGS9sTQ2l5KARn7nh.jpg":"17 Again","/mPkjI1Fwq4yvLXN0OGUJPR1PSZJ.jpg":"Dragon Ball DAIMA","/oRqXx47Nal4eUQ4g7Le6wQL2P8L.jpg":"Freaky Friday","/bLICmQ3FT7mdEqZarAWZkEPaM8a.jpg":"Mickey Mouse","/r6CER7IcLMXync0MJKk1kaQAngi.jpg":"Pokémon: The First Movie","/pBXLN8N52ltupTI3NGMpIywcDTH.jpg":"iZombie","/a4JyhbPlPWiFpywVhUPSOARdOBY.jpg":"Jessie","/ziVb61RKgSseya8ehiX8pemvaQx.jpg":"Puppy Dog Pals","/e1rH8uU1ZMvTX6TykP4MATgrOFj.jpg":"See","/o3zL3oNNX9Hv4EaQGiZOco9eiXW.jpg":"Bridget Jones: Mad About the Boy","/9dnONatdzmji7JKQQSCUhih41wR.jpg":"Deadwood","/xzBic1mOqqFqQiFdDpk3uqGKtUt.jpg":"The First Omen","/1nahQPlWV5T53LGb2T1I3LbGOR5.jpg":"The Librarians","/pOLxcd5XhsXxrq9pGHOtHw3HRyl.jpg":"Dark Winds","/zxt9xiPpdLg2xOkT8pOdBb9tXXT.jpg":"Flex X Cop","/5q04IgJAwjPiKsXNcq5Gjm49jiV.jpg":"The Comeback","/uw2uyGHgDqHRrEa6o7jmlYkfFAN.jpg":"Dream Home","/vIGQVGprMf32XUA2xLATvNsa89z.jpg":"The Real Housewives of Salt Lake City","/48YcqBIy9AxowLuo8sUsqlJhcbt.jpg":"The First 48","/gTUchPHmNjP48jIkrBPfgg4czVE.jpg":"Bluey Minisodes","/eukbp831bJAsTF1oXKOBSaqLGXK.jpg":"Pavane","/cMJsUNTf4xEuwsnlRYyt2MFL3Hp.jpg":"Under the Stars","/zCpfUGxPSaWtRfTva1VX62K9WkS.jpg":"Legends of the Condor Heroes: The Gallants","/s8T3z373yJU0vupyJlQPQCjJBvX.jpg":"The Wolverine","/xrmOIOxivuu9IIQqBkRzYjOkDHa.jpg":"Den of Thieves","/xNa90kh5CrRmkXqwkrPPY06WpZB.jpg":"Clean Slate","/teI30kDRuIRduxukupSh9WRAxqP.jpg":"Please Put Them On, Takamine-san","/dW7I5orYTLm7bEvQmZKSkyPObOl.jpg":"R.L. Stine's Pumpkinhead","/uyE1E8FB9VFgFbCmzI9cOQubBJF.jpg":"The Last Anniversary","/u4aaz8rH7zu0fWJey8EkROCqVcE.jpg":"Designated Survivor","/3BdTgwpQZmvoCWP4J3mSWO0Vlxk.jpg":"Bloody Trophy","/fCLnEZGPfZMcWqyGynyyFjQ0lc8.jpg":"The Better Sister","/er1Bz4uzBDNWnQKJS3Y1g5mDxTr.jpg":"Alert: Missing Persons Unit","/mTeY25K5pp1wO9ISp14gjM24yD.jpg":"A Beautiful Day in the Neighborhood","/hcGbAs1jkEgOyF85473KlmiVTQ6.jpg":"Winter Spring Summer or Fall","/eKmmQhXEfn1Jv1meZQsntznHg9J.jpg":"The Snowflake Effect","/cbaAom8C8rIS9V5T9nQvURznjoo.jpg":"Christmas by the Spoonful","/hABkvZchOLcZMePYklnDmLlFcaf.jpg":"Tournament of Champions: All-Star Christmas","/oeC8cQWz3teWfClQ8gAJvksNlhc.jpg":"Good Morning STARTO","/bSm83BO7EVh0MkYwJ2q3aT3C7wT.jpg":"Winter Wonderlanes","/yM2GvoIlK8QX1BDfP572vofCmqI.jpg":"Blue Lights","/7dlup4brptOJJ0h2ObUA7kOZkvp.jpg":"Riddick","/c6eLkf3qPpF4wH7XKCpQm14MFZK.jpg":"Salon de Nabi","/5GHGegwjUrX1euGolMCuESvHW7O.jpg":"The Stunt Driver","/zgeIyvSerOtg7z3KYkTxFd4X1yX.jpg":"Zack and Miri Make a Porno","/6tGCFnNWxlukLmwnLG8HMxqhsVM.jpg":"Binge Queens","/2lxr3hhOLgWgarB2rXFFhdb8Vdd.jpg":"The Cider House Rules","/1Za5YlRMkonlJP9Kxx7BOjDWJhP.jpg":"Moonstruck","/hxTZ0j5KKx9YfUk1cphfsnOhqQC.jpg":"Totally Killer","/mFuD8iLJ8KeCbWhc04xYBJGTJGf.jpg":"Invasion of the Body Snatchers","/xSDP5Cny2XxoIC8toZnHNAFE2pM.jpg":"Shakespeare & Hathaway - Private Investigators","/8dkD13xlSr51S6xCjDJB6F4Q7Ax.jpg":"Freddy vs. Jason","/qsQn1dMeMQIcYSkcLfO7XwNJ5um.jpg":"The Addams Family 2","/bMEjgQJlPo22lfXq4j5jwLbfFXW.jpg":"Billy Lynn's Long Halftime Walk","/9qqOROQB1j03u8xxzRY2JMzkhUp.jpg":"The Mule"};

var APPLE_GODFATHER_LOCK={"path":"/6b7bk6zMwOji2qlecI35sFPw5hE.jpg","provider":"tmdb","width":3840,"height":2160,"titleCheck":"ocr-title","titlePolicy":2,"titleEvidence":{"method":"visual-review","reviewed":true,"title":"The Godfather","source":"visual-title-pilot-v1"},"menuSafe":true,"safeZone":[0.06,0.08,0.94,0.64],"qualityVersion":5,"dateCheck":1,"score":5.2482,"detail":1319.54,"fineDetail":1.143,"detailCoverage":0.5806};

var APPLE_EXCLUDED_TITLES={"tv:4556":true, "tv:63174":true, "movie:16871":true, "movie:8413":true, "movie:713704":true, "movie:1461254":true, "movie:11906":true, "movie:764":true, "movie:807172":true};

function unwrap(response) {
  var value = response;

  for (var i = 0; i < 3; i++) {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      value.data !== undefined
    ) {
      value = value.data;
    } else {
      break;
    }
  }

  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch (e) {
      return null;
    }
  }

  return value;
}

function positiveId(value) {
  var number = Number(value);

  return (
    Number.isSafeInteger(number) &&
    number > 0
  ) ? number : null;
}

function tmdbPath(value) {
  return (
    typeof value === "string" &&
    /^\/[^/]/.test(value)
  ) ? value : "";
}

function nativeReleaseDate(value) {
  var match = String(value || "").trim().match(/^(\d{4}-\d{2}-\d{2})(?:$|T|\s)/);
  if (!match || match[1] === "0000-00-00") return "";
  var d = new Date(match[1] + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === match[1] ? match[1] : "";
}

function approvedPosterRef(path){return typeof path==='string'&&(/^\/[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(path)||/^https:\/\/(?:assets\.fanart\.tv|static\.tvmaze\.com|artworks\.thetvdb\.com|(?:www\.)?thetvdb\.com)\/[A-Za-z0-9_./%~-]+\.(?:jpe?g|png|webp)$/i.test(path));}

function tmdbUrl(path){return /^https:\/\/(?:assets\.fanart\.tv|static\.tvmaze\.com|artworks\.thetvdb\.com|(?:www\.)?thetvdb\.com)\/[A-Za-z0-9_./%~-]+\.(?:jpe?g|png|webp)$/i.test(path||'')?path:(path?TMDB_BASE+path:'');}

function startupCacheRead(key, maxAge) {
  try {
    if (!Widget.storage || typeof Widget.storage.get !== "function") return null;
    var raw = Widget.storage.get(STARTUP_CACHE_PREFIX + key);
    var entry = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!entry || typeof entry.at !== "number" || Date.now() - entry.at < 0 ||
        Date.now() - entry.at >= maxAge * 1000) return null;
    return entry.value == null ? null : entry.value;
  } catch (e) { return null; }
}

function startupCacheWrite(key, value) {
  try {
    if (!Widget.storage || typeof Widget.storage.set !== "function") return;
    Widget.storage.set(STARTUP_CACHE_PREFIX + key, JSON.stringify({ at: Date.now(), value: value }));
  } catch (e) { /* Cache failure must never block normal loading. */ }
}

function appleValidRecord(r){
  var e=r&&r.titleEvidence;
  return !!(r&&r.titlePolicy===2&&r.dateCheck===1&&e&&((e.method==="visual-review"&&e.reviewed===true&&APPLE_VISUAL_PILOT[r.path]===e.title)|| (e.method==="user-visual"&&e.reviewed===true&&APPLE_USER_TITLE_REVIEW[r.path]===e.title)|| (Number(e.confidence)>=65&&Number(e.width)>=.025&&Number(e.letterHeight)>=.032&&Number(e.passes)>=1))&&r.titleCheck==="ocr-title"&&!APPLE_REJECTED_ARTWORK[r.path]&&approvedPosterRef(r.path)&&Number(r.width)>=APPLE_MIN_WIDTH&&Number(r.height)>=APPLE_MIN_HEIGHT&&Math.abs(r.width/r.height-16/9)<.08&&Number(r.detail)>=APPLE_MIN_DETAIL&&Number(r.fineDetail)>=APPLE_MIN_FINE_DETAIL&&Number(r.detailCoverage)>=APPLE_MIN_DETAIL_COVERAGE);
}

function appleMenuSafeRecord(record){
  return appleValidRecord(record)&&record.menuSafe===true&&Array.isArray(record.safeZone)&&record.qualityVersion===5&&record.safeZone.join(",")==="0.06,0.08,0.94,0.64";
}

function appleNativeRecord(r){
  return appleMenuSafeRecord(r)&&r.provider==="tmdb"&&/^[\/][A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(r.path);
}

function appleStrictSelection(record){
  if(!record)return null;
  var best=appleMenuSafeRecord(record.best)?record.best:null;
  var native=appleNativeRecord(record.native)?record.native:null;
  if(appleNativeRecord(best))native=best;
  if(!native)return null;
  return {best:best||native,native:native};
}

// Daily widget only: the original 4K files passed the same detail/date checks.
 // Explicit visual evidence handles logos that OCR could not transcribe.
var TODAY_REVIEWED_ART={"movie:1437511":{"path":"/9n56IMl989VFUCzdJHGE7oIn3Qi.jpg","provider":"tmdb","width":3840,"height":2160,"titleCheck":"ocr-title","titlePolicy":2,"titleEvidence":{"method":"visual-review","reviewed":true,"title":"How to Rob a Bank","source":"daily-top-shelf-visual-review-2026-12-11"},"menuSafe":true,"safeZone":[0.06,0.08,0.94,0.64],"qualityVersion":5,"dateCheck":1,"score":7.1585,"detail":1542.2,"fineDetail":3.4229,"detailCoverage":0.7647},"movie:1300968":{"path":"/oKqG3NkrUQ5nxBvidBasqt0eVce.jpg","provider":"tmdb","width":3840,"height":2160,"titleCheck":"ocr-title","titlePolicy":2,"titleEvidence":{"method":"visual-review","reviewed":true,"title":"The Hunger Games: Sunrise on the Reaping","source":"daily-top-shelf-visual-review-2026-12-11"},"menuSafe":true,"safeZone":[0.06,0.08,0.94,0.64],"qualityVersion":5,"dateCheck":1,"score":7.8091,"detail":1243.04,"fineDetail":4.1481,"detailCoverage":0.8636}};
Object.keys(TODAY_REVIEWED_ART).forEach(function(key){
  var art=TODAY_REVIEWED_ART[key];
  APPLE_VISUAL_PILOT[art.path]=art.titleEvidence.title;
});
// Placement test only. It never admits a title outside the live daily chart.
var TODAY_AVENGERS_PLACEMENT={"path":"/uttJRcb0wwlrH71w7PQNr8AktD2.jpg","provider":"tmdb","width":3840,"height":2160,"titleCheck":"ocr-title","titlePolicy":2,"titleEvidence":{"method":"visual-review","reviewed":true,"title":"Avengers: Doomsday","source":"avengers-placement-pilot-2026-12-11"},"menuSafe":true,"safeZone":[0.035,0.08,0.94,0.66],"qualityVersion":5,"dateCheck":1,"score":7.5608,"detail":859.49,"fineDetail":3.5884,"detailCoverage":0.9524};
APPLE_VISUAL_PILOT[TODAY_AVENGERS_PLACEMENT.path]=TODAY_AVENGERS_PLACEMENT.titleEvidence.title;
function todayPlacementTest(key,now){
  var p=TODAY_AVENGERS_PLACEMENT;
  if(key!=="movie:1003596"||now>=Date.parse("2026-12-19T04:00:00Z")||
     p.path!=="/uttJRcb0wwlrH71w7PQNr8AktD2.jpg"||p.provider!=="tmdb"||
     !p.menuSafe||p.qualityVersion!==5||p.safeZone.join(",")!=="0.035,0.08,0.94,0.66"||
     !appleValidRecord(p))return null;
  return {best:p,native:p};
}
function appleTitledItem(item,registry){
  var key=item.mediaType+":"+item.tmdbId;
  var choice=appleStrictSelection(registry&&registry.posters&&registry.posters[key]);
  if(!choice&&TODAY_REVIEWED_ART[key]){
    var reviewed=TODAY_REVIEWED_ART[key];
    choice=appleStrictSelection({best:reviewed,native:reviewed});
  }
  if(!choice)choice=todayPlacementTest(key,Date.now());
  if(!choice)return null;
  var chosen=choice.best,nativePath=choice.native.path,url=tmdbUrl(chosen.path);
  var out=Object.assign({},item);
  out.posterPath=nativePath;
  out.detailPoster=nativePath;
  out.coverUrl=url;
  out.cleanPosterPath=url;
  out.faceSafePosterPath=url;
  out.lockedPosterPath=url;
  out.backdropPath=nativePath;
  out.backdropPaths=[nativePath];
  out.nativePosterOnly=true;
  out.posterTitleCheck="ocr-title";
  out.posterTitlePolicy=2;
  out.posterProvider=chosen.provider;
  out.posterWidth=chosen.width;
  out.posterHeight=chosen.height;
  out.posterDetail=chosen.detail;
  ["titleLogoPath","titleLogoUrl","logoUrl","logoPath","titleLogoRawPath","titleLogoAlternates","titleLogoPinned","rexPosterOverride","cleanPosterAlternates","_appleNativeTitle","_appleLandscapeFallback"].forEach(function(k){delete out[k];});
  return out;
}


var COMPOSITE_BASE="https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/rex-trending-composites/";
var COMPOSITE_PILOT="https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/rex-titled-still-pilot-dec15/pilot/avengers-doomsday-4k-menu-safe-v2.jpg";
async function loadComposites(){
  try{
    var d=unwrap(await Widget.http.get(COMPOSITE_BASE+"trending_4k_composites.json",{headers:{Accept:"application/json"}}));
    if(d&&d.schemaVersion===1&&d.cards&&typeof d.cards==="object")return d.cards;
  }catch(e){}
  return {};
}
function titledStill(item,cards){
  var key=item.mediaType+":"+item.tmdbId,card=cards[key],url=null;
  if(card&&card.width===3840&&card.height===2160&&typeof card.file==="string"&&
      new RegExp("^trending-composites/"+key.replace(":","-")+"-[a-f0-9]{16}\\.jpg$").test(card.file))
    url=COMPOSITE_BASE+card.file;
  if(!url&&key==="movie:1003596")url=COMPOSITE_PILOT;
  if(!url)return null;
  return Object.assign({},item,{coverUrl:url,posterPath:url,detailPoster:url,
    backdropPath:url,backdropPaths:[url],cleanPosterPath:url,faceSafePosterPath:url,
    lockedPosterPath:url,nativePosterOnly:true,posterWidth:3840,posterHeight:2160,
    posterProvider:"rex-composite"});
}

function appleHQBackfill(rows,registry,cards){
  var out=[],seen=Object.create(null);
  for(var i=0;i<rows.length;i++){
    var row=rows[i],key=row.mediaType+":"+row.tmdbId;
    if(seen[key]||APPLE_EXCLUDED_TITLES[key])continue;
    seen[key]=true;
    var item=appleTitledItem(row,registry)||titledStill(row,cards);
    if(item)out.push(item);
  }
  // Every verified title is eligible immediately, even in a partial last page.
  return out;
}

function appleTitleDetails(data,kind){
  if(!data||typeof data!=="object")return {};
  var out={};
  var overview=typeof data.overview==="string"?data.overview.trim():"";
  if(overview){out.overview=overview;out.synopsis=overview;out.description=overview;}
  var genres=(Array.isArray(data.genres)?data.genres:[]).map(function(x){return x&&x.name;}).filter(Boolean);
  if(genres.length){out.genres=genres;out.genreTitle=genres.join(" / ");out.genreItems=data.genres.filter(function(g){return g&&g.id!=null&&g.name;}).map(function(g){return {id:String(g.id),title:String(g.name)};});}
  var rate=Number(data.vote_average),votes=Number(data.vote_count);
  if(Number.isFinite(rate)&&rate>0&&rate<=10&&votes>0){out.rating=rate;out.voteAverage=rate;out.voteCount=votes;out.tmdbRating=rate;}
  var runtime=kind==="movie"?Number(data.runtime):Number((data.episode_run_time||[])[0]);
  if(runtime>0){out.runtime=runtime;out.duration=runtime*60;out.durationText=(Math.floor(runtime/60)>0?Math.floor(runtime/60)+"h ":"")+(runtime%60)+"m";}
  var date=nativeReleaseDate(kind==="movie"?data.release_date:data.first_air_date);
  if(date){out.releaseDate=date;out.year=Number(date.slice(0,4));}
  var credits=data.credits||{};
  var cast=(Array.isArray(credits.cast)?credits.cast:[]).slice(0,6).map(function(x){return x&&x.name;}).filter(Boolean);
  if(cast.length){out.cast=cast;out.castTitle=cast.join(", ");}
  var creators=(kind==="tv"?(data.created_by||[]):(credits.crew||[]).filter(function(x){return x&&x.job==="Director";})).map(function(x){return x&&x.name;}).filter(Boolean);
  if(creators.length){if(kind==="tv")out.creators=creators;else out.directors=creators;out.directorTitle=creators.join(", ");}
  // Rex's published VideoItem schema consumes peoples, not cast/directors.
  var people=[],seen=Object.create(null);
  function addPerson(person,role){
    if(!person||person.id==null||!person.name)return;
    var key=String(person.id)+":"+role;
    if(seen[key])return;
    seen[key]=true;
    var p={id:String(person.id),title:String(person.name),role:role};
    if(tmdbPath(person.profile_path))p.avatar=tmdbUrl(person.profile_path);
    people.push(p);
  }
  (Array.isArray(credits.cast)?credits.cast:[]).slice(0,6).forEach(function(p){addPerson(p,"Actor");});
  (Array.isArray(credits.crew)?credits.crew:[]).filter(function(p){return p&&p.job==="Director";}).slice(0,3).forEach(function(p){addPerson(p,"Director");});
  if(kind==="tv")(Array.isArray(data.created_by)?data.created_by:[]).slice(0,3).forEach(function(p){addPerson(p,"Creator");});
  if(people.length)out.peoples=people;
  if(kind==="tv"){
    if(Number(data.number_of_seasons)>0)out.numberOfSeasons=Number(data.number_of_seasons);
    if(Number(data.number_of_episodes)>0)out.numberOfEpisodes=Number(data.number_of_episodes);
    var network=(data.networks||[])[0];if(network&&network.name){out.originalNetwork=network.name;if(network.logo_path)out.networkLogoPath=network.logo_path;}
  }
  var ratingRows=kind==="tv"?(data.content_ratings||{}).results:(data.release_dates||{}).results;
  if(Array.isArray(ratingRows)){
    var ca=ratingRows.find(function(x){return x&&x.iso_3166_1==="CA";});
    var us=ratingRows.find(function(x){return x&&x.iso_3166_1==="US";});
    var cert=function(row){if(!row)return "";if(kind==="tv")return row.rating||"";var found=(row.release_dates||[]).find(function(x){return x&&x.certification;});return found&&found.certification||"";};
    var certification=cert(ca)||cert(us);
    if(certification){out.certification=certification;out.contentRating=certification;out.certificationCountry=cert(ca)?"CA":"US";}
  }
  if(typeof data.status==="string"&&data.status)out.status=data.status;
  if(typeof data.original_language==="string"&&data.original_language)out.language=data.original_language;
  return out;
}

async function appleEnrichDetails(item){
  var key="apple-detail-rex-native-v2:"+item.mediaType+":"+item.tmdbId;
  var cached=startupCacheRead(key,86400);
  if(!cached){
    try{
      var detail=unwrap(await Widget.tmdb.get(item.mediaType+"/"+item.tmdbId,{params:{language:"en-US",append_to_response:item.mediaType==="movie"?"credits,release_dates":"credits,content_ratings"}}));
      if(detail&&Number(detail.id)===Number(item.tmdbId)){
        cached=appleTitleDetails(detail,item.mediaType);
        startupCacheWrite(key,cached);
      }
    }catch(e){cached=startupCacheRead(key,Infinity);}
  }
  var out=Object.assign({},item,cached||{});
  var synopsis=out.overview||out.synopsis||out.description;
  if(synopsis){out.overview=synopsis;out.synopsis=synopsis;out.description=synopsis;}
  if(!out.rating&&out.voteAverage>0&&out.voteCount>0){out.rating=out.voteAverage;out.tmdbRating=out.voteAverage;}
  if(!out.year&&out.releaseDate)out.year=Number(out.releaseDate.slice(0,4));
  return out;
}

async function appleEnrichGroup(items){
  var results=[];
  for(var i=0;i<items.length;i+=4){
    var batch=await Promise.all(items.slice(i,i+4).map(appleEnrichDetails));
    results=results.concat(batch);
  }
  return results;
}

function appleDisplayTitleKey(title){
  return String(title||"").normalize("NFKC").replace(/[‘’]/g,"'")
    .replace(/[“”]/g,'"').trim().replace(/\s+/g," ").toLowerCase();
}

async function appleNewestTitles(rows){
  var groups=Object.create(null),keep=new Set();
  rows.forEach(function(item){
    var key=appleDisplayTitleKey(item.title);
    if(!key||key==="untitled"){keep.add(item);return;}
    (groups[key]||(groups[key]=[])).push(item);
  });
  await Promise.all(Object.keys(groups).map(async function(key){
    var group=groups[key];
    if(group.length===1){keep.add(group[0]);return;}
    // Retained rows can be absent from today's charts. Resolve missing
    // release dates only for collisions to keep the normal carousel fast.
    var dates=await Promise.all(group.map(async function(item){
      var date=nativeReleaseDate(item.releaseDate);
      if(date)return date;
      try{return nativeReleaseDate((await appleEnrichDetails(item)).releaseDate);}
      catch(e){return "";}
    }));
    var winner=0;
    for(var i=1;i<group.length;i++)if(dates[i]>dates[winner])winner=i;
    if(dates[winner]&&!group[winner].releaseDate)group[winner].releaseDate=dates[winner];
    keep.add(group[winner]);
  }));
  // Keep the winner's existing position; a tie keeps the higher-ranked entry.
  return rows.filter(function(item){return keep.has(item);});
}

function appleRotationSharedRead(key){
  try{
    if(!Widget.sharedCache||typeof Widget.sharedCache.get!=="function")return null;
    var raw=Widget.sharedCache.get(APPLE_ROTATION_SHARED_NAMESPACE,key);
    return typeof raw==="string"?JSON.parse(raw):raw;
  }catch(e){return null;}
}

function appleRotationSharedWrite(key,state){
  try{
    if(Widget.sharedCache&&typeof Widget.sharedCache.set==="function")
      Widget.sharedCache.set(APPLE_ROTATION_SHARED_NAMESPACE,key,JSON.stringify(state));
  }catch(e){}
}

function appleNewestRotationState(now,states){
  return states.reduce(function(best,state){
    if(!state||!Array.isArray(state.shown)||!Array.isArray(state.current)||
      !Number.isFinite(state.at)||state.at>now)return best;
    return !best||state.at>best.at?state:best;
  },null);
}

var TODAY_SOURCE="https://raw.githubusercontent.com/Junior2237/rex-poster-test/refs/heads/main/";
var TODAY_RANK_LIMIT=22;
var TODAY_GROUP_SIZE=8;
var TODAY_ROTATION_MS=30000;
var todayMemory=null;

function todayLocalDate(value){
  var parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Moncton",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(value);
  var out={};
  parts.forEach(function(p){out[p.type]=p.value;});
  return out.year+"-"+out.month+"-"+out.day;
}
async function todayLiveChart(now){
  var rows=[],seen=new Set();
  // Use the combined TMDB daily chart in its own order. Limit the source
  // before applying the stricter Home Screen artwork rules.
  for(var page=1;page<=2&&rows.length<TODAY_RANK_LIMIT;page++){
    var data=unwrap(await Widget.tmdb.get("trending/all/day",{params:{language:"en-US",page:page}}));
    var list=Array.isArray(data)?data:data&&data.results;
    if(!Array.isArray(list)||(!list.length&&page===1))throw Error("Invalid combined daily Trending response");
    for(var i=0;i<list.length&&rows.length<TODAY_RANK_LIMIT;i++){
      var row=list[i],kind=row&&row.media_type,id=positiveId(row&&row.id),key=kind+":"+id;
      if((kind!=="movie"&&kind!=="tv")||!id||seen.has(key))continue;
      seen.add(key);
      var rank=rows.length+1;
      rows.push({id:id,tmdbId:id,type:"tmdb",mediaType:kind,title:(row.title||row.name||"Untitled"),
        releaseDate:nativeReleaseDate(row.release_date||row.first_air_date),sourceChart:"trending-all-day",
        sourceChartRank:rank,rank:rank,position:rank});
    }
    if(!list.length||Number(data&&data.total_pages)===page)break;
  }
  return rows.length?{generatedAt:new Date(now).toISOString(),rows:rows}:null;
}

async function todayFetchChart(now){
  var key="combined-live-daily-chart",cached=startupCacheRead(key,Infinity);
  var at=Date.parse(cached&&cached.generatedAt);
  var sameDay=Array.isArray(cached&&cached.rows)&&Number.isFinite(at)&&at<=now&&todayLocalDate(at)===todayLocalDate(now);
  if(sameDay&&now-at<300000)return cached;
  try{
    var live=await todayLiveChart(now);
    if(live){startupCacheWrite(key,live);return live;}
  }catch(e){}
  // A previous day or a separately ranked/Popular list is not a substitute.
  return sameDay?cached:null;
}

async function todayPublished(now){
  var key="daily-artwork-manifest-v1",cached=startupCacheRead(key,300);
  function valid(data){
    var at=Date.parse(data&&data.generatedAt);
    return data&&data.schemaVersion===1&&data.qualityVersion===5&&data.titlePolicy===2&&
      Number.isFinite(at)&&at<=now+60000&&todayLocalDate(at)===todayLocalDate(now)&&
      Array.isArray(data.chart)&&data.chart.length>0&&data.chart.length<=TODAY_RANK_LIMIT&&
      new Set(data.chart.map(function(r){return r&&r.key;})).size===data.chart.length&&
      data.chart.every(function(r,i){return r&&/^(movie|tv):[1-9][0-9]*$/.test(r.key)&&r.rank===i+1&&typeof r.title==="string";})&&
      data.posters&&typeof data.posters==="object"&&!Array.isArray(data.posters);
  }
  if(valid(cached))return cached;
  try{
    var data=unwrap(await Widget.http.get(TODAY_SOURCE+"apple_tv_today_trending_artwork.json",{headers:{Accept:"application/json"}}));
    if(valid(data)){startupCacheWrite(key,data);return data;}
  }catch(e){}
  var prior=startupCacheRead(key,Infinity);
  return valid(prior)?prior:null;
}

function todayPublishedChart(manifest){
  if(!manifest)return null;
  return {generatedAt:manifest.generatedAt,rows:manifest.chart.map(function(row){
    var parts=row.key.split(":"),id=positiveId(parts[1]);
    return {id:id,tmdbId:id,type:"tmdb",mediaType:parts[0],title:row.title,
      releaseDate:nativeReleaseDate(row.releaseDate),sourceChart:"trending-all-day",
      sourceChartRank:row.rank,rank:row.rank,position:row.rank};
  })};
}

async function todayFetchArtwork(){
  var key="verified-artwork",cached=startupCacheRead(key,300);
  if(cached&&cached.posters)return cached;
  try{
    var data=unwrap(await Widget.http.get(TODAY_SOURCE+"apple_tv_ultra_landscapes.json",{headers:{Accept:"application/json"}}));
    if(data&&data.schemaVersion===1&&data.qualityVersion===5&&data.titlePolicy===2&&data.posters){
      var verified={posters:Object.create(null)};
      Object.keys(data.posters).forEach(function(k){
        var rec=k==="movie:238"?{best:APPLE_GODFATHER_LOCK,native:APPLE_GODFATHER_LOCK}:data.posters[k];
        var selected=appleStrictSelection(rec);
        if(selected)verified.posters[k]=selected;
      });
      if(Object.keys(verified.posters).length){
        startupCacheWrite(key,verified);
        return verified;
      }
    }
  }catch(e){}
  return startupCacheRead(key,Infinity)||{posters:{}};
}

function todayRotation(rows,now,previous,day){
  var byKey=new Map(rows.map(function(row){return [row.mediaType+":"+row.tmdbId,row];}));
  var prior=previous&&previous.day===day?previous:null;
  var shown=new Set(prior?prior.shown.filter(function(k){return byKey.has(k);}):[]);
  var current=prior?prior.current.filter(function(k){return byKey.has(k);}):[];
  var roster=Array.from(byKey.keys());
  function result(keys,at){return {items:keys.map(function(k){return byKey.get(k);}),
    state:{day:day,at:at,current:keys,shown:Array.from(shown)}};}
  // If the whole eligible list fits, send it in one group. Do not let a
  // cached two-item group hide artwork that has since qualified.
  if(roster.length<=TODAY_GROUP_SIZE){
    roster.forEach(function(key){shown.add(key);});
    return result(roster,now);
  }
  if(current.length&&now-prior.at<TODAY_ROTATION_MS){
    var additions=roster.filter(function(key){return !shown.has(key);})
      .slice(0,TODAY_GROUP_SIZE-current.length);
    additions.forEach(function(key){shown.add(key);});
    return result(current.concat(additions),prior.at);
  }
  if(roster.every(function(k){return shown.has(k);}))shown.clear();
  var next=roster.filter(function(k){return !shown.has(k);}).slice(0,TODAY_GROUP_SIZE);
  next.forEach(function(k){shown.add(k);});
  return result(next,now);
}

async function loadAppleTVTodayTrending(){
  var now=Date.now(),results=await Promise.all([todayPublished(now),loadComposites()]),publication=results[0],composites=results[1];
  // Use the chart and 4K approvals from the same scan. A separate Rex/TMDB
  // cache may have a different chart order or membership for a few minutes.
  var publishedChart=todayPublishedChart(publication);
  var chart=publishedChart&&now-Date.parse(publishedChart.generatedAt)<90*60000
    ? publishedChart : (await todayFetchChart(now))||publishedChart;
  if(!chart)return [];
  var registry={posters:publication?publication.posters:{}};
  // If TMDB moves a title before the scheduled scan, try existing verified
  // artwork for that title. A completed publication avoids the large catalog.
  var scheduled=new Set(publication?publication.chart.map(function(r){return r.key;}):[]);
  if(!publication||chart.rows.some(function(r){return !scheduled.has(r.mediaType+":"+r.tmdbId);})){
    var shared=await todayFetchArtwork();
    registry={posters:Object.assign({},shared.posters,registry.posters)};
  }
  var rows=await appleNewestTitles(appleHQBackfill(chart.rows,registry,composites));
  if(!rows.length)return [];
  var key="daily-cursor-v3";
  var previous=appleNewestRotationState(now,[appleRotationSharedRead(key),todayMemory,startupCacheRead(key,Infinity)]);
  var next=todayRotation(rows,now,previous,todayLocalDate(now));
  todayMemory=next.state;
  appleRotationSharedWrite(key,next.state);
  startupCacheWrite(key,next.state);
  return appleEnrichGroup(next.items);
}
