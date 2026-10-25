import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum EmblemImageType {
    Default
}

export const pageDataEmblemImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("emblem", "CDENCMNHNGA[].PPFNGGCBJKC")
    .addDatabaseDeepPick("emblem", "CDENCMNHNGA[].HANMDEBPBHG")
    .addFlag("EmblemImage");
type PageDataEmblemImage = PageDataSpecBuilderInfer<typeof pageDataEmblemImageSpec>

export interface EmblemImageProps
{
    id:number,
    type?:EmblemImageType,
    pageData:PageDataEmblemImage,
}

export interface EmblemImageCompProps extends EmblemImageProps
{
}

export interface EmblemImageData
{
    imgSrc:string;
}

export function getEmblemImageUrl(props:EmblemImageProps) : string
{
    const id:number = props.id;
    const emblem = props.pageData.database.emblem.CDENCMNHNGA.find(d => d.PPFNGGCBJKC == id);
    if(!emblem)
        return "";
    const imgId = (emblem.HANMDEBPBHG > 0) ? emblem.HANMDEBPBHG : 0;
    const type:EmblemImageType = props.type ?? EmblemImageType.Default;
    const imgList = {
        [EmblemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (90000+imgId).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/emblems/" + imgName;
    return imgSrc;
}

export function getEmblemImageData(props:EmblemImageProps) : EmblemImageData
{
    return {imgSrc:getEmblemImageUrl(props)}
}