import TranslatedString from "@components/language/TranslatedString/Component";
import { getUrl } from "@components/route_helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { CostumeImage } from "../CostumeImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { useStore } from "@nanostores/react";
import { $tooltipPageData } from '@components/tooltip/store'
import { CostumeLinkType, type CostumeLinkCompProps } from "./helpers_client";
import { getCostumeInfo } from "../helpers_client";
    
export const CostumeTooltipRegister = () =>
{
    registerTooltipComponent("CostumeTooltip", CostumeTooltip);
}

interface DOMStringMapTooltipCostume extends DOMStringMapTooltip {
    tooltipDivaId:string;
}

const CostumeTooltip = (targetDataset:DOMStringMapTooltipCostume) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <CostumeImage id={parseInt(targetDataset.tooltipCostumeId || "")} pageData={pageData} />
}

function getLinkInnerValue(props:CostumeLinkCompProps)
{
    const costumeInfo = getCostumeInfo(props, props.pageData);
    if(!costumeInfo)
    {
        reportError('Missing costume info for '+props.id+' '+props.color);
        return null;
    }
    const {type=CostumeLinkType.Text, pageData} = props;
    const cosIdStr = costumeInfo.id.toString().padStart(4, '0');
    const cosStr = "cos_" + cosIdStr;
    switch(type)
    {
        case CostumeLinkType.Image:
            return <CostumeImage {...costumeInfo} pageData={pageData} type={props.innerType} />
        default:
        case CostumeLinkType.Text:
            return <TranslatedString pageData={pageData} bank="master" id={cosStr} language="en" fallbackToJp={true} />
    }
}

export const CostumeLink = (props:CostumeLinkCompProps) =>
{
    const costumeInfo = getCostumeInfo(props, props.pageData);
    if(!costumeInfo)
    {
        reportError('Missing costume info for '+props.id+' '+props.color);
        return null;
    }
    const {pageData} = props;
    registerTooltipComponent("CostumeTooltip", CostumeTooltip)
    return (<>
        <a href={getUrl("costume",costumeInfo.id, pageData) || ""} className="tooltipTarget"
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom" 
        data-tooltip-type="CostumeTooltip"
        data-tooltip-costume-id={costumeInfo.id}>{getLinkInnerValue(props)}</a>
    </>);
};
