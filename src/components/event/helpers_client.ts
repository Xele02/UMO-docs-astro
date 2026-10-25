import { pageDataAdventureLinkSpec } from "@components/adventure/AdventureLink"
import { pageDataGetAdventureFileIdSpec } from "@components/adventure/helpers_client"
import type { DatabaseEntriesAll, DatabaseType, PageDataDatabase } from "@components/database/helpers_client"
import { pageDataItemLinkSpec } from "@components/item/ItemLink/helpers_client"
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { pageDataEventTicketLinkSpec } from "@components/eventticket/EventTicketLink/helpers_client"
import { pageDataFreeMusicsFilterListSpec } from '@components/music/FreeMusicsFilterList/Component.astro';
import type { DeepKeyOf } from "@components/helpers_client"


export const eventDatabases = ["event_scores", "event_collections", "event_quests", "event_battles", "event_missions", "event_sps", "event_april_fools", "event_box_gachas", "event_present_campaigns", "event_raids", "event_raid_lobbys"] as const;
export type EventDatabases = typeof eventDatabases[number];


export type InfoTableType<T extends EventDatabases> = {
  name:string,
  path:DeepKeyOf<DatabaseType<T>>,
  display_type?:string,
  is_list?:boolean
}

export const pageDataEventSettingsSpec = (
    new PageDataSpecBuilder()
    .addBuilder(pageDataGetAdventureFileIdSpec)
    .addBuilder(pageDataAdventureLinkSpec)
    .addBuilder(pageDataItemLinkSpec)
    .addBuilder(pageDataEventTicketLinkSpec)
    .addBuilder(pageDataFreeMusicsFilterListSpec)
    .addFlag("EventSettings"))

export type PageDataEventSettings = PageDataSpecBuilderInfer<typeof pageDataEventSettingsSpec>


export type EventSettingsProps<T extends EventDatabases> = {
    database:T,
    data:InfoTableType<T>[],
    pageData:PageDataEventSettings & PageDataDatabase<[T]>,
    eventIdx:number
}

export type EventPointRewardsType = {
    id:number,
    point:number,
    pickup:boolean,
    rewards:{
        item_id:number,
        count:number,
        reward_id:number,
        limit?:number
    }[]
}[]

export const pageDataEventPointRewardsSpec = (
    new PageDataSpecBuilder()
    .addBuilder(pageDataItemLinkSpec)
    .addFlag("EventPointRewards"))

export type PageDataEventPointRewards = PageDataSpecBuilderInfer<typeof pageDataEventPointRewardsSpec>

export type EventPointRewardsProps<T extends EventDatabases> = {
    database:T,
    data:EventPointRewardsType,
    pageData:PageDataEventPointRewards & PageDataDatabase<[T]>,
    eventIdx:number
}

export type EventRankingRewardsType = {
    ranking_threshold:number,
    rewards:{
        item_id:number,
        number:number
    }[]
}[]

export const pageDataEventRankingRewardsSpec = (
    new PageDataSpecBuilder()
    .addBuilder(pageDataItemLinkSpec)
    .addFlag("EventRankingRewards"))

export type PageDataEventRankingRewards = PageDataSpecBuilderInfer<typeof pageDataEventRankingRewardsSpec>

export type EventRankingRewardsProps<T extends EventDatabases> = {
    database:T,
    data:EventRankingRewardsType,
    pageData:PageDataEventRankingRewards & PageDataDatabase<[T]>,
    eventIdx:number
    display_type:string
    data_name:"rewards"|"song_rewards"
}

export type EventMissionsType = {
    desc:string,
    desc_balloon?:string,
    enabled:number,
    LMPPENOILPF:number,
    id:number,
    type:number,
    group?:number,
    target_music_type:number,
    target_music_condition_id:number,
    target_difficulty_type:number,
    target_unit_type:number,
    target_unit_condition_id:number,
    target_unit_condition_value:number,
    target_clear_type:number,
    target_clear_condition_id:number,
    target_clear_condition_value:number,
    target_clear_count:number,
    target_next_music?:number,
    OOLNFBFBONH?:number,
    JAFIPGKNCAA?:number,
    JJALDEPKCIJ?:number,
    HJNLDPMJFLB?:number,
    item_id:number,
    item_count:number,
    slt:number,
    slt2:number,
    link_quest_id:number,
    order:number,
    opened_at:number,
    close_at:number,
    is_limited?:boolean
}[]

export const pageDataEventMissionsSpec = (
    new PageDataSpecBuilder()
    .addBuilder(pageDataItemLinkSpec)
    .addFlag("EventMissions"))

export type PageDataEventMissions = PageDataSpecBuilderInfer<typeof pageDataEventMissionsSpec>

export type EventMissionsProps<T extends EventDatabases> = {
    database:T,
    data:EventMissionsType,
    pageData:PageDataEventMissions & PageDataDatabase<[T]>,
    eventIdx:number
}
