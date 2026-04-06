import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum GachaTicketImageType {
    Default
}

export const pageDataGachaTicketImageSpec = new PageDataSpecBuilder()
    .addFlag("GachaTicketImage")
type PageDataGachaTicketImage = PageDataSpecBuilderInfer<typeof pageDataGachaTicketImageSpec>

export interface GachaTicketImageProps
{
    id:number,
    type?:GachaTicketImageType,
    pageData:PageDataGachaTicketImage,
}

export interface GachaTicketImageCompProps extends GachaTicketImageProps
{
}

export interface GachaTicketImageData
{
    imgSrc:string;
}

export function getGachaTicketImageUrl(props:GachaTicketImageProps) : string
{
    const id:number = props.id;
    const type:GachaTicketImageType = props.type ?? GachaTicketImageType.Default;
    const imgList = {
        [GachaTicketImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (20000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/gachatickets/" + imgName;
    return imgSrc;
}

export function getGachaTicketImageData(props:GachaTicketImageProps) : GachaTicketImageData
{
    return {imgSrc:getGachaTicketImageUrl(props)}
}