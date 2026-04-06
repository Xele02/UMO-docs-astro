import { getUcItemImageData, type UcItemImageCompProps } from "./helpers_client";

export default function UcItemImage(props:UcItemImageCompProps)
{
    const { imgSrc } = getUcItemImageData(props);
    return (<img src={imgSrc} />)
}
