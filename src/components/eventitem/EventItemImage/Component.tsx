import { getEventItemImageData, type EventItemImageCompProps } from "./helpers_client";

export default function EventItemImage(props:EventItemImageCompProps)
{
    const { imgSrc } = getEventItemImageData(props);
    return (<img src={imgSrc} />)
}
