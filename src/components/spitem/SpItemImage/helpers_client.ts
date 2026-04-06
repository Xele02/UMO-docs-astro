import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum SpItemImageType {
    Default
}

export const pageDataSpItemImageSpec = new PageDataSpecBuilder()
    .addFlag("SpItemImage")

export interface SpItemImageProps
{
    id:number,
    type?:SpItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataSpItemImageSpec>,
}

export interface SpItemImageCompProps extends SpItemImageProps
{
}

export interface SpItemImageData
{
    imgSrc:string;
}

export function getSpItemImageUrl(props:SpItemImageProps) : string
{
    const id:number = props.id;
    const type:SpItemImageType = props.type ?? SpItemImageType.Default;
    const imgList = {
        [SpItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (210000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/spitems/" + imgName;
    return imgSrc;
}

export function getSpItemImageData(props:SpItemImageProps) : SpItemImageData
{
    return {imgSrc:getSpItemImageUrl(props)}
}