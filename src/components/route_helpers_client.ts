import { getCostumeInfo, pageDataGetCostumeInfoSpec } from "./costume/helpers_client";
import { getStringValue } from "./helpers_client";
import { reportError } from "./PageContext";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "./pagedatabuilder/helpers_client";

function formatSlug(slug:string):string
{
    return slug.replaceAll(" ", "-").replaceAll("#", "").replaceAll("/", "").replaceAll("?", "")
        .replaceAll("[", "").replaceAll("]", "").replaceAll("%", "").toLowerCase()
}

export const slugTypes = ["diva","costume","valkyrie","music","sns_chara","sns_room","sns_talk","scene","adventure","version"
    , "ar-events" , "title-bg" , "event-score" , "free-music" , "emblem" , "login-bonus" , "growitem" , "vcitem"
    , "ucitem" , "compo" , "energyitem", "raiditem" , "spitem" , "tips" , "gacha" , "gachaticket" , "episode" , "event-weekday"
     , "event-collection" , "medal", "eventitem", "eventticket", "episodeitem", "items", "event-quest", "event-battle"
     , "event-mission", "eventgachaticket", "event-sp", "event-april-fool", "event-box-gacha", "event-present-campaign"
     , "mvticket", "presentitem", "event-raid", "event-raid-lobby"] as const;
export type SlugTypes = typeof slugTypes[number];

type SlugIdByType<T extends SlugTypes> = 
    T extends "adventure"? string :
    number;

// type NormalizeAdd<V> = 
//   V extends readonly (infer U)[] ? {[K in (U & Banks)]:[Languages]} :
//   V extends object ? V : 
//   never

// type AddedLanguage<V> = V extends Record<infer C, infer L>
//   ? C extends Banks
//     ? L extends readonly Languages[]
//       ? { [K in C]: { [D in L[number]]: LanguageText } }
//       : never
//     : never
//   : never;


//export type SlugSpecT = typeof slugSpec

// type MergeLanguage<A, B> =
//   A extends Record<infer K, readonly any[]>
//     ? B extends Record<K, readonly any[]>
//       ? {
//           [P in K]:
//             readonly (A[P][number] | B[P][number])[]
//         }
//       : A & B
//     : A & B;

// type MergeSpec<A, B> = {
//   [K in keyof A | keyof B]:
//     K extends "language"
//       ? K extends keyof A
//         ? K extends keyof B
//           ? MergeLanguage<A[K], B[K]>
//           : A[K]
//         : K extends keyof B
//           ? B[K]
//           : never
//       : K extends keyof B
//         ? K extends keyof A
//           ? A[K] & B[K]
//           : B[K]
//         : K extends keyof A
//           ? A[K]
//           : never;
// };

/*export type ResolveSlug<S extends keyof SlugSpecT> =
  SlugSpecT[S] extends { slug: readonly (keyof SlugSpecT)[] }
    ? MergeSpec<
        Omit<SlugSpecT[S], "slug">,
        MergeSlugArray<SlugSpecT[S]["slug"]>
      >
    : SlugSpecT[S];*/

/*type MergeSlugArray<T extends readonly (keyof SlugSpecT)[]> =
  T extends readonly [infer H, ...infer R]
    ? H extends keyof SlugSpecT
      ? R extends readonly (keyof SlugSpecT)[]
        ? MergeSpec<ResolveSlug<H>, MergeSlugArray<R>>
        : ResolveSlug<H>
      : {}
    : {};*/

// type SlugTyped<T, V> = 
//   T extends "language" ? AddedLanguage<NormalizeAdd<V>> :
//   T extends "database" ? V extends readonly DatabaseEntriesAll[] ? DatabasesContainerT<V> : never :
//   T extends "fb" ? V extends readonly FbEntries[] ? FbContainerT<V> : never :
//   T extends "flag" ? V extends string[] ? { [K in V[number]]:true} : never :
//   never


// list pageData entrie for a type
//type SlugSpecTypes<T> = {
//  [K in keyof T]:SlugTyped<K, T[K]>
//}
//type SlugSpecTypesName<T extends keyof SlugSpecBuilder> = SlugSpecTypes<ResolveSlug<T>>

