import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export enum SceneImageType {
    Default,
    Silhouette,
    Large
}

export const pageDataSceneImageSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("scene","CDENCMNHNGA[].JIJOGLFOOMN")
    .addDatabaseDeepPick("scene","CDENCMNHNGA[].BCCHOBPJJKE")
    .addFlag("SceneImage")
type PageDataSceneImage = PageDataSpecBuilderInfer<typeof pageDataSceneImageSpec>

export interface SceneImageProps
{
    id:number,
    evolve?:number;
    version?:number;
    type?:SceneImageType;
    pageData:PageDataSceneImage;
}

export interface SceneImageCompProps extends SceneImageProps
{
}

export interface SceneImageData
{
    imgSrc:string;
}

export function getSceneImageUrl(props:SceneImageProps) : string
{
    const sceneId:number = props.id;
    const sceneDbInfo = props.pageData.database.scene.CDENCMNHNGA.find(s => s.BCCHOBPJJKE == sceneId);
    if(!sceneDbInfo)
        throw new Error("Scene not found");
    const type:SceneImageType = props.type ?? SceneImageType.Default;
    const evolve:number = props.evolve ?? 1;
    const version:number = props.version ?? sceneDbInfo.JIJOGLFOOMN ?? 0;
    const imgList = {
        [SceneImageType.Default]:"##ID##_##EVOLVE####VERSION##.jpg",
        [SceneImageType.Silhouette]:"##ID##_01_silhouette.jpg",
        [SceneImageType.Large]:"##ID##_##EVOLVE##_large.png"
    };
    const imgName = imgList[type].replace("##ID##", sceneId.toString().padStart(6, '0'))
        .replace("##EVOLVE##", evolve.toString().padStart(2, '0'))
        .replace("##VERSION##", version != 0 ? "_"+version.toString().padStart(2, '0') : "");
    const imgSrc = "/data/images/scenes/" + imgName;
    return imgSrc;
}

export function getSceneImageData(props:SceneImageProps) : SceneImageData
{
    return {imgSrc:getSceneImageUrl(props)}
}