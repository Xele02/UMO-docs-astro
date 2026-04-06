import { getUrl } from "@components/route_helpers_client";
import { SceneLinkType, type SceneLinkCompProps } from "./helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import SceneImage from "../SceneImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
import TranslatedString from "@components/language/TranslatedString/Component";

export const SceneTooltipRegister = () =>
{
    registerTooltipComponent("SceneTooltip", SceneTooltip);
}

const SceneTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    return <SceneImage id={parseInt(targetDataset.tooltipValkId || "")} pageData={pageData} />
}

function getLinkInnerValue(props:SceneLinkCompProps)
{
    const {id, type=SceneLinkType.Text, pageData} = props;
    const idStr = id.toString().padStart(4, '0');
    const str = "sn_" + idStr;
    switch(type)
    {
        case SceneLinkType.Image:
            return <SceneImage pageData={pageData} id={id} />
        default:
        case SceneLinkType.Text:
            return <TranslatedString bank="master" id={str} language="jp" pageData={pageData} />
    }
}
export const SceneLink = (props:SceneLinkCompProps) =>
{
    const {id, pageData, type=SceneLinkType.Text} = props;
    return (<>
        <a href={getUrl("scene", id, pageData) || ""} className={type == SceneLinkType.Text?"tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="SceneTooltip"
        data-tooltip-valk-id={id} >{getLinkInnerValue(props)}</a>
    </>);
};
