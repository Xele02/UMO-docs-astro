import { DateDisplayType } from "./helpers_client";


export default function DateDisplay({date, type=DateDisplayType.Days}:{date:Date|number, type?:DateDisplayType})
{
    const d = typeof(date) == "number" ? new Date(date * 1000) : date;

    if(type == DateDisplayType.Full)
        return <>{d.toLocaleString()}</>
    return <>{d.toLocaleDateString(undefined, {dateStyle:'short'})}</>
}