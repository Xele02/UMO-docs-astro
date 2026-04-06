import { getUrl } from "@components/route_helpers_client";
import { SceneItemLinkType, type SceneItemLinkCompProps } from "./helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import SceneItemImage from "../SceneItemImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
import TranslatedString from "@components/language/TranslatedString/Component";

export const SceneItemTooltipRegister = () =>
{
    registerTooltipComponent("SceneItemTooltip", SceneItemTooltip);
}

const SceneItemTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <SceneItemImage id={parseInt(targetDataset.tooltipValkId || "")} pageData={pageData} />
}

function getLinkInnerValue(props:SceneItemLinkCompProps)
{
    const {id, type=SceneItemLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "sn_" + idStr;
    switch(type)
    {
        case SceneItemLinkType.Image:
            return <SceneItemImage pageData={pageData} id={id} />
        default:
        case SceneItemLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}
export const SceneItemLink = (props:SceneItemLinkCompProps) =>
{
    const {id, pageData, type=SceneItemLinkType.Text} = props;
    return (<>
        <a href={getUrl("scene", 0, pageData) || ""} className={type == SceneItemLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="SceneItemTooltip"
        data-tooltip-valk-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
