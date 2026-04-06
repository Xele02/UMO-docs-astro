import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum VcItemImageType {
    Default
}

export const pageDataVcItemImageSpec = new PageDataSpecBuilder()
    .addFlag("VcItemImage")

export interface VcItemImageProps
{
    id:number,
    type?:VcItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataVcItemImageSpec>,
}

export interface VcItemImageCompProps extends VcItemImageProps
{
}

export interface VcItemImageData
{
    imgSrc:string;
}

export function getVcItemImageUrl(props:VcItemImageProps) : string
{
    const type:VcItemImageType = props.type ?? VcItemImageType.Default;
    const imgList = {
        [VcItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (10001).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/vcitems/" + imgName;
    return imgSrc;
}

export function getVcItemImageData(props:VcItemImageProps) : VcItemImageData
{
    return {imgSrc:getVcItemImageUrl(props)}
}