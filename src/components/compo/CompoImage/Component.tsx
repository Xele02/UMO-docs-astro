import { getCompoImageData, type CompoImageCompProps } from "./helpers_client";

export default function CompoImage(props:CompoImageCompProps)
{
    const { imgSrc } = getCompoImageData(props);
    return (<img src={imgSrc} />)
}
