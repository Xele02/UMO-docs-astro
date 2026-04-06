import CompoImage from "../CompoImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { CompoLinkType, type CompoLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const CompoTooltipRegister = () =>
{
    registerTooltipComponent("CompoTooltip", CompoTooltip);
}

interface DOMStringMapTooltipCompo extends DOMStringMapTooltip {
    tooltipId:string;
}

export const CompoTooltip: React.FC<DOMStringMapTooltipCompo> = (targetDataset:DOMStringMapTooltipCompo) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <CompoImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:CompoLinkCompProps)
{
    const {id, type=CompoLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case CompoLinkType.Image:
            return <CompoImage pageData={pageData} id={id} />
        default:
        case CompoLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function CompoLink(props:CompoLinkCompProps)
{
    const {id, pageData, type=CompoLinkType.Text} = props;
    if(type == CompoLinkType.Text)
        registerTooltipComponent("CompoTooltip", CompoTooltip);
    return (<>
        <a href={getUrl("compo",id, pageData) || ""} className={type == CompoLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="CompoTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
