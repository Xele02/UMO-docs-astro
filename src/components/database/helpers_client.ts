import type { DeepKeyOf, DeepMerge, DeepPick } from "@components/helpers_client";
import { databaseEntries, type DatabaseData, type DatabaseEntries, type FbData, type FbEntries } from "@data/json/database/schema";
import { eventAprilFoolSchema, type EventAprilFoolSchema } from "@data/json/events/april_fool/schema";
import { eventBatteSchema, type EventBattleSchema } from "@data/json/events/battle/schema";
import { eventBoxGachaSchema, type EventBoxGachaSchema } from "@data/json/events/box_gacha/schema";
import { eventCollectionSchema, eventCollectionSchemaPartial, type EventCollectionSchema } from "@data/json/events/collection/schema";
import { eventMissionSchema, type EventMissionSchema } from "@data/json/events/mission/schema";
import { eventPresentCampaignSchema, type EventPresentCampaignSchema } from "@data/json/events/present_campaign/schema";
import { eventQuestSchema, type EventQuestSchema } from "@data/json/events/quest/schema";
import { eventRaidSchema, type EventRaidSchema } from "@data/json/events/raid/schema";
import { eventRaidLobbySchema, type EventRaidLobbySchema } from "@data/json/events/raid_lobby/schema";
import { eventScoreSchema, type EventScoreSchema } from "@data/json/events/score/schema";
import { eventSpSchema, type EventSpSchema } from "@data/json/events/sp/schema";
import { loginBonusSchemaSimple, type LoginBonusSchemaSimple } from "@data/json/login-bonus/schema";

export const databaseContentEntries = ["event_scores", "login_bonuses", "event_collections", "event_quests", "event_battles", "event_missions", "event_sps", "event_april_fools", "event_box_gachas", "event_present_campaigns", "event_raids", "event_raid_lobbys"] as const;
export const databaseContentPath = ["src/data/json/events/score", "src/data/json/login-bonus", "src/data/json/events/collection", "src/data/json/events/quest", "src/data/json/events/battle", "src/data/json/events/mission", "src/data/json/events/sp", "src/data/json/events/april_fool", "src/data/json/events/box_gacha", "src/data/json/events/present_campaign", "src/data/json/events/raid", "src/data/json/events/raid_lobby"];
export type DatabaseContentEntries = typeof databaseContentEntries[number];
export const databaseContentSchema = {
    event_scores:{
        default:eventScoreSchema,
        partial:eventScoreSchema.optional()
    },
    login_bonuses:{
        default:loginBonusSchemaSimple,
        partial:loginBonusSchemaSimple.optional(),
    },
    event_collections:{
        default:eventCollectionSchema,
        partial:eventCollectionSchemaPartial.optional(),
    },
    event_quests:{
        default:eventQuestSchema,
        partial:eventQuestSchema.optional(),
    },
    event_battles:{
        default:eventBatteSchema,
        partial:eventBatteSchema.optional()
    },
    event_missions:{
        default:eventMissionSchema,
        partial:eventMissionSchema.optional()
    },
    event_sps:{
        default:eventSpSchema,
        partial:eventSpSchema.optional()
    },
    event_april_fools:{
        default:eventAprilFoolSchema,
        partial:eventAprilFoolSchema.optional()
    },
    event_box_gachas:{
        default:eventBoxGachaSchema,
        partial:eventBoxGachaSchema.optional()
    },
    event_present_campaigns:{
        default:eventPresentCampaignSchema,
        partial:eventPresentCampaignSchema.optional()
    },
    event_raids:{
        default:eventRaidSchema,
        partial:eventRaidSchema.optional()
    },
    event_raid_lobbys:{
        default:eventRaidLobbySchema,
        partial:eventRaidLobbySchema.optional()
    }
}
export interface DatabaseContentSchema {
    event_scores:EventScoreSchema[],
    login_bonuses:LoginBonusSchemaSimple[],
    event_collections:EventCollectionSchema[],
    event_quests:EventQuestSchema[],
    event_battles:EventBattleSchema[],
    event_missions:EventMissionSchema[],
    event_sps:EventSpSchema[],
    event_april_fools:EventAprilFoolSchema[],
    event_box_gachas:EventBoxGachaSchema[],
    event_present_campaigns:EventPresentCampaignSchema[],
    event_raids:EventRaidSchema[],
    event_raid_lobbys:EventRaidLobbySchema[],
}

export const gachaList = ["debut", "decal", "service", "special1", "special2", "stepup"] as const;

export const databaseEntriesAll = [...databaseEntries, ...databaseContentEntries] as const;
export type DatabaseEntriesAll = DatabaseEntries | DatabaseContentEntries;

export type DatabaseType<K extends DatabaseEntriesAll> = K extends DatabaseContentEntries ? DatabaseContentSchema[K] : K extends DatabaseEntries ? DatabaseData[K] : never

