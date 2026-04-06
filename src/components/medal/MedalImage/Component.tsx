import { getMedalImageData, type MedalImageCompProps } from "./helpers_client";

export default function MedalImage(props:MedalImageCompProps)
{
    const { imgSrc } = getMedalImageData(props);
    return (<img src={imgSrc} />)
}
