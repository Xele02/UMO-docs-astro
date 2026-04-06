import EmblemImage from "../EmblemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EmblemLinkType, type EmblemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EmblemTooltipRegister = () =>
{
    registerTooltipComponent("EmblemTooltip", EmblemTooltip);
}

interface DOMStringMapTooltipEmblem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EmblemTooltip: React.FC<DOMStringMapTooltipEmblem> = (targetDataset:DOMStringMapTooltipEmblem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EmblemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EmblemLinkCompProps)
{
    const {id, type=EmblemLinkType.Text, pageData} = props;
    const emblemIdStr = id.toString().padStart(4, '0');
    const emblemStr = "em_nm_" + emblemIdStr;
    switch(type)
    {
        case EmblemLinkType.Image:
            return <EmblemImage pageData={pageData} id={id} />
        default:
        case EmblemLinkType.Text:
            return <TranslatedString bank="master" id={emblemStr} language="jp" pageData={pageData} />
    }
}

export default function EmblemLink(props:EmblemLinkCompProps)
{
    const {id, pageData, type=EmblemLinkType.Text} = props;
    if(type == EmblemLinkType.Text)
        registerTooltipComponent("EmblemTooltip", EmblemTooltip);
    return (<>
        <a href={getUrl("emblem",id, pageData) || ""} className={type == EmblemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EmblemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
