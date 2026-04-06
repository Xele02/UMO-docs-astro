import EpisodeItemImage from "../EpisodeItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EpisodeItemLinkType, type EpisodeItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EpisodeItemTooltipRegister = () =>
{
    registerTooltipComponent("EpisodeItemTooltip", EpisodeItemTooltip);
}

interface DOMStringMapTooltipEpisodeItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EpisodeItemTooltip: React.FC<DOMStringMapTooltipEpisodeItem> = (targetDataset:DOMStringMapTooltipEpisodeItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EpisodeItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EpisodeItemLinkCompProps)
{
    const {id, type=EpisodeItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case EpisodeItemLinkType.Image:
            return <EpisodeItemImage pageData={pageData} id={id} />
        default:
        case EpisodeItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EpisodeItemLink(props:EpisodeItemLinkCompProps)
{
    const {id, pageData, type=EpisodeItemLinkType.Text} = props;
    if(type == EpisodeItemLinkType.Text)
        registerTooltipComponent("EpisodeItemTooltip", EpisodeItemTooltip);
    return (<>
        <a href={getUrl("episodeitem",id, pageData) || ""} className={type == EpisodeItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EpisodeItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
