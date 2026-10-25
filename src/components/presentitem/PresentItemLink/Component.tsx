import PresentItemImage from "../PresentItemImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { PresentItemLinkType, type PresentItemLinkCompProps } from "./helpers_client";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
    
export const PresentItemTooltipRegister = () =>
{
    registerTooltipComponent("PresentItemTooltip", PresentItemTooltip);
}

interface DOMStringMapTooltipPresentItem extends DOMStringMapTooltip {
    tooltipId:string;
}

export const PresentItemTooltip: React.FC<DOMStringMapTooltipPresentItem> = (targetDataset:DOMStringMapTooltipPresentItem) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <PresentItemImage pageData={pageData} id={parseInt(targetDataset.tooltipId)} />
}

function getLinkInnerValue(props:PresentItemLinkCompProps)
{
    const {id, type=PresentItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "itp_nm_" + idStr;
    switch(type)
    {
        case PresentItemLinkType.Image:
            return <PresentItemImage pageData={pageData} id={id} />
        default:
        case PresentItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}

export default function PresentItemLink(props:PresentItemLinkCompProps)
{
    const {id, pageData, type=PresentItemLinkType.Text} = props;
    if(type == PresentItemLinkType.Text)
        registerTooltipComponent("PresentItemTooltip", PresentItemTooltip);
    return (<>
        <a href={getUrl("presentitem",id, pageData) || ""} className={type == PresentItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="PresentItemTooltip"
        data-tooltip-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
