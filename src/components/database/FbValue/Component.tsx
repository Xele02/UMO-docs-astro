import DateDisplay from "@components/date/DateDisplay";
import { getFbValueData, type FbValueCompProps } from "./helpers_client";
import type { FbEntries } from "@data/json/database/schema";

export default function FbValue<T extends FbEntries>(props:FbValueCompProps<T>)
{
    const data = getFbValueData(props);
    const content = data.value instanceof Date ? <DateDisplay date={data.value} /> : data.value
    return (
        <code className="tooltipTarget"
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="TooltipSimpleText"
        data-tooltip-value={"fb://"+props.database_name+"/"+props.path}
        style={{ cursor: 'pointer' }}>{content}</code>)
}