import { getSnsCharaImageData, type SnsCharaImageCompProps } from "./helpers_client";

export default function SNSCharaImage(props:SnsCharaImageCompProps)
{
    const { imgSrc } = getSnsCharaImageData(props);
    return (<img src={imgSrc} />)
}
