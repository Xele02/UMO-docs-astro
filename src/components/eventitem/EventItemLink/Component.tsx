import EventItemImage from "../EventItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EventItemLinkType, type EventItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EventItemTooltipRegister = () =>
{
    registerTooltipComponent("EventItemTooltip", EventItemTooltip);
}

interface DOMStringMapTooltipEventItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EventItemTooltip: React.FC<DOMStringMapTooltipEventItem> = (targetDataset:DOMStringMapTooltipEventItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EventItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EventItemLinkCompProps)
{
    const {id, type=EventItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case EventItemLinkType.Image:
            return <EventItemImage pageData={pageData} id={id} />
        default:
        case EventItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EventItemLink(props:EventItemLinkCompProps)
{
    const {id, pageData, type=EventItemLinkType.Text} = props;
    if(type == EventItemLinkType.Text)
        registerTooltipComponent("EventItemTooltip", EventItemTooltip);
    return (<>
        <a href={getUrl("eventitem",id, pageData) || ""} className={type == EventItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EventItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
