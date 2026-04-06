import { type PageDataFbDeepPick } from "../helpers_client";
import { reportError } from "@components/PageContext";
import type { FbData, FbEntries } from "@data/json/database/schema";
import { getValueFromPath, type DeepKeyOf } from "@components/helpers_client";

type PathOf<T extends FbEntries> = DeepKeyOf<FbData[T]>;

export interface FbValueProps<T extends FbEntries>
{
    database_name:T,
    path:PathOf<T>,
    display_type?:string
    indexes?:(number|string)[],
}

type PageDataFbValue<T extends FbEntries> = PageDataFbDeepPick<T, PathOf<T>>

export interface FbValueCompProps<T extends FbEntries> extends FbValueProps<T>
{
    pageData:PageDataFbValue<T>;
}

export interface FbValueData
{
    path:string,
    value:string|Date,
}

/*function getFbData<T extends FbEntries, U extends PageDataFbDeepPick<T, DeepKeyOf<FbData[T]>>>(pageData:U, fb_name:T):DeepPick<FbData[T], DeepKeyOf<FbData[T]>>
{
    return pageData.fb[fb_name];
}*/

export function getFbValueData<T extends FbEntries>(props: FbValueCompProps<T>) : FbValueData
{
    const found_data = getValueFromPath(props.pageData.fb[props.database_name], props.path as DeepKeyOf<PageDataFbValue<T>["fb"][T]>, undefined, props.indexes);
    if(found_data.value === undefined)
    {
        reportError('FbValue: Missing data.fb['+found_data.path+']');
        return {path:found_data.path, value:""};
    }

    var value:any = found_data.value;
    if(typeof(value) == "object")
    {
        value = JSON.stringify(value)
    }
    if(typeof(value) == "boolean")
    {
        value = value ? "true" : "false"
    }
    else if(props.display_type == "date")
    {
        value = new Date(parseInt(value) * 1000);
    }
    return {
        path:found_data.path,
        value:value
    }
}
