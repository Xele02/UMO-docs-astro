import DivaImage from "../DivaImage/Component";
import TranslatedString from "@components/language/TranslatedString/Component";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { getUrl } from "@components/route_helpers_client";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { DivaLinkType, type DivaLinkCompProps } from "./helpers_client";
    
export const DivaTooltipRegister = () =>
{
    registerTooltipComponent("DivaTooltip", DivaTooltip);
}

interface DOMStringMapTooltipDiva extends DOMStringMapTooltip {
    tooltipDivaId:string;
}

export const DivaTooltip: React.FC<DOMStringMapTooltipDiva> = (targetDataset:DOMStringMapTooltipDiva) =>
{
    return <DivaImage id={parseInt(targetDataset.tooltipDivaId)} />
}

function getLinkInnerValue(props:DivaLinkCompProps)
{
    const {divaId, type=DivaLinkType.Text, pageData} = props;
    const divaIdStr = divaId.toString().padStart(2, '0');
    const divaStr = "diva_" + divaIdStr;
    switch(type)
    {
        case DivaLinkType.Image:
            return <DivaImage id={divaId} />
        default:
        case DivaLinkType.Text:
            return <TranslatedString bank="master" id={divaStr} language="en" pageData={pageData} />
    }
}

export default function DivaLink(props:DivaLinkCompProps)
{
    const {divaId, pageData, type=DivaLinkType.Text} = props;
    if(type == DivaLinkType.Text)
        registerTooltipComponent("DivaTooltip", DivaTooltip);
    return (<>
        <a href={getUrl("diva",divaId, pageData) || ""} className={type == DivaLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="DivaTooltip"
        data-tooltip-diva-id={divaId} >{getLinkInnerValue(props)}</a>
    </>);
};
