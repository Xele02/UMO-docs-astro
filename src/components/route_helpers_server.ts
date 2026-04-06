
// import { deepMergeCopy } from "./helpers_client";
// import type { PageDataEmpty, PageDataSpecInner } from "./pagedatabuilder/helpers_client";
// import { PageDataBuilderT } from "./pagedatabuilder/helpers_server";
// import { type SlugPageDataMap, type SlugTypes } from "./route_helpers_client";

// type TempTest = SlugPageDataMap["costume"]
//type TempTest2 = SlugPageDataMap["items"]
// type tst2 = SlugSpecTypes<SlugSpecT["costume"]>
// type tst3 = SlugSpecTypesName<"costume">
// type tst4 = ResolveSlug<"costume">
//type tst5 = ResolveSlug<"items">

// async function applySpec<T extends PageDataEmpty, U extends PageDataSpecInner, V extends SlugTypes>(builder: PageDataBuilderT<T>, spec:U, _type:V):Promise<PageDataBuilderT<SlugPageDataMap[V]>>
// {
//   let current = builder;

//   for (const [key, value] of Object.entries(spec) as [keyof PageDataSpecInner, any][]) {
//     switch (key) {
//       case "database":
//         current = await current.addDatabaseData(value);
//         break;

//       case "fb":
//         current = await current.addFbData(value);
//         break;

//       case "language":
//         current = await current.addLanguageData(value);
//         break;

//       //case "slug":
//         /*(value as SlugTypes[]).forEach(async c => {
//             current = await current.addSlugData(c);
//         })*/
//       //  break;
//       case "flag":break

//       default:
//         throw new Error(`Unknown builder key: ${key}`);
//     }
//   }

//   return current as PageDataBuilderT<SlugPageDataMap[V]>;
// }

/*function mergeSlug(to_merge:PageDataSpecInner, prev:PageDataSpecInner = {}):PageDataSpecInner
{
    const {slug, ...res} = to_merge;
    let current = deepMergeCopy(prev, res);
    if(slug)
    {
        for(let slug_to_merge of slug)
        {
            current = mergeSlug(JSON.parse(JSON.stringify(slugSpec[slug_to_merge])), current);
        }
    }
    return current;
}*/

/*export async function fillSlugPageData<T extends PageDataEmpty, K extends keyof SlugPageDataMap>(pageData:T, type:K)
{
  return await applySpec(new PageDataBuilderT<T>(pageData), mergeSlug(slugSpec[type]), type);
}*/

/*export async function fillSlugPageData(pageDataBuilder:PageDataBuilder, type:SlugTypes | "items"):Promise<void>
{
    switch(type)
    {
        case "diva":
            await pageDataBuilder.addLanguageData({"master":["en"]});
            break;
        case "costume":
            await pageDataBuilder.addSlugData("diva");
            await pageDataBuilder.addDatabaseData(["costume"]);
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "valkyrie":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "music":
        case "free-music":
            await pageDataBuilder.addDatabaseData(["music"]);
            await pageDataBuilder.addLanguageData({"music_text":["jp"]});
            break;
        case "sns_chara":
            await pageDataBuilder.addLanguageData(["snsDb_text"]);
            break;
        case "sns_room":
            await pageDataBuilder.addDatabaseData(["sns"]);
            break;
        case "sns_talk":
            await pageDataBuilder.addDatabaseData(["sns"]);
            await pageDataBuilder.addLanguageData(["master"]);
            break;
        case "adventure":
            break;
        case "version":
            await pageDataBuilder.addFbData(["version"]);
            break;
        case "ar-events":
            break;
        case "title-bg":
            break;
        case "event-score":
            await pageDataBuilder.addDatabaseData(["event_scores"]);
            break;
        case "event-collection":
            await pageDataBuilder.addDatabaseData(["event_collections"]);
            break;
        case "emblem":
            await pageDataBuilder.addDatabaseData(["emblem"]);
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "login-bonus":
            await pageDataBuilder.addDatabaseData(["login_bonuses"]);
            await pageDataBuilder.addLanguageData({"string_literals":["jp"]})
            break;
        case "tips":
            await pageDataBuilder.addDatabaseData(["tips"]);
            break;
        case "episode":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;

        // Items
        case "gachaticket":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "growitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "vcitem":
            //await pageDataBuilder.addLanguageData({"master":["jp"]})
            await pageDataBuilder.addDatabaseData(["vc_item"]);
            break;
        case "ucitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "compo":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "energyitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "spitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]})
            break;
        case "scene":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "medal":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "eventitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "eventticket":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "episodeitem":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            break;
        case "items":
            await pageDataBuilder.addLanguageData({"master":["jp"]});
            await pageDataBuilder.addDatabaseData(["vc_item", "scene"]);
            break;
    }
}*/
