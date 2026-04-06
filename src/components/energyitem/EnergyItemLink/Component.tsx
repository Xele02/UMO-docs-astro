import EnergyItemImage from "../EnergyItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EnergyItemLinkType, type EnergyItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EnergyItemTooltipRegister = () =>
{
    registerTooltipComponent("EnergyItemTooltip", EnergyItemTooltip);
}

interface DOMStringMapTooltipEnergyItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EnergyItemTooltip: React.FC<DOMStringMapTooltipEnergyItem> = (targetDataset:DOMStringMapTooltipEnergyItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EnergyItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EnergyItemLinkCompProps)
{
    const {id, type=EnergyItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case EnergyItemLinkType.Image:
            return <EnergyItemImage pageData={pageData} id={id} />
        default:
        case EnergyItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EnergyItemLink(props:EnergyItemLinkCompProps)
{
    const {id, pageData, type=EnergyItemLinkType.Text} = props;
    if(type == EnergyItemLinkType.Text)
        registerTooltipComponent("EnergyItemTooltip", EnergyItemTooltip);
    return (<>
        <a href={getUrl("energyitem",id, pageData) || ""} className={type == EnergyItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EnergyItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
