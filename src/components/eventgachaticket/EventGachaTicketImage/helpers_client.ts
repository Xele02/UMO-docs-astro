import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum EventGachaTicketImageType {
    Default
}

export const pageDataEventGachaTicketImageSpec = new PageDataSpecBuilder()
    .addFlag("EventGachaTicketImage")
export interface EventGachaTicketImageProps
{
    id:number,
    type?:EventGachaTicketImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataEventGachaTicketImageSpec>,
}

export interface EventGachaTicketImageCompProps extends EventGachaTicketImageProps
{
}

export interface EventGachaTicketImageData
{
    imgSrc:string;
}

export function getEventGachaTicketImageUrl(props:EventGachaTicketImageProps) : string
{
    const id:number = props.id;
    const type:EventGachaTicketImageType = props.type ?? EventGachaTicketImageType.Default;
    const imgList = {
        [EventGachaTicketImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (190000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/eventgachatickets/" + imgName;
    return imgSrc;
}

export function getEventGachaTicketImageData(props:EventGachaTicketImageProps) : EventGachaTicketImageData
{
    return {imgSrc:getEventGachaTicketImageUrl(props)}
}