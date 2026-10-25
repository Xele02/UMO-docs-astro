export enum RaidItemImageType {
    Default
}

export interface RaidItemImageProps
{
    id:number,
    type?:RaidItemImageType,
    pageData:{},
}

export interface RaidItemImageCompProps extends RaidItemImageProps
{
}

export interface RaidItemImageData
{
    imgSrc:string;
}

export function getRaidItemImageUrl(props:RaidItemImageProps) : string
{
    const id:number = props.id;
    const type:RaidItemImageType = props.type ?? RaidItemImageType.Default;
    const imgList = {
        [RaidItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (360000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/raiditems/" + imgName;
    return imgSrc;
}

export function getRaidItemImageData(props:RaidItemImageProps) : RaidItemImageData
{
    return {imgSrc:getRaidItemImageUrl(props)}
}