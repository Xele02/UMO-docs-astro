import { getEpisodeImageData, type EpisodeImageCompProps } from "./helpers_client";

export default function EpisodeImage(props:EpisodeImageCompProps)
{
    const { imgSrc } = getEpisodeImageData(props);
    return (<img src={imgSrc} />)
}
