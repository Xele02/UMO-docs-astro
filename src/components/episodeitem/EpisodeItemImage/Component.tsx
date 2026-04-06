import { getEpisodeItemImageData, type EpisodeItemImageCompProps } from "./helpers_client";

export default function EpisodeItemImage(props:EpisodeItemImageCompProps)
{
    const { imgSrc } = getEpisodeItemImageData(props);
    return (<img src={imgSrc} />)
}
