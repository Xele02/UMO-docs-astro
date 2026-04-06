import { getEmblemImageData, type EmblemImageCompProps } from "./helpers_client";

export default function EmblemImage(props:EmblemImageCompProps)
{
    const { imgSrc } = getEmblemImageData(props);
    return (<img src={imgSrc} />)
}
