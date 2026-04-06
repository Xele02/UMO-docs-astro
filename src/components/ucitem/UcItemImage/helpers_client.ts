import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum UcItemImageType {
    Default
}

export const pageDataUcItemImageSpec = new PageDataSpecBuilder()
    .addFlag("UcItemImage")

export interface UcItemImageProps
{
    id:number,
    type?:UcItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataUcItemImageSpec>,
}

export interface UcItemImageCompProps extends UcItemImageProps
{
}

export interface UcItemImageData
{
    imgSrc:string;
}

export function getUcItemImageUrl(props:UcItemImageProps) : string
{
    const id:number = props.id;
    const type:UcItemImageType = props.type ?? UcItemImageType.Default;
    const imgList = {
        [UcItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (30000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/ucitems/" + imgName;
    return imgSrc;
}

export function getUcItemImageData(props:UcItemImageProps) : UcItemImageData
{
    return {imgSrc:getUcItemImageUrl(props)}
}