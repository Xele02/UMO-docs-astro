import { getCostumeImageData, type CostumeImageCompProps } from "./helpers_client";

export const CostumeImage = (props:CostumeImageCompProps) =>
{
    const data = getCostumeImageData(props);
    return (data && <img src={data?.imgSrc} />)
}
