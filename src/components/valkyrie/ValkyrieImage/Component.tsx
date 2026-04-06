import { getValkyrieImageData, type ValkyrieImageCompProps } from "./helpers_client";

export default function ValkyrieImage(props:ValkyrieImageCompProps)
{
    const { imgSrc } = getValkyrieImageData(props);
    return (<img src={imgSrc} />)
}
