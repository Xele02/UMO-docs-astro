import EpisodeImage from "../EpisodeImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { EpisodeLinkType, type EpisodeLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const EpisodeTooltipRegister = () =>
{
    registerTooltipComponent("EpisodeTooltip", EpisodeTooltip);
}

interface DOMStringMapTooltipEpisode extends DOMStringMapTooltip {
    tooltipId:string;
}

export const EpisodeTooltip: React.FC<DOMStringMapTooltipEpisode> = (targetDataset:DOMStringMapTooltipEpisode) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <EpisodeImage id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:EpisodeLinkCompProps)
{
    const {id, type=EpisodeLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case EpisodeLinkType.Image:
            return <EpisodeImage id={id} />
        default:
        case EpisodeLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function EpisodeLink(props:EpisodeLinkCompProps)
{
    const {id, pageData, type=EpisodeLinkType.Text} = props;
    if(type == EpisodeLinkType.Text)
        registerTooltipComponent("EpisodeTooltip", EpisodeTooltip);
    return (<>
        <a href={getUrl("episode",id, pageData) || ""} className={type == EpisodeLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="EpisodeTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
