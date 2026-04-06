import EventGachaTicketImage from "../EventGachaTicketImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EventGachaTicketLinkType, type EventGachaTicketLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EventGachaTicketTooltipRegister = () =>
{
    registerTooltipComponent("EventGachaTicketTooltip", EventGachaTicketTooltip);
}

interface DOMStringMapTooltipEventGachaTicket extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EventGachaTicketTooltip: React.FC<DOMStringMapTooltipEventGachaTicket> = (targetDataset:DOMStringMapTooltipEventGachaTicket) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EventGachaTicketImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EventGachaTicketLinkCompProps)
{
    const {id, type=EventGachaTicketLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "egt_nm_" + idStr;
    switch(type)
    {
        case EventGachaTicketLinkType.Image:
            return <EventGachaTicketImage pageData={pageData} id={id} />
        default:
        case EventGachaTicketLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EventTicketLink(props:EventGachaTicketLinkCompProps)
{
    const {id, pageData, type=EventGachaTicketLinkType.Text} = props;
    if(type == EventGachaTicketLinkType.Text)
        registerTooltipComponent("EventGachaTicketTooltip", EventGachaTicketTooltip);
    return (<>
        <a href={getUrl("eventgachaticket",id, pageData) || ""} className={type == EventGachaTicketLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EventGachaTicketTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
