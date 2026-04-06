import GachaTicketImage from "../GachaTicketImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { GachaTicketLinkType, type GachaTicketLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const GachaTicketTooltipRegister = () =>
{
    registerTooltipComponent("GachaTicketTooltip", GachaTicketTooltip);
}

interface DOMStringMapTooltipGachaTicket extends DOMStringMapTooltip {
    tooltipId:string;
}

export const GachaTicketTooltip: React.FC<DOMStringMapTooltipGachaTicket> = (targetDataset:DOMStringMapTooltipGachaTicket) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <GachaTicketImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:GachaTicketLinkCompProps)
{
    const {id, type=GachaTicketLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case GachaTicketLinkType.Image:
            return <GachaTicketImage pageData={pageData} id={id} />
        default:
        case GachaTicketLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function GachaTicketLink(props:GachaTicketLinkCompProps)
{
    const {id, pageData, type=GachaTicketLinkType.Text} = props;
    if(type == GachaTicketLinkType.Text)
        registerTooltipComponent("GachaTicketTooltip", GachaTicketTooltip);
    return (<>
        <a href={getUrl("gachaticket",id, pageData) || ""} className={type == GachaTicketLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="GachaTicketTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
