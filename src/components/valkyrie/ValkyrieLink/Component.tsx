import TranslatedString from "@components/language/TranslatedString/Component";
import { getUrl } from "@components/route_helpers_client";
import type { ValkyrieLinkCompProps } from "./helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import ValkyrieImage from "../ValkyrieImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";

export const ValkyrieTooltipRegister = () =>
{
    registerTooltipComponent("ValkyrieTooltip", ValkyrieTooltip);
}

const ValkyrieTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <ValkyrieImage id={parseInt(targetDataset.tooltipValkId || "")} />
}

export const ValkyrieLink = (props:ValkyrieLinkCompProps) =>
{
    const {id, pageData} = props;
    const valkIdStr = id.toString().padStart(4, '0');
    const valkStr = "vn_" + valkIdStr;
    return (<>
        <a href={getUrl("valkyrie", id, pageData) || ""} className="tooltipTarget"
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="ValkyrieTooltip"
        data-tooltip-valk-id={id} ><TranslatedString pageData={pageData} bank="master" id={valkStr} language="en" fallbackToJp={true} /></a>
    </>);
};
