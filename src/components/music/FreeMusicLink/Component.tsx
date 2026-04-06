import { getUrl } from "@components/route_helpers_client";
import { FreeMusicLinkType, FreeMusicTooltipType, type FreeMusicLinkCompProps } from "./helpers_client";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import FreeMusicImage from "../FreeMusicImage/Component";
import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import { $tooltipPageData } from '@components/tooltip/store'
import { useStore } from "@nanostores/react";
import { getMusicName } from "../helpers_client";
import DateDisplay from "@components/date/DateDisplay";

export const FreeMusicTooltipRegister = () =>
{
    registerTooltipComponent("FreeMusicTooltip", FreeMusicTooltip);
}

interface DOMStringMapTooltipFreeMusic extends DOMStringMapTooltip
{
    tooltipId:string,
    tooltipInnerType:string
}

const FreeMusicTooltip: React.FC<DOMStringMapTooltipFreeMusic> = (targetDataset:DOMStringMapTooltipFreeMusic) =>
{
    const pageData = useStore($tooltipPageData);
    if(!pageData)
        return <></>;
    if(targetDataset.tooltipInnerType == "Image")
        return <FreeMusicImage id={parseInt(targetDataset.tooltipId)} pageData={pageData} />
    else
        return getMusicName(pageData.database.music.GEAANLPDJBP[parseInt(targetDataset.tooltipId) - 1].DLAEJOBELBH, pageData);
}

function getLinkInnerValue(props:FreeMusicLinkCompProps)
{
    const {id, pageData, type=FreeMusicLinkType.Text} = props;
    switch(type)
    {
        case FreeMusicLinkType.Image:
            return <FreeMusicImage id={id} pageData={pageData} />
        case FreeMusicLinkType.TextDateId:
            return <>{props.id.toString()} (<DateDisplay date={pageData.fb.version.MFLNKKKEGJH.find(v => v.OFMGALJGDAO == pageData.database.music.GEAANLPDJBP[id - 1].IJEKNCDIIAE)?.IBDFJIDNDJH || 0} />)</>;
        default:
        case FreeMusicLinkType.Text:
            return getMusicName(pageData.database.music.GEAANLPDJBP[props.id - 1].DLAEJOBELBH || 0, pageData);
    }
}

export const FreeMusicLink = (props:FreeMusicLinkCompProps) =>
{
    const {id, pageData, tooltipType=FreeMusicTooltipType.Text} = props;
    registerTooltipComponent("FreeMusicTooltip", FreeMusicTooltip);
    return (<>
        <a href={getUrl("free-music", id, pageData) || ""} className={tooltipType != FreeMusicTooltipType.None ? "tooltipTarget":""}
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="FreeMusicTooltip"
        data-tooltip-id={id}
        data-tooltip-inner-type={tooltipType.toString()} >{getLinkInnerValue(props)}</a>
    </>);
};
