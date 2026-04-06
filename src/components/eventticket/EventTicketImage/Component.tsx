import { getEventTicketImageData, type EventTicketImageCompProps } from "./helpers_client";

export default function EventTicketImage(props:EventTicketImageCompProps)
{
    const { imgSrc } = getEventTicketImageData(props);
    return (<img src={imgSrc} />)
}
