import { getDivaImageData, type DivaImageCompProps } from "./helpers_client";

export default function DivaImage(props:DivaImageCompProps)
{
    const { imgSrc } = getDivaImageData(props);
    return (<img src={imgSrc} />)
}
