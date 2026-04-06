import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum MedalImageType {
    Default
}

export const pageDataMedalImageSpec = new PageDataSpecBuilder()
    .addFlag("MedalImage")

export interface MedalImageProps
{
    id:number,
    type?:MedalImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataMedalImageSpec>,
}

export interface MedalImageCompProps extends MedalImageProps
{
}

export interface MedalImageData
{
    imgSrc:string;
}

export function getMedalImageUrl(props:MedalImageProps) : string
{
    const id:number = props.id;
    const type:MedalImageType = props.type ?? MedalImageType.Default;
    const imgList = {
        [MedalImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (170000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/medals/" + imgName;
    return imgSrc;
}

export function getMedalImageData(props:MedalImageProps) : MedalImageData
{
    return {imgSrc:getMedalImageUrl(props)}
}