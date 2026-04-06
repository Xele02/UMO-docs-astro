import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum EventTicketImageType {
    Default
}

export const pageDataEventTicketImageSpec = new PageDataSpecBuilder()
    .addFlag("EventTicketImage")
export interface EventTicketImageProps
{
    id:number,
    type?:EventTicketImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataEventTicketImageSpec>,
}

export interface EventTicketImageCompProps extends EventTicketImageProps
{
}

export interface EventTicketImageData
{
    imgSrc:string;
}

export function getEventTicketImageUrl(props:EventTicketImageProps) : string
{
    const id:number = props.id;
    const type:EventTicketImageType = props.type ?? EventTicketImageType.Default;
    const imgList = {
        [EventTicketImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (110000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/eventtickets/" + imgName;
    return imgSrc;
}

export function getEventTicketImageData(props:EventTicketImageProps) : EventTicketImageData
{
    return {imgSrc:getEventTicketImageUrl(props)}
}