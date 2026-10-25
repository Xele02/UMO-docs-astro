import MvTicketImage from "../MvTicketImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { MvTicketLinkType, type MvTicketLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const MvTicketTooltipRegister = () =>
{
    registerTooltipComponent("MvTicketTooltip", MvTicketTooltip);
}

interface DOMStringMapTooltipMvTicket extends DOMStringMapTooltip {
    tooltipId:string;
}

export const MvTicketTooltip: React.FC<DOMStringMapTooltipMvTicket> = (targetDataset:DOMStringMapTooltipMvTicket) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <MvTicketImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:MvTicketLinkCompProps)
{
    const {id, type=MvTicketLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "mvtk_nm_" + idStr;
    switch(type)
    {
        case MvTicketLinkType.Image:
            return <MvTicketImage pageData={pageData} id={id} />
        default:
        case MvTicketLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function MvTicketLink(props:MvTicketLinkCompProps)
{
    const {id, pageData, type=MvTicketLinkType.Text} = props;
    if(type == MvTicketLinkType.Text)
        registerTooltipComponent("MvTicketTooltip", MvTicketTooltip);
    return (<>
        <a href={getUrl("mvticket",id, pageData) || ""} className={type == MvTicketLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="MvTicketTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
