import EventTicketImage from "../EventTicketImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EventTicketLinkType, type EventTicketLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EventTicketTooltipRegister = () =>
{
    registerTooltipComponent("EventTicketTooltip", EventTicketTooltip);
}

interface DOMStringMapTooltipEventTicket extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EventTicketTooltip: React.FC<DOMStringMapTooltipEventTicket> = (targetDataset:DOMStringMapTooltipEventTicket) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EventTicketImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EventTicketLinkCompProps)
{
    const {id, type=EventTicketLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case EventTicketLinkType.Image:
            return <EventTicketImage pageData={pageData} id={id} />
        default:
        case EventTicketLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EventTicketLink(props:EventTicketLinkCompProps)
{
    const {id, pageData, type=EventTicketLinkType.Text} = props;
    if(type == EventTicketLinkType.Text)
        registerTooltipComponent("EventTicketTooltip", EventTicketTooltip);
    return (<>
        <a href={getUrl("eventticket",id, pageData) || ""} className={type == EventTicketLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EventTicketTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
