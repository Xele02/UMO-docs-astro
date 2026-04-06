import { getSpItemImageData, type SpItemImageCompProps } from "./helpers_client";

export default function SpItemImage(props:SpItemImageCompProps)
{
    const { imgSrc } = getSpItemImageData(props);
    return (<img src={imgSrc} />)
}
