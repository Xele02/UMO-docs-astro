import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum EpisodeItemImageType {
    Default
}

export const pageDataEpisodeItemImageSpec = new PageDataSpecBuilder()
    .addFlag("EpisodeItemImage")

export interface EpisodeItemImageProps
{
    id:number,
    type?:EpisodeItemImageType,
    pageData:PageDataSpecBuilderInfer<typeof pageDataEpisodeItemImageSpec>,
}

export interface EpisodeItemImageCompProps extends EpisodeItemImageProps
{
}

export interface EpisodeItemImageData
{
    imgSrc:string;
}

export function getEpisodeItemImageUrl(props:EpisodeItemImageProps) : string
{
    const id:number = props.id;
    const type:EpisodeItemImageType = props.type ?? EpisodeItemImageType.Default;
    const imgList = {
        [EpisodeItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (80000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/episodeitems/" + imgName;
    return imgSrc;
}

export function getEpisodeItemImageData(props:EpisodeItemImageProps) : EpisodeItemImageData
{
    return {imgSrc:getEpisodeItemImageUrl(props)}
}