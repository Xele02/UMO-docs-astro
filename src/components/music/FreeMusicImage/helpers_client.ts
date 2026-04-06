import { getMusicImageUrl, MusicImageType, pageDataMusicImageSpec } from "../MusicImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export interface FreeMusicImageProps
{
    id:number,
    type?:MusicImageType;
}

export const pageDataFreeMusicImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("music", "GEAANLPDJBP[].DLAEJOBELBH")
    .addBuilder(pageDataMusicImageSpec)
    .addFlag("FreeMusicImage")
type PageDataFreeMusicImage = PageDataSpecBuilderInfer<typeof pageDataFreeMusicImageSpec>

export interface FreeMusicImageCompProps extends FreeMusicImageProps
{
    pageData:PageDataFreeMusicImage
}

export interface FreeMusicImageData
{
    imgSrc:string;
}

export function getFreeMusicImageUrl(props:FreeMusicImageCompProps):string
{
    if(props.id <= 0)
        return "";
    const musicId = props.pageData.database.music.GEAANLPDJBP[props.id - 1].DLAEJOBELBH;
    return getMusicImageUrl({...props, id:musicId});
}

export function getFreeMusicImageData(props:FreeMusicImageCompProps) : FreeMusicImageData
{
    return {imgSrc:getFreeMusicImageUrl(props)}
}