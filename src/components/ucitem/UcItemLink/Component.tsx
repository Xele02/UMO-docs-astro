import UcItemImage from "../UcItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { UcItemLinkType, type UcItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const UcItemTooltipRegister = () =>
{
    registerTooltipComponent("UcItemTooltip", UcItemTooltip);
}

interface DOMStringMapTooltipUcItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const UcItemTooltip: React.FC<DOMStringMapTooltipUcItem> = (targetDataset:DOMStringMapTooltipUcItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <UcItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:UcItemLinkCompProps)
{
    const {id, type=UcItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "gn_" + idStr;
    switch(type)
    {
        case UcItemLinkType.Image:
            return <UcItemImage pageData={pageData} id={id} />
        default:
        case UcItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function UcItemLink(props:UcItemLinkCompProps)
{
    const {id, pageData, type=UcItemLinkType.Text} = props;
    if(type == UcItemLinkType.Text)
        registerTooltipComponent("UcItemTooltip", UcItemTooltip);
    return (<>
        <a href={getUrl("ucitem",id, pageData) || ""} className={type == UcItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="UcItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
