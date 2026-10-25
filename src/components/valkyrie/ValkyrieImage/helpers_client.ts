export enum ValkyrieImageType {
    Icon,
    Portrait,
    Deco
}

export interface ValkyrieImageProps
{
    id:number,
    form?:number
    type?:ValkyrieImageType;
}

export interface ValkyrieImageCompProps extends ValkyrieImageProps
{
}

export interface ValkyrieImageData
{
    imgSrc:string;
}

export function getValkyrieImageData(props:ValkyrieImageProps) : ValkyrieImageData
{
    const valkId:number = props.id;
    const type:ValkyrieImageType = props.type ?? ValkyrieImageType.Portrait;
    const formId = props.form ?? 1;
    const imgList = {
        [ValkyrieImageType.Icon]:       "##ID##_##FORM##_icon.png",
        [ValkyrieImageType.Portrait]:   "##ID##_##FORM##_portrait.png",
        [ValkyrieImageType.Deco]:   "##IDDECO##.png",
    };
    const imgName = imgList[type].replace("##ID##", valkId.toString().padStart(2, '0')).replace("##FORM##", formId.toString().padStart(2, '0')).replace("##IDDECO##", (400000 + valkId).toString());
    const imgSrc = (props.type == ValkyrieImageType.Deco ? "/data/images/items/deco_valk/" :  "/data/images/valkyries/") + imgName;
    return {imgSrc:imgSrc}
}