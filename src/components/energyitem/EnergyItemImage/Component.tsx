import { getEnergyItemImageData, type EnergyItemImageCompProps } from "./helpers_client";

export default function EnergyItemImage(props:EnergyItemImageCompProps)
{
    const { imgSrc } = getEnergyItemImageData(props);
    return (<img src={imgSrc} />)
}
