import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import type { DOMStringMapTooltip } from "@components/tooltip/types";


const AdvCharaTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <><img style={{width:"150px"}} src={targetDataset.tooltipUrl} /></>
}

const AdvBgTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <><img style={{width:"150px"}} src={targetDataset.tooltipUrl} /></>
}

export const AdvTooltipRegister = () =>
{
    registerTooltipComponent("AdvCharaTooltip",AdvCharaTooltip);
    registerTooltipComponent("AdvBgTooltip",AdvBgTooltip);
}