import { getFreeMusicImageData, type FreeMusicImageCompProps } from "./helpers_client";

export default function MusicImage(props:FreeMusicImageCompProps)
{
    const { imgSrc } = getFreeMusicImageData(props);
    return (<img src={imgSrc} />)
}
