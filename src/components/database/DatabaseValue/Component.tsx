import DateDisplay from "@components/date/DateDisplay";
import { getDatabaseValueData, type DatabaseValueCompProps } from "./helpers_client";
import type { DatabaseEntriesAll } from "../helpers_client";
import { DateDisplayType } from "@components/date/helpers_client";

export default function DatabaseValue<T extends DatabaseEntriesAll>(props:DatabaseValueCompProps<T>)
{
    const data = getDatabaseValueData(props);
    const content = data.value instanceof Date ? <DateDisplay date={data.value} type={props.display_type == "datefull" ? DateDisplayType.Full : DateDisplayType.Days }  /> : data.value
    return (
        <code className="tooltipTarget"
        data-pr-position="top"
        data-pr-at="center top-6"
        data-pr-my="center bottom"
        data-tooltip-type="TooltipSimpleText"
        data-tooltip-value={"database://"+props.database_name+"/"+data.path}
        style={{ cursor: 'pointer' }}>{content}</code>)
}