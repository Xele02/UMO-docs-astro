import VcItemImage from "../VcItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { VcItemLinkType, type VcItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const VcItemTooltipRegister = () =>
{
    registerTooltipComponent("VcItemTooltip", VcItemTooltip);
}

interface DOMStringMapTooltipVcItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const VcItemTooltip: React.FC<DOMStringMapTooltipVcItem> = (targetDataset:DOMStringMapTooltipVcItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <VcItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:VcItemLinkCompProps)
{
    const {id, type=VcItemLinkType.Text, pageData} = props;
    const str = id==0 ? "vc_0001" : pageData.database?.vc_item?.CDENCMNHNGA?.[id - 1]?.OPFGFINHFCE || "";
    switch(type)
    {
        case VcItemLinkType.Image:
            return <VcItemImage pageData={pageData} id={id} />
        default:
        case VcItemLinkType.Text:
            return id==0 ? <TranslatedString bank="master" id={str} language="jp" pageData={pageData} /> : str
    }
}

export default function VcItemLink(props:VcItemLinkCompProps)
{
    const {id, pageData, type=VcItemLinkType.Text} = props;
    if(type == VcItemLinkType.Text)
        registerTooltipComponent("VcItemTooltip", VcItemTooltip);
    return (<>
        <a href={getUrl("vcitem",id, pageData) || ""} className={type == VcItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="VcItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
