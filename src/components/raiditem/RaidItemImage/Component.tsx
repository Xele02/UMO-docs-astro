import { getRaidItemImageData, type RaidItemImageCompProps } from "./helpers_client";

export default function RaidItemImage(props:RaidItemImageCompProps)
{
    const { imgSrc } = getRaidItemImageData(props);
    return (<img src={imgSrc} />)
}
