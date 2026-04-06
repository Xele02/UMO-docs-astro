import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum MusicImageType {
    Select,
    Detail
}

export interface MusicImageProps
{
    id:number,
    type?:MusicImageType;
}

export const pageDataMusicImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].JNCPEGJGHOG")
    .addFlag("MusicImage")
type PageDataMusicImage = PageDataSpecBuilderInfer<typeof pageDataMusicImageSpec>

export interface MusicImageCompProps extends MusicImageProps
{
    pageData:PageDataMusicImage
}

export interface MusicImageData
{
    imgSrc:string;
}

export function fixMusicJacketId(cover_id:number):number
{
    if([38, 71, 79, 111, 113, 151, 154, 155].includes(cover_id)) // Image not existing
        return 0;
    return cover_id;
}

export function getMusicImageUrl(props:MusicImageCompProps):string
{
    let musicId:number = props.id;
    const type:MusicImageType = props.type ?? MusicImageType.Select;
    if(type == MusicImageType.Select)
    {
        musicId = fixMusicJacketId(props.pageData.database.music.EPMMNEFADAP[musicId - 1].JNCPEGJGHOG || musicId) // JacketId
    }
    const imgList = {
        [MusicImageType.Select]:         "jackets/##ID##_select.jpg",
        [MusicImageType.Detail]:         "##ID##_detail.png",
    };
    const imgName = imgList[type].replace("##ID##", musicId.toString().padStart(3, '0'));
    const imgSrc:string = "/data/images/musics/" + imgName;
    return imgSrc;
}

export function getMusicImageData(props:MusicImageCompProps) : MusicImageData
{
    return {imgSrc:getMusicImageUrl(props)}
}