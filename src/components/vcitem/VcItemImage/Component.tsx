import { getVcItemImageData, type VcItemImageCompProps } from "./helpers_client";

export default function VcItemImage(props:VcItemImageCompProps)
{
    const { imgSrc } = getVcItemImageData(props);
    return (<img src={imgSrc} />)
}
