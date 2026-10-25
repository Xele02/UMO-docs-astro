import { databaseEntries, schemaInfos, type DatabaseData, type DatabaseEntries, type FbData, type FbEntries } from "@data/json/database/schema";
import { getCollection, getLiveCollection, type CollectionKey } from "astro:content";
import { databaseContentEntries, databaseContentSchema, type DatabaseContentSchema, type DatabaseContentEntries, type DatabaseEntriesAll, type DatabasesContainer, type DatabaseType } from "./helpers_client";

/*function assertNever(x: never): never {
    throw new Error(`Unknown database: ${x}`);
}*/

export async function getDatabaseData<T extends DatabaseContentEntries>(database_name:T):Promise<DatabaseContentSchema[T]>
export async function getDatabaseData<T extends DatabaseEntries>(database_name:T):Promise<DatabaseData[T]>
export async function getDatabaseData<T extends DatabaseEntriesAll>(database_name:T):Promise<DatabaseType<T>>
export async function getDatabaseData(database_name:DatabaseEntriesAll)
{
    if(databaseContentEntries.includes(database_name as DatabaseContentEntries))
    {
        //const data = await getCollection(database_name as CollectionKey);
        const data = await getLiveCollection(database_name as CollectionKey);
        const parsed = data.entries?.map(c => databaseContentSchema[database_name as DatabaseContentEntries].default.parse(c.data.json_data));
        if(!parsed)
            throw new Error(`Unknown database: ${database_name}`);
        return parsed;
    }
    else if(databaseEntries.includes(database_name as DatabaseEntries))
    {
        const module = await import(`../../data/json/database/${database_name}/${database_name}.data.json`);
        const parsed = schemaInfos.database[database_name as DatabaseEntries].default.parse(module);
        return parsed;
    }
    //return assertNever(database_name);
    throw new Error(`Unknown database: ${database_name}`);
}

type FilledDatabaseContainer<
  Prev extends Partial<DatabasesContainer>,
  Added extends readonly DatabaseEntriesAll[]
> = Prev & { [K in Added[number]]: DatabasesContainer[K] }

// function isMissingKey<
//   Prev extends Partial<DatabasesContainer>
// >(container: Prev, key: DatabaseEntriesAll): key is Exclude<DatabaseEntriesAll, keyof Prev> {
//   return !(key in container);
// }

export async function addDatabaseData<
    const TEntries extends readonly DatabaseEntriesAll[], 
    Cont extends Partial<DatabasesContainer>
>(dbContainer:Cont, database_list:TEntries) : Promise<FilledDatabaseContainer<
    Cont,
    TEntries
  >>
{
    const newEntries = database_list
      .filter((key): key is Exclude<TEntries[number], keyof Cont> =>
        !(key in dbContainer)
      )
      .map(async key => {
        const parsed = await getDatabaseData(key);
        return [key, parsed] as const;
      });
    return {
        ...dbContainer,
        ...Object.fromEntries((await Promise.all(newEntries))),
    } as FilledDatabaseContainer<Cont, TEntries>;
}

/*export async function addDatabaseData(pageData:PageData, database_list:DatabaseEntriesAll[])
{
    const missingKeys = database_list.filter(key => !pageData.database?.[key]);
    const newEntries = await Promise.all(
        missingKeys.map(async key => {
            const parsed = await getDatabaseData(key);
            return [key, parsed] as [string, unknown];
        })
    );
    return {...pageData,
        database:{
            ...pageData.database ?? {},
            ...Object.fromEntries(newEntries),
        }
    };
}*/

export async function getFbData<T extends FbEntries>(fb_name:T):Promise<FbData[T]>
{
    const module = await import(`../../data/json/database/${fb_name}/${fb_name}.fb.json`);
    const parsed = schemaInfos.fb[fb_name].default.parse(module)
    return parsed as Promise<FbData[T]>;
}

// export async function addFbData(pageData:PageData, fb_list:FbEntries[])
// {
//     const missingKeys = fb_list.filter(key => !pageData.fb?.[key]);
//     const newEntries = await Promise.all(
//         missingKeys.map(async key => {
//             const parsed = await getFbData(key);
//             return [key, parsed] as [string, unknown];
//         })
//     );
//     return {...pageData,
//         fb:{
//             ...pageData.fb ?? {},
//             ...Object.fromEntries(newEntries),
//         }
//     };
// }



export type FbContainer = {
    [K in FbEntries]:FbData[K]
}

type FilledFbContainer<
  Prev extends Partial<FbContainer>,
  Added extends readonly FbEntries[]
> = Prev & { [K in Added[number]]: FbContainer[K] }

export async function addFbData<
    const TEntries extends readonly FbEntries[], 
    Cont extends Partial<FbContainer>
>(fbContainer:Cont, fb_list:TEntries) : Promise<FilledFbContainer<
    Cont,
    TEntries
  >>
{
    const newEntries = fb_list
      .filter((key): key is Exclude<TEntries[number], keyof Cont> =>
        !(key in fbContainer)
      )
      .map(async key => {
        const parsed = await getFbData(key);
        return [key, parsed] as const;
      });
    return {
        ...fbContainer,
        ...Object.fromEntries((await Promise.all(newEntries))),
    } as FilledFbContainer<Cont, TEntries>;
}
