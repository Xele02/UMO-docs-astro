import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum MvTicketImageType {
    Default
}

export const pageDataMvTicketImageSpec = new PageDataSpecBuilder()
    .addFlag("MvTicketImage")
export interface MvTicketImageProps
{
    id:number,
    type?:MvTicketImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataMvTicketImageSpec>,
}

export interface MvTicketImageCompProps extends MvTicketImageProps
{
}

export interface MvTicketImageData
{
    imgSrc:string;
}

export function getMvTicketImageUrl(props:MvTicketImageProps) : string
{
    const id:number = props.id;
    const type:MvTicketImageType = props.type ?? MvTicketImageType.Default;
    const imgList = {
        [MvTicketImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (160000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/mvtickets/" + imgName;
    return imgSrc;
}

export function getMvTicketImageData(props:MvTicketImageProps) : MvTicketImageData
{
    return {imgSrc:getMvTicketImageUrl(props)}
}