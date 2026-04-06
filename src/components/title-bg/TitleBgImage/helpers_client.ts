export enum TitleBgImageType {
    Default,
    Small
}

export interface TitleBgImageProps
{
    id:number,
    type?:TitleBgImageType;
}

export interface TitleBgImageCompProps extends TitleBgImageProps
{
}

export interface TitleBgImageData
{
    imgSrc:string;
}

export function getTitleBgImageData(props:TitleBgImageProps) : TitleBgImageData
{
    const type:TitleBgImageType = props.type ?? TitleBgImageType.Default;
    const imgList = {
        [TitleBgImageType.Default]: "##ID##.jpg",
        [TitleBgImageType.Small]:   "##ID##_small.jpg"
    };
    const imgName = imgList[type].replace("##ID##", props.id.toString().padStart(4, '0'));
    const imgSrc = "/data/images/title_bg/" + imgName;
    return {imgSrc:imgSrc}
}