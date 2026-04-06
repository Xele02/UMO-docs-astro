import { getTitleBgImageData, type TitleBgImageCompProps } from "./helpers_client";

export default function TitleBgImage(props:TitleBgImageCompProps)
{
    const { imgSrc } = getTitleBgImageData(props);
    return (<img src={imgSrc} />)
}
