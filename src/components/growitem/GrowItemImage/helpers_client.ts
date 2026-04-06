import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum GrowItemImageType {
    Default
}

export const pageDataGrowItemImageSpec = new PageDataSpecBuilder()
    .addFlag("GrowItemImage")
type PageDataGrowItemImage = PageDataSpecBuilderInfer<typeof pageDataGrowItemImageSpec>

export interface GrowItemImageProps
{
    id:number,
    type?:GrowItemImageType,
    pageData:PageDataGrowItemImage,
}

export interface GrowItemImageCompProps extends GrowItemImageProps
{
}

export interface GrowItemImageData
{
    imgSrc:string;
}

export function getGrowItemImageUrl(props:GrowItemImageProps) : string
{
    const id:number = props.id;
    const type:GrowItemImageType = props.type ?? GrowItemImageType.Default;
    const imgList = {
        [GrowItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (70000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/growitems/" + imgName;
    return imgSrc;
}

export function getGrowItemImageData(props:GrowItemImageProps) : GrowItemImageData
{
    return {imgSrc:getGrowItemImageUrl(props)}
}