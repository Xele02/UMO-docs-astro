import { getGrowItemImageData, type GrowItemImageCompProps } from "./helpers_client";

export default function GrowItemImage(props:GrowItemImageCompProps)
{
    const { imgSrc } = getGrowItemImageData(props);
    return (<img src={imgSrc} />)
}
