import { type DatabaseEntriesAll, type DatabaseType, type PageDataDatabaseDeepPick } from "../helpers_client";
import { reportError } from "@components/PageContext";
import { getValueFromPath, type DeepKeyOf } from "@components/helpers_client";

type PathOf<T extends DatabaseEntriesAll> = [T] extends [any] ? DeepKeyOf<DatabaseType<T>> : never;

export type DatabaseValueProps<T extends DatabaseEntriesAll> =
{
    database_name:T,
    path:PathOf<T>,
    display_type?:string,
    indexes?:(number|string)[],
    missing_value?:(number|string)
}

type PageDataDatabaseValue<T extends DatabaseEntriesAll> = PageDataDatabaseDeepPick<T, PathOf<T>>

export type DatabaseValueCompProps<T extends DatabaseEntriesAll> = DatabaseValueProps<T> &
{ 
    pageData:PageDataDatabaseValue<T>;//PageDataDatabase<[T]>;
}

export interface DatabaseValueData
{
    path:string,
    value:string|Date
}

function getDatabaseData<T extends DatabaseEntriesAll>(pageData:PageDataDatabaseValue<T>, database_name:T):PageDataDatabaseValue<T>["database"][T]
{
    return pageData.database[database_name];
}

export function getDatabaseValueData<T extends DatabaseEntriesAll>(props: DatabaseValueCompProps<T>) : DatabaseValueData
{
    const found_data = getValueFromPath(getDatabaseData(props.pageData, props.database_name), props.path as DeepKeyOf<PageDataDatabaseValue<T>["database"][T]>, undefined, props.indexes);
    if(found_data.value === undefined)
    {
        reportError('DatabaseValue: Missing data.database['+found_data.path+']');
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
    else if(props.display_type == "date" || props.display_type == "datefull")
    {
        if(value > 0)
            value = new Date(parseInt(value) * 1000);
    }
    return {
        path:found_data.path,
        value:value
    }
}
