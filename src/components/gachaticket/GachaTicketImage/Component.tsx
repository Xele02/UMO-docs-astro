import { getGachaTicketImageData, type GachaTicketImageCompProps } from "./helpers_client";

export default function GachaTicketImage(props:GachaTicketImageCompProps)
{
    const { imgSrc } = getGachaTicketImageData(props);
    return (<img src={imgSrc} />)
}
