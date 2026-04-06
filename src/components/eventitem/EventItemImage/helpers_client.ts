import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum EventItemImageType {
    Default
}

export const pageDataEventItemImageSpec = new PageDataSpecBuilder()
    .addFlag("EventItemImage")

export interface EventItemImageProps
{
    id:number,
    type?:EventItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataEventItemImageSpec>,
}

export interface EventItemImageCompProps extends EventItemImageProps
{
}

export interface EventItemImageData
{
    imgSrc:string;
}

export function getEventItemImageUrl(props:EventItemImageProps) : string
{
    const id:number = props.id;
    const type:EventItemImageType = props.type ?? EventItemImageType.Default;
    const imgList = {
        [EventItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (100000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/eventitems/" + imgName;
    return imgSrc;
}

export function getEventItemImageData(props:EventItemImageProps) : EventItemImageData
{
    return {imgSrc:getEventItemImageUrl(props)}
}