// list type by slug name
export type SlugPageDataMap = {
  [K in keyof SlugSpecBuilder]:PageDataSpecBuilderInfer<SlugSpecBuilder[K]>
}

/*type SlugSpec = {
  [k in SlugTypes]:PageDataSpecInner
}*/

type SlugFilters = {
  [k in SlugTypes]:PageDataSpecBuilder
}

//const costumeSlugInter = costumeSlugBuilder.build();

/*export const slugSpec = {
  diva:{
    language:{"master":["en"]}
  },
  costume:{...costumeSlugInter, slug:["diva"]}, /*{
    database:["costume"],
    language:{"master":["jp"]},
    slug:["diva"],
  },* /
  valkyrie:{
    language:{"master":["jp"]},
  },
  music:{
    database:["music"],
    language:{"music_text":["jp"]},
  },
  "free-music":{
    database:["music"],
    language:{"music_text":["jp"]},
  },
  sns_chara:{
    language:{"snsDb_text":["jp"]},
  },
  sns_room:{
    database:["sns"],
  },
  sns_talk:{
    database:["sns"],
    language:{"master":["jp"]},
  },
  adventure:{},
  version:{
    fb:["version"],
  },
  "ar-events":{
    database:["ar_event"]
  },
  "title-bg":{},
  "event-score":{
    database:["event_scores"],
  },
  "event-collection":{
    database:["event_collections"],
  },
  emblem:{
    database:["emblem"],
    language:{"master":["jp"]},
  },
  "login-bonus":{
    database:["login_bonuses"],
    language:{"string_literals":["jp"] }
  },
  tips:{
    database:["tips"],
  },
  episode:{
    language:{"master":["jp"]},
  },
  gacha:{},
  "event-weekday":{},

  // Items
  items:{
    slug:["gachaticket", "growitem", "vcitem", "ucitem", "compo", "energyitem", 
        "spitem", "scene", "medal", "eventitem", "eventticket", "episodeitem"
    ]
  },
  gachaticket:{
    language:{"master":["jp"]},
  },
  growitem:{
    language:{"master":["jp"]},
  },
  vcitem:{
    database:["vc_item"],
  },
  ucitem:{
    language:{"master":["jp"]},
  },
  compo:{
    language:{"master":["jp"]},
  },
  energyitem:{
    language:{"master":["jp"]},
  },
  spitem:{
    language:{"master":["jp"]},
  },
  scene:{
    language:{"master":["jp"]},
  },
  medal:{
    language:{"master":["jp"]},
  },
  eventitem:{
    language:{"master":["jp"]},
  },
  eventticket:{
    language:{"master":["jp"]},
  },
  episodeitem:{
    language:{"master":["jp"]},
  },
  "event-quest":{
    database:["event_quests"]
  }
} as const satisfies SlugSpec;
deepFreeze(slugSpec);*/

const divaSlugBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["en"]})
    .addArrayFilter("language.master.en", (_:any, k:string) => k.startsWith("diva_") && !k.startsWith("diva_s_"));
const costumeSlugBuilder = new PageDataSpecBuilder()
    .addLanguage({master:["jp"]})
    .addArrayFilter("language.master.jp", (_:any, k:string) => k.startsWith("cos_"))
    .addBuilder(divaSlugBuilder)
    .addBuilder(pageDataGetCostumeInfoSpec);
const gachaticketBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("vc_gt_"));
const growitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("gn_"));
const vcitemBuilder = new PageDataSpecBuilder()
    .addDatabaseDeepPick("vc_item", "CDENCMNHNGA[].PPFNGGCBJKC")
    .addDatabaseDeepPick("vc_item", "CDENCMNHNGA[].OPFGFINHFCE")
const ucitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v == "vc_0003");
const compoBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("cmp_nm_"));
const energyitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("eng_nm_"));
const raiditemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("rd_i_nm_"));
const spitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("spitm_nm_"));
const sceneBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("sn_"));
const medalBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("mdl_nm_"));
const eventitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("evn_"));
const eventticketBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("et_nm_"));
const eventgachaticketBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("egt_nm_"));
const episodeitemBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("ep_nm_"));
const mvticketBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("mvtk_nm_"));
const presentticketBuilder = new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("itp_nm_"));

