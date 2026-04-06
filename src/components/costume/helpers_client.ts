import type { PageDataDatabaseDeepPick } from "@components/database/helpers_client";
import { reportError } from "@components/PageContext";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";


export interface CosWithId
{
    id:number,
    divaId?:number,
    divaCosId?:number,
}
export interface CosWithDiva
{
    id?:number,
    divaId:number,
    divaCosId:number,
}

export type CosInfoId = CosWithDiva | CosWithId

export type CosInfo = CosInfoId &
{
    color?:number
}

export type CosInfoPageData = PageDataDatabaseDeepPick<"adventure", "CDENCMNHNGA[].BPNKGDGBBFG">;

type CosInfoData<T extends PageDataGetCostumeInfo> = T["database"]["costume"]["CDENCMNHNGA"] extends (infer V)[] ? V : never

type CosInfoWithData<T extends PageDataGetCostumeInfo> = CosInfo &
{
    id:number,
    divaId:number,
    divaCosId:number,
    data:CosInfoData<T>
}
export const pageDataGetCostumeInfoSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("costume", "CDENCMNHNGA[].JPIDIENBGKH")
    .addDatabaseDeepPick("costume", "CDENCMNHNGA[].AHHJLDLAPAN")
    .addDatabaseDeepPick("costume", "CDENCMNHNGA[].DAJGPBLEEOB")
    .addFlag("GetCostumeInfo")
type PageDataGetCostumeInfo = PageDataSpecBuilderInfer<typeof pageDataGetCostumeInfoSpec>

export function getCostumeInfo<T extends PageDataGetCostumeInfo>(cosInfo:CosInfo,pageData:T):CosInfoWithData<T>
{
    const cosData = pageData.database.costume.CDENCMNHNGA.find((c) => {
        if(cosInfo.id) 
            return c.JPIDIENBGKH == cosInfo.id;
        return c.AHHJLDLAPAN == cosInfo.divaId && c.DAJGPBLEEOB == cosInfo.divaCosId;
    });
    if(!cosData)
    {
        if(!pageData.database.costume.CDENCMNHNGA)
            throw new Error('Missing data.database.costume.CDENCMNHNGA');
        else if(cosInfo.id)
            throw new Error('Missing data.database.costume.CDENCMNHNGA.'+cosInfo.id);
        else
            throw new Error('Missing costume in database for diva '+cosInfo.divaId+' and prism '+cosInfo.divaCosId);
    }
    return {
        id:cosData.JPIDIENBGKH, 
        divaId: cosData.AHHJLDLAPAN, 
        divaCosId:cosData.DAJGPBLEEOB,
        data:cosData as CosInfoData<T> // Force remove the warning, everything is ok
    }
}

export const pageDataCostumeHasColorSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataGetCostumeInfoSpec)
    .addDatabaseDeepPick("costume", "CDENCMNHNGA[].BJGNGNPHCBA[].INDDJNMPONH")
    .addFlag("CostumeHasColor");
export type PageDataCostumeHasColor = PageDataSpecBuilderInfer<typeof pageDataCostumeHasColorSpec>//DeepMerge<PageDataGetCostumeInfo, PageDataDatabaseDeepPick<"costume", "CDENCMNHNGA[].BJGNGNPHCBA[].INDDJNMPONH">>
export function costumeHasColor(cosInfo:CosInfo, pageData:PageDataCostumeHasColor):boolean
{
    const cosData = getCostumeInfo(cosInfo, pageData);
    if(!cosData)
        return false;
    return cosData.data.BJGNGNPHCBA.find(d => d.INDDJNMPONH == 4) != null || false;
}

export const pageDataGetCostumeNameSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataGetCostumeInfoSpec)
    .addLanguage({master:["en", "jp"]})
    .addFlag("GetCostumeName");
export type PageDataGetCostumeName = PageDataSpecBuilderInfer<typeof pageDataGetCostumeNameSpec>//DeepMergeArray<[PageDataGetCostumeInfo, PageDataLanguage<{master:["en", "jp"]}>, PageDataFlag<"GetCostumeName">]>
/*export const pageDataGetCostumeName = mergeSpec(pageDataGetCostumeInfo, {
    language:{master:["en", "jp"]},
    flag:["GetCostumeName"]
} as const satisfies PageDataSpecInner)*/
export function getCostumeName(cosInfo:CosInfo, pageData:PageDataGetCostumeName):string
{
    var costumeInfo = getCostumeInfo(cosInfo, pageData);
    if(!costumeInfo)
    {
        reportError('Missing costume info for '+cosInfo.id);
        return "";
    }
    const id = costumeInfo.id?.toString().padStart(4, '0');
    const idStr = cosInfo.color ? "cos_"+id+"_01" : "cos_"+id;
    const costumeName = pageData.language.master.en[idStr];
    if(!costumeName || costumeName == "")
        return pageData.language.master.jp[idStr] || "";
    return costumeName;
}
