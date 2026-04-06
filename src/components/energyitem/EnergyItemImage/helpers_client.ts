export enum EnergyItemImageType {
    Default
}

export interface EnergyItemImageProps
{
    id:number,
    type?:EnergyItemImageType,
    pageData:{},
}

export interface EnergyItemImageCompProps extends EnergyItemImageProps
{
}

export interface EnergyItemImageData
{
    imgSrc:string;
}

export function getEnergyItemImageUrl(props:EnergyItemImageProps) : string
{
    const id:number = props.id;
    const type:EnergyItemImageType = props.type ?? EnergyItemImageType.Default;
    const imgList = {
        [EnergyItemImageType.Default]:              "##ID##.png"
    };
    const imgName:string = imgList[type].replace("##ID##", (150000+id).toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/items/energyitems/" + imgName;
    return imgSrc;
}

export function getEnergyItemImageData(props:EnergyItemImageProps) : EnergyItemImageData
{
    return {imgSrc:getEnergyItemImageUrl(props)}
}