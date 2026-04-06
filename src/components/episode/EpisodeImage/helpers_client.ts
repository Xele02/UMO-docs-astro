
export enum EpisodeImageType {
    Icon,
    Background
}

export interface EpisodeImageProps
{
    id:number,
    type?:EpisodeImageType,
    //pageData:PageData,
}

export interface EpisodeImageCompProps extends EpisodeImageProps
{
}

export interface EpisodeImageData
{
    imgSrc:string;
}

export function getEpisodeImageUrl(props:EpisodeImageProps) : string
{
    const id:number = props.id;
    const type:EpisodeImageType = props.type ?? EpisodeImageType.Icon;
    const imgList = {
        [EpisodeImageType.Icon]:              "icons/##ID##.png",
        [EpisodeImageType.Background]:              "bgs/##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", id.toString().padStart(4, '0'));
    const imgSrc:string = "/data/images/episodes/" + imgName;
    return imgSrc;
}

export function getEpisodeImageData(props:EpisodeImageProps) : EpisodeImageData
{
    return {imgSrc:getEpisodeImageUrl(props)}
}