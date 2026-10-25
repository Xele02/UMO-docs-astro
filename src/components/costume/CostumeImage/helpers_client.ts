import { costumeHasColor, getCostumeInfo, pageDataCostumeHasColorSpec, pageDataGetCostumeInfoSpec, type CosInfo } from '@components/costume/helpers_client'
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from '@components/pagedatabuilder/helpers_client';

export enum CostumeImageType {
    SSize,
    MSize,
    LSize,
    LSizeCrop,
    Ps,
    Costume,
    Item
}

export type CostumeImageProps = CosInfo &
{
    type?:CostumeImageType;
}

export const pageDataCostumeImageSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataCostumeHasColorSpec)
    .addBuilder(pageDataGetCostumeInfoSpec)
type PageDataCostumeImage = PageDataSpecBuilderInfer<typeof pageDataCostumeImageSpec>

export type CostumeImageCompProps = CostumeImageProps &
{
    pageData:PageDataCostumeImage
}

export interface CostumeImageData
{
    imgSrc:string;
}

export function getCostumeImageData(props:CostumeImageCompProps) : CostumeImageData | null
{
    const type = props.type ?? CostumeImageType.Costume;
    const costumeInfo = getCostumeInfo(props, props.pageData);
    if(!costumeInfo)
    {
        reportError('Missing costume info for '+props.id+' '+props.color);
        return null;
    }
    const divaId = costumeInfo?.divaId ?? 1;
    const cosId = costumeInfo?.divaCosId ?? 1;
    const cosId2 = costumeInfo?.id ?? 1;
    const colId = props.color ?? 0;
    const hasColor = costumeHasColor(costumeInfo, props.pageData);
    if(colId != 0 && !hasColor)
        return null;
    const imgList = {
        [CostumeImageType.SSize]:            colId == 0 ? "##ID##_##COS##_diva-s-size.png" : "##ID##_##COS##_##COLOR##_diva-s-size-in-color.png",
        [CostumeImageType.MSize]:            colId == 0 ? "##ID##_##COS##_diva-m-size.png" : "##ID##_##COS##_##COLOR##_diva-m-size-in-color.png",
        [CostumeImageType.LSize]:            colId == 0 ? "##ID##_##COS##_diva-l-size.png" : "##ID##_##COS##_##COLOR##_diva-l-size-in-color.png",
        [CostumeImageType.LSizeCrop]:        colId == 0 ? "##ID##_##COS##_diva-l-size_crop.png" : "##ID##_##COS##_##COLOR##_diva-l-size-in-color_crop.png",
        [CostumeImageType.Ps]:               colId == 0 ? "##ID##_##COS##_diva-ps.png" : "##ID##_##COS##_##COLOR##_diva-ps-size-in-color.png",
        [CostumeImageType.Costume]:          colId == 0 ? "##ID##_##COS3##_costume.png" : "##ID##_##COS3##_##COLOR##_costume.png",
        [CostumeImageType.Item]:            colId == 0 ? "5##IDCOS4##.png" : "5##IDCOS4##_##COLOR##.png",
    };
    const imgName = imgList[type]
        .replace("##ID##", divaId.toString().padStart(2, '0'))
        .replace("##COS##", cosId.toString().padStart(2, '0'))
        .replace("##COS3##", cosId.toString().padStart(3, '0'))
        .replace("##COLOR##", colId.toString().padStart(2, '0'))
        .replace("##IDCOS4##", cosId2.toString().padStart(4, '0'));
    const cosImgSrc = (type != CostumeImageType.Item ? "/data/images/costumes/" : "/data/images/items/costumes/") + imgName;//useBaseUrl("/data/images/costumes/" + imgName);
    return {imgSrc:cosImgSrc}
}