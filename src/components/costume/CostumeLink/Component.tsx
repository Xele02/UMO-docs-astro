import TranslatedString from "@components/language/TranslatedString/Component";
import { getUrl } from "@components/route_helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { CostumeImage } from "../CostumeImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { useStore } from "@nanostores/react";
import { $tooltipPageData } from '@components/tooltip/store'
import type { CostumeLinkCompProps } from "./helpers_client";
    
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

export const CostumeLink = (props:CostumeLinkCompProps) =>
{
    const {id, pageData} = props;
    const cosIdStr = id.toString().padStart(4, '0');
    const cosStr = "cos_" + cosIdStr;
    registerTooltipComponent("CostumeTooltip", CostumeTooltip)
    return (<>
        <a href={getUrl("costume",id, pageData) || ""} className="tooltipTarget"
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom" 
        data-tooltip-type="CostumeTooltip"
        data-tooltip-costume-id={id}><TranslatedString pageData={pageData} bank="master" id={cosStr} language="en" fallbackToJp={true} /></a>
    </>);
};