const snsRoomSlugBuilder = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "NPKPBDIDBBG[].MALFHCHNEFN")
    .addDatabaseDeepPick("sns", "NPKPBDIDBBG[].OPFGFINHFCE")

export const slugSpecBuilder = {
  diva:divaSlugBuilder,
  costume:costumeSlugBuilder,
  valkyrie:new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("vn_")),
  music:new PageDataSpecBuilder()
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].DLAEJOBELBH")
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].KNMGEEFGDNI")
    .addLanguage({"music_text":["jp"]})
    .addArrayFilter("language.music_text.jp", (_:any, v:string) => v.startsWith("musicName_") && v.endsWith("_musicname")),
  "free-music":new PageDataSpecBuilder()
    .addDatabaseDeepPick("music", "GEAANLPDJBP[].GHBPLHBNMBK")
    .addDatabaseDeepPick("music", "GEAANLPDJBP[].DLAEJOBELBH")
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].DLAEJOBELBH")
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].KNMGEEFGDNI")
    .addLanguage({"music_text":["jp"]})
    .addArrayFilter("language.music_text.jp", (_:any, v:string) => v.startsWith("musicName_") && v.endsWith("_musicname")),
  sns_chara:new PageDataSpecBuilder()
    .addLanguage({"snsDb_text":["jp"]})
    .addArrayFilter("language.snsDb_text.jp", (_:any, v:string) => v.startsWith("chara_name_") && v.endsWith("_txt")),
  sns_room:snsRoomSlugBuilder,
  sns_talk:new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "CDENCMNHNGA[].AIPLIEMLHGC")
    .addDatabaseDeepPick("sns", "CDENCMNHNGA[].MALFHCHNEFN")
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("sns_nm_"))
    .addBuilder(snsRoomSlugBuilder),
  adventure:new PageDataSpecBuilder(),
  version:new PageDataSpecBuilder()
    .addFbDeepPick("version", "MFLNKKKEGJH[].OFMGALJGDAO")
    .addFbDeepPick("version", "MFLNKKKEGJH[].IIDCFMHCPLJ"),
  "ar-events":new PageDataSpecBuilder()
    .addDatabaseDeepPick("ar_event", "m_eventList[].no")
    .addDatabaseDeepPick("ar_event", "m_eventList[].eventName"),
  "title-bg":new PageDataSpecBuilder(),
  "event-score":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_scores", "[].settings.id")
    .addDatabaseDeepPick("event_scores", "[].settings.name"),
  "event-collection":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_collections", "[].settings.id")
    .addDatabaseDeepPick("event_collections", "[].settings.name"),
  emblem:new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("em_nm_")),
  "login-bonus":new PageDataSpecBuilder()
    .addDatabaseDeepPick("login_bonuses", "[].id")
    .addDatabaseDeepPick("login_bonuses", "[].name")
    .addLanguage({"string_literals":["jp"]}),
    // TODO filter
  tips:new PageDataSpecBuilder()
    .addDatabaseDeepPick("tips", "CDENCMNHNGA[].PPFNGGCBJKC")
    .addDatabaseDeepPick("tips", "CDENCMNHNGA[].ADCMNODJBGJ"),
  episode:new PageDataSpecBuilder()
    .addLanguage({"master":["jp"]})
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("ep_nm_")),
  gacha:new PageDataSpecBuilder(),
  "event-weekday":new PageDataSpecBuilder(),
  "event-quest":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_quests", "[].settings.id")
    .addDatabaseDeepPick("event_quests", "[].settings.name"),
  "event-battle":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_battles", "[].settings.id")
    .addDatabaseDeepPick("event_battles", "[].settings.name"),
  "event-mission":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_missions", "[].settings.id")
    .addDatabaseDeepPick("event_missions", "[].settings.name"),
  "event-sp":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_sps", "[].settings.id")
    .addDatabaseDeepPick("event_sps", "[].settings.name"),
  "event-april-fool":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_april_fools", "[].settings.id")
    .addDatabaseDeepPick("event_april_fools", "[].settings.name"),
  "event-box-gacha":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_box_gachas", "[].settings.id")
    .addDatabaseDeepPick("event_box_gachas", "[].settings.name"),
  "event-present-campaign":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_present_campaigns", "[].settings.id")
    .addDatabaseDeepPick("event_present_campaigns", "[].settings.name"),
  "event-raid":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_raids", "[].settings.id")
    .addDatabaseDeepPick("event_raids", "[].settings.name"),
  "event-raid-lobby":new PageDataSpecBuilder()
    .addDatabaseDeepPick("event_raid_lobbys", "[].settings.id")
    .addDatabaseDeepPick("event_raid_lobbys", "[].settings.name"),

  // Items
  items:new PageDataSpecBuilder().addBuilder(gachaticketBuilder)
    .addBuilder(growitemBuilder)
    .addBuilder(vcitemBuilder)
    .addBuilder(ucitemBuilder)
    .addBuilder(compoBuilder)
    .addBuilder(energyitemBuilder)
    .addBuilder(raiditemBuilder)
    .addBuilder(spitemBuilder)
    .addBuilder(sceneBuilder)
    .addBuilder(medalBuilder)
    .addBuilder(eventitemBuilder)
    .addBuilder(eventticketBuilder)
    .addBuilder(eventgachaticketBuilder)
    .addBuilder(episodeitemBuilder)
    .addBuilder(mvticketBuilder)
    .addBuilder(presentticketBuilder),
  gachaticket:gachaticketBuilder,
  growitem:growitemBuilder,
  vcitem:vcitemBuilder,
  ucitem:ucitemBuilder,
  compo:compoBuilder,
  energyitem:energyitemBuilder,
  raiditem:raiditemBuilder,
  spitem:spitemBuilder,
  scene:sceneBuilder,
  medal:medalBuilder,
  eventitem:eventitemBuilder,
  eventticket:eventticketBuilder,
  eventgachaticket:eventgachaticketBuilder,
  episodeitem:episodeitemBuilder,
  mvticket:mvticketBuilder,
  presentitem:presentticketBuilder,
} as const satisfies SlugFilters
export type SlugSpecBuilder = typeof slugSpecBuilder


