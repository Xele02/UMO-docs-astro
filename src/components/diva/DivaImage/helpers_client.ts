export enum DivaImageType {
    SSize,
    MSize,
    LSize,
    LSizeCrop,
    Ps,
    Story,
    SmallBustUp,
    StandingCostume,
    EventGoDiva,
    EventGoDivaTyped
}

export interface DivaImageProps
{
    id:number,
    cosId?:number,
    color?:number
    type?:DivaImageType;
}

export interface DivaImageCompProps extends DivaImageProps
{
}

export interface DivaImageData
{
    imgSrc:string;
}

export function getDivaImageData(props:DivaImageProps) : DivaImageData
{
    const divaId:number = props.id;
    const type:DivaImageType = props.type ?? DivaImageType.SSize;
    const cosId:number = (type == DivaImageType.StandingCostume) ? [3, 2, 2, 2, 2, 2, 3, 2, 2, 2][divaId - 1] : (props.cosId ?? 1);
    const colId:number = props.color ?? 0;
    const imgList = {
        [DivaImageType.SSize]:              colId == 0 ? "##ID##_##COS##_diva-s-size.png" : "##ID##_##COS##_##COLOR##_diva-s-size-in-color.png",
        [DivaImageType.MSize]:              colId == 0 ? "##ID##_##COS##_diva-m-size.png" : "##ID##_##COS##_##COLOR##_diva-m-size-in-color.png",
        [DivaImageType.LSize]:              colId == 0 ? "##ID##_##COS##_diva-l-size.png" : "##ID##_##COS##_##COLOR##_diva-l-size-in-color.png",
        [DivaImageType.LSizeCrop]:          colId == 0 ? "##ID##_##COS##_diva-l-size_crop.png" : "##ID##_##COS##_##COLOR##_diva-l-size-in-color_crop.png",
        [DivaImageType.Ps]:                 colId == 0 ? "##ID##_##COS##_diva-ps.png" : "##ID##_##COS##_##COLOR##_diva-ps-size-in-color.png",
        [DivaImageType.Story]:              "##ID##_##COS##_diva-story.png",
        [DivaImageType.SmallBustUp]:        "##ID##_##COS##_diva-small-bustup.png",
        [DivaImageType.StandingCostume]:    "##ID##_##COS##_diva-standing-costume.png",
        [DivaImageType.EventGoDiva]:        "##ID##_01_diva-event-go-diva.png",
        [DivaImageType.EventGoDivaTyped]:   "##ID##_##COS##_diva-event-go-diva-typed.png"
    };
    const imgName:string = imgList[type].replace("##ID##", divaId.toString().padStart(2, '0')).replace("##COS##", cosId.toString().padStart(2, '0')).replace("##COLOR##", colId.toString().padStart(2, '0'));
    const imgSrc:string = "/data/images/divas/" + imgName;
    return {imgSrc:imgSrc}
}