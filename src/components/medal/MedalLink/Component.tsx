import MedalImage from "../MedalImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { MedalLinkType, type MedalLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const MedalTooltipRegister = () =>
{
    registerTooltipComponent("MedalTooltip", MedalTooltip);
}

interface DOMStringMapTooltipMedal extends DOMStringMapTooltip {
    tooltipId:string;
}

export const MedalTooltip: React.FC<DOMStringMapTooltipMedal> = (targetDataset:DOMStringMapTooltipMedal) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <MedalImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:MedalLinkCompProps)
{
    const {id, type=MedalLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case MedalLinkType.Image:
            return <MedalImage pageData={pageData} id={id} />
        default:
        case MedalLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function MedalLink(props:MedalLinkCompProps)
{
    const {id, pageData, type=MedalLinkType.Text} = props;
    if(type == MedalLinkType.Text)
        registerTooltipComponent("MedalTooltip", MedalTooltip);
    return (<>
        <a href={getUrl("medal",id, pageData) || ""} className={type == MedalLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="MedalTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
