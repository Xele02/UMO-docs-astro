import { getMvTicketImageData, type MvTicketImageCompProps } from "./helpers_client";

export default function MvTicketImage(props:MvTicketImageCompProps)
{
    const { imgSrc } = getMvTicketImageData(props);
    return (<img src={imgSrc} />)
}
