import "primereact/resources/themes/lara-light-cyan/theme.css";
import { reportError } from './PageContext';
import type { JSONArray, JSONObject, JSONPrimitive, JSONValue } from "@metrichor/jmespath";

type ArrayToIndexedObjectResult<T> =
  T extends JSONArray ? JSONObject :
  T extends JSONObject ? JSONObject :
  T extends JSONPrimitive ? JSONPrimitive :
  never;

export function arrayToIndexedObject<T extends JSONValue>(input: T): ArrayToIndexedObjectResult<T> {
  if (Array.isArray(input)) {
    const result: JSONObject = {};
    input.forEach((value, index) => {
      result[index.toString()] = arrayToIndexedObject(value);
    });
    return result as ArrayToIndexedObjectResult<T>;
  }

  if (input !== null && typeof input === "object") {
    const result: JSONObject = {};
    for (const [key, value] of Object.entries(input)) {
      result[key] = arrayToIndexedObject(value);
    }
    return result as ArrayToIndexedObjectResult<T>;
  }

  return input as unknown as ArrayToIndexedObjectResult<T>;
}

export function filterArray(input: JSONObject, filter:Function): JSONObject
{
    return Object.fromEntries(Object.entries(input).filter(([key, value]:[key:string, value:JSONValue]) => filter(key, value)));
}

/*export function getDatabaseValue(database_name, path)
{
    const data = require("@site/static/data/database/"+database_name+"/"+database_name+".data.json");
    return getDatabaseValueFromData(data, path)
}*/
// /*export function getFBValue(database_name, path)
// {
//     const data = require("@site/static/data/database/"+database_name+"/"+database_name+".fb.json");
//     return getFBValueFromData(data, path)
// }*/

export function getFBValueFromData(data:JSONObject, path:string, database_name:string)
{
    const return_error_func = ([p, path]:[p:string, path:string]) => {
        reportError('Missing database value '+p+' in data.database.'+database_name+'.'+path);
    };
    const splitPath = path.toString().split('/');
    var value:any = data;
    for(var p of splitPath)
    {
        if(p == ".")
            continue;
        if(Array.isArray(value))
        {
            const idx = parseInt(p);
            value = value[idx];
            continue;
        }
        else if(typeof(value) == "object")
        {
            if(p in value)
            {
                value = value[p];
                continue;
            }
        }
        if(return_error_func)
            return_error_func([p, path]);
        return undefined;
    }
    return value;
}

// export const DatabaseValue = ({database_name, path, display_type, data_}:{database_name:string, path:string, display_type?:string, data_:PageData}) =>
// {
//     if(!data_)
//         reportError('DatabaseValue: Missing data');
//     else if(!data_.database)
//         reportError('DatabaseValue: Missing data.database'+JSON.stringify(data_)); //  
//     else if(!data_.database?.[database_name])
//         reportError('DatabaseValue: Missing data.database['+database_name+']');

//     const data = data_?.database?.[database_name];

//     var value:any = getDatabaseValueFromData(data, path, database_name);
//     if(value === undefined)
//         return <>Value not found for {path}</>
//     if(typeof(value) == "object")
//     {
//         value = JSON.stringify(value)
//     }
//     else if(display_type == "date")
//     {
//         value = new Date(parseInt(value) * 1000).toLocaleDateString(undefined, {dateStyle:'short'});
//     }
//     return (<><code className="tooltipTarget"
//         data-pr-position="top"
//         data-pr-at="center top-6"
//         data-pr-my="center bottom"
//         data-tooltip-type="TooltipSimpleText"
//         data-tooltip-value={"database://"+database_name+"/"+path}
//         style={{ cursor: 'pointer' }}>{value}</code></>);
// }
