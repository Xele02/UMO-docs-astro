import GrowItemImage from "../GrowItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { GrowItemLinkType, type GrowItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const GrowItemTooltipRegister = () =>
{
    registerTooltipComponent("GrowItemTooltip", GrowItemTooltip);
}

interface DOMStringMapTooltipGrowItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const GrowItemTooltip: React.FC<DOMStringMapTooltipGrowItem> = (targetDataset:DOMStringMapTooltipGrowItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <GrowItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:GrowItemLinkCompProps)
{
    const {id, type=GrowItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case GrowItemLinkType.Image:
            return <GrowItemImage pageData={pageData} id={id} />
        default:
        case GrowItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function GrowItemLink(props:GrowItemLinkCompProps)
{
    const {id, pageData, type=GrowItemLinkType.Text} = props;
    if(type == GrowItemLinkType.Text)
        registerTooltipComponent("GrowItemTooltip", GrowItemTooltip);
    return (<>
        <a href={getUrl("growitem",id, pageData) || ""} className={type == GrowItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="GrowItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
