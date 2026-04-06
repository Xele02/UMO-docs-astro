import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataGetMusicNameSpec = new PageDataSpecBuilder()
    .addLanguage({music_text:["jp"]})
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].KNMGEEFGDNI")
    .addFlag("GetMusicName")
type PageDataGetMusicName = PageDataSpecBuilderInfer<typeof pageDataGetMusicNameSpec>

export function getMusicName(id:number, pageData:PageDataGetMusicName):string
{
    const text_id = pageData.database.music.EPMMNEFADAP[id - 1].KNMGEEFGDNI;
    const text_id4 = text_id.toString().padStart(4, '0');

    return pageData.language.music_text.jp["musicName_"+text_id4+"_musicname"];

}