import SpItemImage from "../SpItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { SpItemLinkType, type SpItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const SpItemTooltipRegister = () =>
{
    registerTooltipComponent("SpItemTooltip", SpItemTooltip);
}

interface DOMStringMapTooltipSpItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const SpItemTooltip: React.FC<DOMStringMapTooltipSpItem> = (targetDataset:DOMStringMapTooltipSpItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <SpItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:SpItemLinkCompProps)
{
    const {id, type=SpItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case SpItemLinkType.Image:
            return <SpItemImage pageData={pageData} id={id} />
        default:
        case SpItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function SpItemLink(props:SpItemLinkCompProps)
{
    const {id, pageData, type=SpItemLinkType.Text} = props;
    if(type == SpItemLinkType.Text)
        registerTooltipComponent("SpItemTooltip", SpItemTooltip);
    return (<>
        <a href={getUrl("spitem",id, pageData) || ""} className={type == SpItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="SpItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
