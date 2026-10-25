import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum PresentItemImageType {
    Default
}

export const pageDataPresentItemImageSpec = new PageDataSpecBuilder()
    .addFlag("PresentItemImage")

export interface PresentItemImageProps
{
    id:number,
    type?:PresentItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataPresentItemImageSpec>,
}

export interface PresentItemImageCompProps extends PresentItemImageProps
{
}

export interface PresentItemImageData
{
    imgSrc:string;
}

export function getPresentItemImageUrl(props:PresentItemImageProps) : string
{
    const id:number = props.id;
    const type:PresentItemImageType = props.type ?? PresentItemImageType.Default;
    const imgList = {
        [PresentItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (200000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/presentitems/" + imgName;
    return imgSrc;
}

export function getPresentItemImageData(props:PresentItemImageProps) : PresentItemImageData
{
    return {imgSrc:getPresentItemImageUrl(props)}
}