import { getSceneImageData, type SceneImageCompProps } from "./helpers_client";

export default function SceneImage(props:SceneImageCompProps)
{
    const { imgSrc } = getSceneImageData(props);
    return (<img src={imgSrc} />)
}
