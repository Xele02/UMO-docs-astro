import { getEventGachaTicketImageData, type EventGachaTicketImageCompProps } from "./helpers_client";

export default function EventGachaTicketImage(props:EventGachaTicketImageCompProps)
{
    const { imgSrc } = getEventGachaTicketImageData(props);
    return (<img src={imgSrc} />)
}
