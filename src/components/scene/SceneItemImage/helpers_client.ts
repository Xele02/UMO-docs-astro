import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum SceneItemImageType {
    Default
}

export const pageDataSceneItemImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("scene","CDENCMNHNGA[].FBJDHLGODPP")
    .addDatabaseDeepPick("scene","CDENCMNHNGA[].EKLIPGELKCL")
    .addFlag("SceneItemImage")
type PageDataSceneItemImage = PageDataSpecBuilderInfer<typeof pageDataSceneItemImageSpec>

export interface SceneItemImageProps
{
    id:number,
    type?:SceneItemImageType;
    pageData:PageDataSceneItemImage;
}

export interface SceneItemImageCompProps extends SceneItemImageProps
{
}

export interface SceneItemImageData
{
    imgSrc:string;
}

export function getSceneItemImageUrl(props:SceneItemImageProps) : string
{
    let id = props.id;
    let subId = 0;
    const type = props.type || SceneItemImageType.Default;
    if(id > 0)
    {
        const sceneId:number = id;
        const sceneDbInfo = props.pageData.database.scene.CDENCMNHNGA[sceneId - 1];
        subId = (!sceneDbInfo.FBJDHLGODPP ? Math.min(sceneDbInfo.EKLIPGELKCL - 3, 3) : 3);
    }
    id = 40000;
    const imgList = {
        [SceneItemImageType.Default]:"##ID####SUBID##.png",
    };
    const imgName = imgList[type].replace("##ID##", id.toString().padStart(5, '0'))
        .replace("##SUBID##", subId != 0 ? "_"+subId.toString().padStart(2, '0') : "");
    const imgSrc = "/data/images/items/scenes/" + imgName;
    return imgSrc;
}

export function getSceneItemImageData(props:SceneItemImageProps) : SceneItemImageData
{
    return {imgSrc:getSceneItemImageUrl(props)}
}