import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum SnsCharaImageType {
    Icon
}

export const pageDataSnsCharaImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "KHCACDIKJLG[].EAHPLCJMPHD")
    .addFlag("SnsCharaImage")
type PageDataSnsCharaImage = PageDataSpecBuilderInfer<typeof pageDataSnsCharaImageSpec>

export interface SnsCharaImageProps
{
    id:number,
    form?:number
    type?:SnsCharaImageType;
    pageData:PageDataSnsCharaImage;
}

export interface SnsCharaImageCompProps extends SnsCharaImageProps
{
}

export interface SnsCharaImageData
{
    imgSrc:string;
}

export function getSnsCharaImageData(props:SnsCharaImageProps) : SnsCharaImageData
{
    const charaId:number = props.id;
    const charaData = props.pageData.database.sns.KHCACDIKJLG[charaId-1];
    const type:SnsCharaImageType = props.type ?? SnsCharaImageType.Icon;
    const imgList = {
        [SnsCharaImageType.Icon]:       "##ID##.png",
    };
    const imgName = imgList[type].replace("##ID##", charaData.EAHPLCJMPHD.toString().padStart(2, '0'));
    const imgSrc = "/data/images/sns/character/" + imgName;
    return {imgSrc:imgSrc}
}