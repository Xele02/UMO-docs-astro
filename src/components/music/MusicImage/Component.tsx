import { getMusicImageData, type MusicImageCompProps } from "./helpers_client";

export default function MusicImage(props:MusicImageCompProps)
{
    const { imgSrc } = getMusicImageData(props);
    return (<img src={imgSrc} />)
}