export function removeHtmlTags(txt:string):string
{
    return txt.replaceAll(/<size[^>]*>/g, "").replaceAll(/<\/size>/g, "");
}

/*type PageDataBySlugId<T extends SlugTypes> = 
    T extends "diva" ? PageDataSlugDiva :
    PageData*/
// type PageDataBySlugId = 
//     | [type:"diva", id:number, pageData:PageDataSlugDiva] 
//     | [type:"costume", id:number, pageData:PageDataLanguageMasterEn & PageDataLanguageMasterJp] 
//     | [type:"adventure", id:string, pageData:PageData] 
//     | [type:Exclude<SlugTypes, "diva"|"adventure"|"costume">, id:number, pageData:PageData] 
//     | never
type SlugCall = {
  [K in SlugTypes]: {
    type: K;
    id: SlugIdByType<K>;
    pageData: SlugPageDataMap[K];
  }
}[SlugTypes];

export function getSlugParamT<T extends SlugCall>(args:T):string
{
    const {type, id, pageData} = args;
    switch(type)
    {
        case "diva":
        {
            const texts = pageData.language.master.en;
            const param = formatSlug(texts["diva_"+id.toString().padStart(2, '0')] || id.toString());
            return param;
        }
        case "costume":
        {
            const cosInfo = getCostumeInfo({id:id}, pageData)
            if(cosInfo === null)
                return "";
            const texts = pageData.language.master.jp;
            const param = formatSlug(texts["cos_"+id.toString().padStart(4, '0')] || id.toString());
            return (getSlugParam("diva", cosInfo.divaId, pageData))+"/costume/"+param;
        }
        case "valkyrie":
        {
            const texts = pageData.language.master.jp;
            const param = formatSlug(texts["vn_"+id.toString().padStart(4, '0')] || id.toString());
            return param;
        }
        case "music":
        {
            const texts = pageData.language.music_text.jp;
            const music_db = pageData.database.music;
            const idx = music_db.EPMMNEFADAP.findIndex(c => c.DLAEJOBELBH == id);
            if(idx < 0)
                return "";
            const txt_id = music_db.EPMMNEFADAP[idx].KNMGEEFGDNI;
            const param = formatSlug(id.toString()+"-"+texts["musicName_"+txt_id.toString().padStart(4, '0')+"_musicname"] || id.toString());
            return param;
        }
        case "free-music":
        {
            const musicIdx = pageData.database.music.GEAANLPDJBP.findIndex(c => c.GHBPLHBNMBK == id)
            if(musicIdx < 0)
                return "";
            const musicId = pageData.database.music.GEAANLPDJBP[musicIdx].DLAEJOBELBH;
            const texts = pageData.language.music_text.jp;
            const music_db = pageData.database.music;
            const musicIdx2 = music_db.EPMMNEFADAP.findIndex(c => c.DLAEJOBELBH == musicId)
            if(musicIdx2 < 0)
                return "";
            const txt_id = music_db.EPMMNEFADAP[musicIdx2].KNMGEEFGDNI;
            const param = formatSlug(id.toString()+"-"+texts["musicName_"+txt_id.toString().padStart(4, '0')+"_musicname"] || id.toString());
            return param;
        }
        case "sns_chara":
        {
            const texts = pageData.language.snsDb_text.jp;
            const param = formatSlug(texts["chara_name_"+(id - 1).toString().padStart(4, '0')+"_txt"] || id.toString());
            return param;
        }
        case "sns_room":
        {
          const roomIdx = pageData.database.sns.NPKPBDIDBBG.findIndex(c => c.MALFHCHNEFN == id) || 0;
            const param = formatSlug(removeHtmlTags(pageData.database.sns.NPKPBDIDBBG[roomIdx].OPFGFINHFCE || id.toString()));
            return param;
        }
        case "sns_talk":
        {
            const param = formatSlug(pageData.language.master.jp["sns_nm_"+id.toString().padStart(4, '0')] || "" || id.toString());
            const snsIdx = pageData.database.sns.CDENCMNHNGA.findIndex(c => c.AIPLIEMLHGC == id) || 0
            return getSlugParam("sns_room", pageData.database.sns.CDENCMNHNGA[snsIdx].MALFHCHNEFN, pageData) + "/" + param;
        }
        case "scene":
        {
            if(id == 0)
                return "";
            const param = formatSlug(id.toString()+"-"+pageData.language.master.jp["sn_"+id.toString().padStart(4, '0')] || "" || id.toString());
            return param;
        }
        case "version":
        {
            const v = pageData.fb.version.MFLNKKKEGJH.find(v => v.OFMGALJGDAO == id);
            return (v != null && formatSlug(v.OFMGALJGDAO+"-"+v.IIDCFMHCPLJ)) || id.toString()
        }
        case "ar-events":
        {
          const eventIdx = pageData.database.ar_event.m_eventList.findIndex(c => c.no == id) || 0;
            return formatSlug(pageData.database.ar_event.m_eventList[eventIdx].eventName || id.toString());
        }
        case "title-bg":
        {
            return id.toString();
        }
        case "event-score":
        {
            const ev = pageData.database.event_scores.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-collection":
        {
            const ev = pageData.database.event_collections.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-quest":
        {
            const ev = pageData.database.event_quests.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-battle":
        {
            const ev = pageData.database.event_battles.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-mission":
        {
            const ev = pageData.database.event_missions.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-april-fool":
        {
            const ev = pageData.database.event_april_fools.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-box-gacha":
        {
            const ev = pageData.database.event_box_gachas.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-present-campaign":
        {
            const ev = pageData.database.event_present_campaigns.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-raid":
        {
            const ev = pageData.database.event_raids.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-raid-lobby":
        {
            const ev = pageData.database.event_raid_lobbys.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "event-sp":
        {
            const ev = pageData.database.event_sps.find(c => c.settings.id == id);
            return (ev != null && formatSlug(ev.settings.id+"-"+ev.settings.name)) || id.toString();
        }
        case "emblem":
        {
            const name = pageData.language.master.jp["em_nm_"+id.toString().padStart(4, '0')]
            return formatSlug(id.toString()+"-"+name);
        }
        case "login-bonus":
        {
            const loginData = pageData.database.login_bonuses.find(c => c.id == id);
            const name = getStringValue(loginData?.name || "", pageData);
            return formatSlug(id.toString()+"-"+name);
        }
        case "growitem":
        {
            const name = pageData.language.master.jp["gn_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "ucitem":
        {
            const name = pageData.language.master.jp["vc_0003"];
            return formatSlug(id.toString()+"-"+name);
        }
        case "vcitem":
        {
          const vc_idx = pageData.database.vc_item.CDENCMNHNGA.findIndex(c => c.PPFNGGCBJKC == id) || 0;
            if(vc_idx == -1) return "";
            const name = pageData.database.vc_item.CDENCMNHNGA[vc_idx].OPFGFINHFCE;
            return formatSlug(id.toString()+"-"+name);
        }
        case "compo":
        {
            const name = pageData.language.master.jp["cmp_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "energyitem":
        {
            const name = pageData.language.master.jp["eng_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "raiditem":
        {
            const name = pageData.language.master.jp["rd_i_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "spitem":
        {
            const name = pageData.language.master.jp["spitm_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "medal":
        {
            const name = pageData.language.master.jp["mdl_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "tips":
        {
          const tipsIdx = pageData.database.tips.CDENCMNHNGA.findIndex(c => c.PPFNGGCBJKC == id) || 0;
            const name = pageData.database.tips.CDENCMNHNGA[tipsIdx].ADCMNODJBGJ || "";
            return formatSlug(id.toString()+"-"+name);
        }
        case "gacha":
        {
            return formatSlug(id.toString());
        }
        case "gachaticket":
        {
            const name = pageData.language.master.jp["vc_gt_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "episode":
        {
            const name = pageData.language.master.jp["ep_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "eventitem":
        {
            const name = pageData.language.master.jp["evn_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "eventticket":
        {
            const name = pageData.language.master.jp["et_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "eventgachaticket":
        {
            const name = pageData.language.master.jp["egt_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "episodeitem":
        {
            const name = pageData.language.master.jp["ep_i_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "mvticket":
        {
            const name = pageData.language.master.jp["mvtk_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "presentitem":
        {
            const name = pageData.language.master.jp["itp_nm_"+id.toString().padStart(4, '0')];
            return formatSlug(id.toString()+"-"+name);
        }
        case "event-weekday":
        {
            return formatSlug(id.toString());
        }
        case "adventure":
            return id;
        case "items":
            return "";
        default:
            reportError(`Slug param unknown for ${type}_${id}`);
            const _never: never = type;
            return _never;
    }
}
export function getSlugParam<T extends SlugTypes>(
  type: T,
  id: SlugIdByType<T>,
  pageData: SlugPageDataMap[T]
) {
  return getSlugParamT({
    type,
    id,
    pageData,
  } as SlugCall);
}

export function getUrl<T extends SlugTypes>(type:T, id:SlugIdByType<T>, pageData:SlugPageDataMap[T]):string
{
    switch(type)
    {
        case "diva":
            return "/documentation/game-information/divas/"+getSlugParam(type, id, pageData);
        case "costume":
            return "/documentation/game-information/divas/"+getSlugParam(type, id, pageData);
        case "valkyrie":
            return "/documentation/game-information/valkyries/"+getSlugParam(type, id, pageData);
        case "music":
            return "/documentation/game-information/musics/"+getSlugParam(type, id, pageData);
        case "free-music":
            return "/documentation/game-information/musics/free-musics/"+getSlugParam(type, id, pageData);
        case "sns_chara":
            return "/documentation/game-information/sns/characters/"+getSlugParam(type, id, pageData);
        case "sns_room":
        case "sns_talk":
            return "/documentation/game-information/sns/preview/"+getSlugParam(type, id, pageData);
        case "scene":
            return "/documentation/game-information/items/scenes/"+getSlugParam(type, id, pageData);
        case "adventure":
            return "/documentation/game-information/adventure/preview/"+getSlugParam(type, id, pageData);
        case "version":
            return "/documentation/game-information/game-versions/"+getSlugParam(type, id, pageData);
        case "ar-events":
            return "/documentation/game-information/ar-events/"+getSlugParam(type, id, pageData);
        case "title-bg":
            return "/documentation/game-information/title-bgs/"+getSlugParam(type, id, pageData);
        case "event-score":
            return "/documentation/game-information/events/score/"+getSlugParam(type, id, pageData);
        case "event-collection":
            return "/documentation/game-information/events/collection/"+getSlugParam(type, id, pageData);
        case "event-quest":
            return "/documentation/game-information/events/quest/"+getSlugParam(type, id, pageData);
        case "event-battle":
            return "/documentation/game-information/events/battle/"+getSlugParam(type, id, pageData);
        case "event-mission":
            return "/documentation/game-information/events/mission/"+getSlugParam(type, id, pageData);
        case "event-april-fool":
            return "/documentation/game-information/events/april-fool/"+getSlugParam(type, id, pageData);
        case "event-box-gacha":
            return "/documentation/game-information/events/box-gacha/"+getSlugParam(type, id, pageData);
        case "event-present-campaign":
            return "/documentation/game-information/events/present-campaign/"+getSlugParam(type, id, pageData);
        case "event-raid":
            return "/documentation/game-information/events/raid/"+getSlugParam(type, id, pageData);
        case "event-raid-lobby":
            return "/documentation/game-information/events/raid-lobby/"+getSlugParam(type, id, pageData);
        case "event-sp":
            return "/documentation/game-information/events/sp/"+getSlugParam(type, id, pageData);
        case "emblem":
            return "/documentation/game-information/items/emblems/"+getSlugParam(type, id, pageData);
        case "login-bonus":
            return "/documentation/game-information/login-bonus/"+getSlugParam(type, id, pageData);
        case "growitem":
            return "/documentation/game-information/items/growitems/"+getSlugParam(type, id, pageData);
        case "ucitem":
            return "/documentation/game-information/items/ucitems/"+getSlugParam(type, id, pageData);
        case "compo":
            return "/documentation/game-information/items/compos/"+getSlugParam(type, id, pageData);
        case "energyitem":
            return "/documentation/game-information/items/energyitems/"+getSlugParam(type, id, pageData);
        case "raiditem":
            return "/documentation/game-information/items/raiditems/"+getSlugParam(type, id, pageData);
        case "spitem":
            return "/documentation/game-information/items/spitems/"+getSlugParam(type, id, pageData);
        case "medal":
            return "/documentation/game-information/items/medals/"+getSlugParam(type, id, pageData);
        case "gachaticket":
            return "/documentation/game-information/items/gachatickets/"+getSlugParam(type, id, pageData);
        case "tips":
            return "/documentation/game-information/tips/"+getSlugParam(type, id, pageData);
        case "vcitem":
            if(id == 0)
                return "/documentation/game-information/items/vcitems/";
            return "/documentation/game-information/items/vcitems/"+getSlugParam(type, id, pageData);
        case "gacha":
            return "/documentation/game-information/gachas/"+getSlugParam(type, id, pageData);
        case "episode":
            return "/documentation/game-information/episodes/"+getSlugParam(type, id, pageData);
        case "event-weekday":
            return "/documentation/game-information/events/weelky/"+getSlugParam(type, id, pageData);
        case "eventitem":
            return "/documentation/game-information/items/eventitems/"+getSlugParam(type, id, pageData);
        case "eventticket":
            return "/documentation/game-information/items/eventtickets/"+getSlugParam(type, id, pageData);
        case "eventgachaticket":
            return "/documentation/game-information/items/eventgachatickets/"+getSlugParam(type, id, pageData);
        case "episodeitem":
            return "/documentation/game-information/items/episodeitems/"+getSlugParam(type, id, pageData);
        case "mvticket":
            return "/documentation/game-information/items/mvtickets/"+getSlugParam(type, id, pageData);
        case "presentitem":
            return "/documentation/game-information/items/presentitems/"+getSlugParam(type, id, pageData);
        case "items":
            return "";
        default:
            reportError(`Page url unknown for ${type}_${id}`);
            const _never: never = type;
            return _never;
    }
}
