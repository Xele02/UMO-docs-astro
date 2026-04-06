import { getSceneItemImageData, type SceneItemImageCompProps } from "./helpers_client";

export default function SceneItemImage(props:SceneItemImageCompProps)
{
    const { imgSrc } = getSceneItemImageData(props);
    return (<img src={imgSrc} />)
}