export type DatabasesContainer = {
    [K in DatabaseEntriesAll]:DatabaseType<K>
}

export type DatabasesContainerT<T extends readonly DatabaseEntriesAll[]> = {
    [K in T[number]]:DatabaseType<K>
}

export type FbContainerT<T extends readonly FbEntries[]> = {
    [K in T[number]]:FbData[K]
}

export type PageDataDatabase<Entries extends readonly DatabaseEntriesAll[]> = {
  database:
  {
    [K in Entries[number]]:DatabaseType<K>
  }
}

export type PageDataDatabaseDeepPickArray<Entry extends DatabaseEntriesAll, TKey extends DeepKeyOf<DatabaseType<Entry>>[], Res = {}> = 
  TKey extends [infer Head, ...infer Tail]
    ? Head extends DeepKeyOf<DatabaseType<Entry>> 
      ? Tail extends DeepKeyOf<DatabaseType<Entry>>[]
        ? PageDataDatabaseDeepPickArray<Entry, Tail, DeepMerge<Res, PageDataDatabaseDeepPick<Entry, Head>>>
        : never 
      : never
    : TKey extends []
      ? Res
      : TKey extends (infer U)[]
        ? U extends DeepKeyOf<DatabaseType<Entry>>
            ? DeepMerge<Res, PageDataDatabaseDeepPick<Entry, U>>
            : never
        : never

export type PageDataDatabaseDeepPickNoType<Entry extends DatabaseEntriesAll, TKey> = 
    [Entry] extends [any]
    ? 
        TKey extends DeepKeyOf<DatabaseType<Entry>> ? {
        database:{
            [K in Entry & DatabaseEntriesAll]:DeepPick<DatabaseType<Entry>, TKey>
        }
    } : never
    : never

export type PageDataDatabaseDeepPick<Entry extends DatabaseEntriesAll, TKey extends DeepKeyOf<DatabaseType<Entry>>> = {
    database:{
        [K in Entry & DatabaseEntriesAll]:DeepPick<DatabaseType<Entry>, TKey>
    }
}

export type PageDataFbDeepPickNoType<Entry extends FbEntries, TKey> = 
    TKey  extends DeepKeyOf<FbData[Entry]> ? {
    fb:{
        [K in Entry & FbEntries]:DeepPick<FbData[Entry], TKey>
    }
} : never

export type PageDataFbDeepPick<Entry extends FbEntries, TKey extends DeepKeyOf<FbData[Entry]>> = {
    fb:{
        [K in Entry & FbEntries]:DeepPick<FbData[Entry], TKey>
    }
}

export type PageDataFb<Entries extends readonly FbEntries[]> = {
  fb:{
    [K in Entries[number]]:FbData[K]
  }
}

export declare type DbPrimitive = string | number | boolean | null | undefined | Map<DbPrimitive, DbValue>;
export declare type DbValue = DbPrimitive | DbObject | DbArray;
export declare type DbObject = {
    [member: string]: DbValue;
};
export declare type DbArray = DbValue[];

/*export function getDatabaseValueFromData(data:DbValue | undefined, path:string, database_name:string)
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
            if(value instanceof Map)
            {
                const v = value.get(p);
                if(v)
                {
                    value = v;
                    continue;
                }
                const pInt = parseInt(p);
                if(pInt)
                {
                    const v = value.get(pInt);
                    if(v)
                    {
                        value = v;
                        continue;
                    }
                }
                const matchingKey = value.keys().find(key =>
                {
                    if(typeof(key) == "string")
                        return key.startsWith(p)
                    return false;
                });
                if(matchingKey)
                {
                    value = value.get(matchingKey)
                    continue;
                }
            }
            else
            {
                var tmp:[key:string, val:any][] = Object.entries(value);
                if(tmp.length > 0 && tmp[0][1] && typeof(tmp[0][1]) == "object" && "key" in tmp[0][1] && "value" in tmp[0][1])
                {
                    // Still used?
                    value = tmp.find(([_, c]) => c.key == p)?.[1].value;
                    continue;
                }
                if(p in value)
                {
                    value = value[p];
                    continue;
                }
                else
                {
                    const matchingKey = Object.keys(value).find(key =>
                        key.startsWith(p)
                    );
                    if(matchingKey)
                    {
                        value = value[matchingKey]
                        continue;
                    }
                }
            }
        }
        if(return_error_func)
            return_error_func([p, path+' '+JSON.stringify(value)+' for type '+typeof(value)]);
        return undefined;
    }
    return value;
}

export function getFbValueFromData(data:DbObject | undefined, path:string, database_name:string)
{
    const return_error_func = ([p, path]:[p:string, path:string]) => {
        reportError('Missing fb value '+p+' in data.fb.'+database_name+'.'+path);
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
*/