import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum CompoImageType {
    Default
}

export const pageDataCompoImageSpec = new PageDataSpecBuilder()
    .addFlag("CompoImage")
type PageDataCompoImage = PageDataSpecBuilderInfer<typeof pageDataCompoImageSpec>

export interface CompoImageProps
{
    id:number,
    type?:CompoImageType,
    pageData:PageDataCompoImage,
}

export interface CompoImageCompProps extends CompoImageProps
{
}

export interface CompoImageData
{
    imgSrc:string;
}

export function getCompoImageUrl(props:CompoImageProps) : string
{
    const id:number = props.id;
    const type:CompoImageType = props.type ?? CompoImageType.Default;
    const imgList = {
        [CompoImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (130000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/compos/" + imgName;
    return imgSrc;
}

export function getCompoImageData(props:CompoImageProps) : CompoImageData
{
    return {imgSrc:getCompoImageUrl(props)}
}