import { getPresentItemImageData, type PresentItemImageCompProps } from "./helpers_client";

export default function PresentItemImage(props:PresentItemImageCompProps)
{
    const { imgSrc } = getPresentItemImageData(props);
    return (<img src={imgSrc} />)
}
