import { sceneDbSchema, sceneDbSchemaPartial, type SceneDbSchema, type SceneDbSchemaPartial } from "./scene/scene.schema.ts";
import { divaDbSchema, divaDbSchemaPartial, type DivaDbSchema, type DivaDbSchemaPartial } from "./diva/diva.schema.ts";
import { costumeDbSchema, costumeDbSchemaPartial, type CostumeDbSchema, type CostumeDbSchemaPartial } from "./costume/costume.schema.ts";
import { valkyrieDbSchema, valkyrieDbSchemaPartial, type ValkyrieDbSchema, type ValkyrieDbSchemaPartial } from "./valkyrie/valkyrie.schema.ts";
import { musicDbSchema, musicDbSchemaPartial, type MusicDbSchema, type MusicDbSchemaPartial } from "./music/music.schema.ts";
import { snsDbSchema, snsDbSchemaPartial, type SnsDbSchema, type SnsDbSchemaPartial } from "./sns/sns.schema.ts";
import { systemDbSchema, systemDbSchemaPartial, type SystemDbSchema, type SystemDbSchemaPartial } from "./system/system.schema.ts";
import { adventureDbSchema, adventureDbSchemaPartial, type AdventureDbSchema, type AdventureDbSchemaPartial } from "./adventure/adventure.schema.ts";
import { event_storyDbSchema, event_storyDbSchemaPartial, type Event_storyDbSchema, type Event_storyDbSchemaPartial } from "./event_story/event_story.schema.ts";
import { ar_eventDbSchema, ar_eventDbSchemaPartial, type Ar_eventDbSchema, type Ar_eventDbSchemaPartial } from "./ar_event/ar_event.schema.ts";
import { ar_markerDbSchema, ar_markerDbSchemaPartial, type Ar_markerDbSchema, type Ar_markerDbSchemaPartial } from "./ar_marker/ar_marker.schema.ts";
import { event_score_aDbSchema, event_score_aDbSchemaPartial, type Event_score_aDbSchema, type Event_score_aDbSchemaPartial } from "./event_score_a/event_score_a.schema.ts";
import { gameDbSchema, gameDbSchemaPartial, type GameDbSchema, type GameDbSchemaPartial } from "./game/game.schema.ts";
import { emblemDbSchema, emblemDbSchemaPartial, type EmblemDbSchema, type EmblemDbSchemaPartial } from "./emblem/emblem.schema.ts";
import { grow_itemDbSchema, grow_itemDbSchemaPartial, type Grow_itemDbSchema, type Grow_itemDbSchemaPartial } from "./grow_item/grow_item.schema.ts";
import { sp_itemDbSchema, sp_itemDbSchemaPartial, type Sp_itemDbSchema, type Sp_itemDbSchemaPartial } from "./sp_item/sp_item.schema.ts";
import { uc_itemDbSchema, uc_itemDbSchemaPartial, type Uc_itemDbSchema, type Uc_itemDbSchemaPartial } from "./uc_item/uc_item.schema.ts";
import { vc_itemDbSchema, vc_itemDbSchemaPartial, type Vc_itemDbSchema, type Vc_itemDbSchemaPartial } from "./vc_item/vc_item.schema.ts";
import { compoDbSchema, compoDbSchemaPartial, type CompoDbSchema, type CompoDbSchemaPartial } from "./compo/compo.schema.ts";
import { energy_itemDbSchema, energy_itemDbSchemaPartial, type Energy_itemDbSchema, type Energy_itemDbSchemaPartial } from "./energy_item/energy_item.schema.ts";
import { tipsDbSchema, tipsDbSchemaPartial, type TipsDbSchema, type TipsDbSchemaPartial } from "./tips/tips.schema.ts";
import { gacha_ticketDbSchema, gacha_ticketDbSchemaPartial, type Gacha_ticketDbSchema, type Gacha_ticketDbSchemaPartial } from "./gacha_ticket/gacha_ticket.schema.ts";
import { episodeDbSchema, episodeDbSchemaPartial, type EpisodeDbSchema, type EpisodeDbSchemaPartial } from "./episode/episode.schema.ts";
import { event_weekdayDbSchema, event_weekdayDbSchemaPartial, type Event_weekdayDbSchema, type Event_weekdayDbSchemaPartial } from "./event_weekday/event_weekday.schema.ts";
import { dropDbSchema, dropDbSchemaPartial, type DropDbSchema, type DropDbSchemaPartial } from "./drop/drop.schema.ts";
import { medalDbSchema, medalDbSchemaPartial, type MedalDbSchema, type MedalDbSchemaPartial } from "./medal/medal.schema.ts";
import { event_itemDbSchema, event_itemDbSchemaPartial, type Event_itemDbSchema, type Event_itemDbSchemaPartial } from "./event_item/event_item.schema.ts";
import { event_ticketDbSchema, event_ticketDbSchemaPartial, type Event_ticketDbSchema, type Event_ticketDbSchemaPartial } from "./event_ticket/event_ticket.schema.ts";
import { epi_itemDbSchema, epi_itemDbSchemaPartial, type Epi_itemDbSchema, type Epi_itemDbSchemaPartial } from "./epi_item/epi_item.schema.ts";
import { event_gacha_ticketDbSchema, event_gacha_ticketDbSchemaPartial, type Event_gacha_ticketDbSchema, type Event_gacha_ticketDbSchemaPartial } from "./event_gacha_ticket/event_gacha_ticket.schema.ts";
import { mv_ticketDbSchema, mv_ticketDbSchemaPartial, type Mv_ticketDbSchema, type Mv_ticketDbSchemaPartial } from "./mv_ticket/mv_ticket.schema.ts";
import { present_itemDbSchema, present_itemDbSchemaPartial, type Present_itemDbSchema, type Present_itemDbSchemaPartial } from "./present_item/present_item.schema.ts";
import { event_raid_itemDbSchema, event_raid_itemDbSchemaPartial, type Event_raid_itemDbSchema, type Event_raid_itemDbSchemaPartial } from "./event_raid_item/event_raid_item.schema.ts";
import { divaFbSchema, divaFbSchemaPartial, type DivaFbSchema, type DivaFbSchemaPartial } from "./diva/diva.fb.schema.ts";
import { costumeFbSchema, costumeFbSchemaPartial, type CostumeFbSchema, type CostumeFbSchemaPartial } from "./costume/costume.fb.schema.ts";
import { versionFbSchema, versionFbSchemaPartial, type VersionFbSchema, type VersionFbSchemaPartial } from "./version/version.fb.schema.ts";
import { valkyrieFbSchema, valkyrieFbSchemaPartial, type ValkyrieFbSchema, type ValkyrieFbSchemaPartial } from "./valkyrie/valkyrie.fb.schema.ts";
import { musicFbSchema, musicFbSchemaPartial, type MusicFbSchema, type MusicFbSchemaPartial } from "./music/music.fb.schema.ts";
import { snsFbSchema, snsFbSchemaPartial, type SnsFbSchema, type SnsFbSchemaPartial } from "./sns/sns.fb.schema.ts";
import { systemFbSchema, systemFbSchemaPartial, type SystemFbSchema, type SystemFbSchemaPartial } from "./system/system.fb.schema.ts";
import { adventureFbSchema, adventureFbSchemaPartial, type AdventureFbSchema, type AdventureFbSchemaPartial } from "./adventure/adventure.fb.schema.ts";
import { event_storyFbSchema, event_storyFbSchemaPartial, type Event_storyFbSchema, type Event_storyFbSchemaPartial } from "./event_story/event_story.fb.schema.ts";
import { sceneFbSchema, sceneFbSchemaPartial, type SceneFbSchema, type SceneFbSchemaPartial } from "./scene/scene.fb.schema.ts";
import { energy_itemFbSchema, energy_itemFbSchemaPartial, type Energy_itemFbSchema, type Energy_itemFbSchemaPartial } from "./energy_item/energy_item.fb.schema.ts";
import { grow_itemFbSchema, grow_itemFbSchemaPartial, type Grow_itemFbSchema, type Grow_itemFbSchemaPartial } from "./grow_item/grow_item.fb.schema.ts";
import { tipsFbSchema, tipsFbSchemaPartial, type TipsFbSchema, type TipsFbSchemaPartial } from "./tips/tips.fb.schema.ts";
import { episodeFbSchema, episodeFbSchemaPartial, type EpisodeFbSchema, type EpisodeFbSchemaPartial } from "./episode/episode.fb.schema.ts";
import { mv_ticketFbSchema, mv_ticketFbSchemaPartial, type Mv_ticketFbSchema, type Mv_ticketFbSchemaPartial } from "./mv_ticket/mv_ticket.fb.schema.ts";
import { present_itemFbSchema, present_itemFbSchemaPartial, type Present_itemFbSchema, type Present_itemFbSchemaPartial } from "./present_item/present_item.fb.schema.ts";
import { event_raid_itemFbSchema, event_raid_itemFbSchemaPartial, type Event_raid_itemFbSchema, type Event_raid_itemFbSchemaPartial } from "./event_raid_item/event_raid_item.fb.schema.ts";
import { z } from "zod";
export const schemaInfos:{database:{[key in DatabaseEntries]:{default:z.ZodTypeAny, partial:z.ZodTypeAny}}, fb:{[key in FbEntries]:{default:z.ZodTypeAny, partial:z.ZodTypeAny}}} = {
    database:{
    scene:{
      default:sceneDbSchema,
      partial:sceneDbSchemaPartial,
    },
diva:{
      default:divaDbSchema,
      partial:divaDbSchemaPartial,
    },
costume:{
      default:costumeDbSchema,
      partial:costumeDbSchemaPartial,
    },
valkyrie:{
      default:valkyrieDbSchema,
      partial:valkyrieDbSchemaPartial,
    },
music:{
      default:musicDbSchema,
      partial:musicDbSchemaPartial,
    },
sns:{
      default:snsDbSchema,
      partial:snsDbSchemaPartial,
    },
system:{
      default:systemDbSchema,
      partial:systemDbSchemaPartial,
    },
adventure:{
      default:adventureDbSchema,
      partial:adventureDbSchemaPartial,
    },
event_story:{
      default:event_storyDbSchema,
      partial:event_storyDbSchemaPartial,
    },
ar_event:{
      default:ar_eventDbSchema,
      partial:ar_eventDbSchemaPartial,
    },
ar_marker:{
      default:ar_markerDbSchema,
      partial:ar_markerDbSchemaPartial,
    },
event_score_a:{
      default:event_score_aDbSchema,
      partial:event_score_aDbSchemaPartial,
    },
game:{
      default:gameDbSchema,
      partial:gameDbSchemaPartial,
    },
emblem:{
      default:emblemDbSchema,
      partial:emblemDbSchemaPartial,
    },
grow_item:{
      default:grow_itemDbSchema,
      partial:grow_itemDbSchemaPartial,
    },
sp_item:{
      default:sp_itemDbSchema,
      partial:sp_itemDbSchemaPartial,
    },
uc_item:{
      default:uc_itemDbSchema,
      partial:uc_itemDbSchemaPartial,
    },
vc_item:{
      default:vc_itemDbSchema,
      partial:vc_itemDbSchemaPartial,
    },
compo:{
      default:compoDbSchema,
      partial:compoDbSchemaPartial,
    },
energy_item:{
      default:energy_itemDbSchema,
      partial:energy_itemDbSchemaPartial,
    },
tips:{
      default:tipsDbSchema,
      partial:tipsDbSchemaPartial,
    },
gacha_ticket:{
      default:gacha_ticketDbSchema,
      partial:gacha_ticketDbSchemaPartial,
    },
episode:{
      default:episodeDbSchema,
      partial:episodeDbSchemaPartial,
    },
event_weekday:{
      default:event_weekdayDbSchema,
      partial:event_weekdayDbSchemaPartial,
    },
drop:{
      default:dropDbSchema,
      partial:dropDbSchemaPartial,
    },
medal:{
      default:medalDbSchema,
      partial:medalDbSchemaPartial,
    },
event_item:{
      default:event_itemDbSchema,
      partial:event_itemDbSchemaPartial,
    },
event_ticket:{
      default:event_ticketDbSchema,
      partial:event_ticketDbSchemaPartial,
    },
epi_item:{
      default:epi_itemDbSchema,
      partial:epi_itemDbSchemaPartial,
    },
event_gacha_ticket:{
      default:event_gacha_ticketDbSchema,
      partial:event_gacha_ticketDbSchemaPartial,
    },
mv_ticket:{
      default:mv_ticketDbSchema,
      partial:mv_ticketDbSchemaPartial,
    },
present_item:{
      default:present_itemDbSchema,
      partial:present_itemDbSchemaPartial,
    },
event_raid_item:{
      default:event_raid_itemDbSchema,
      partial:event_raid_itemDbSchemaPartial,
    },

    },
    fb:{diva:{
      default:divaFbSchema,
      partial:divaFbSchemaPartial,
    },
costume:{
      default:costumeFbSchema,
      partial:costumeFbSchemaPartial,
    },
version:{
      default:versionFbSchema,
      partial:versionFbSchemaPartial,
    },
valkyrie:{
      default:valkyrieFbSchema,
      partial:valkyrieFbSchemaPartial,
    },
music:{
      default:musicFbSchema,
      partial:musicFbSchemaPartial,
    },
sns:{
      default:snsFbSchema,
      partial:snsFbSchemaPartial,
    },
system:{
      default:systemFbSchema,
      partial:systemFbSchemaPartial,
    },
adventure:{
      default:adventureFbSchema,
      partial:adventureFbSchemaPartial,
    },
event_story:{
      default:event_storyFbSchema,
      partial:event_storyFbSchemaPartial,
    },
scene:{
      default:sceneFbSchema,
      partial:sceneFbSchemaPartial,
    },
energy_item:{
      default:energy_itemFbSchema,
      partial:energy_itemFbSchemaPartial,
    },
grow_item:{
      default:grow_itemFbSchema,
      partial:grow_itemFbSchemaPartial,
    },
tips:{
      default:tipsFbSchema,
      partial:tipsFbSchemaPartial,
    },
episode:{
      default:episodeFbSchema,
      partial:episodeFbSchemaPartial,
    },
mv_ticket:{
      default:mv_ticketFbSchema,
      partial:mv_ticketFbSchemaPartial,
    },
present_item:{
      default:present_itemFbSchema,
      partial:present_itemFbSchemaPartial,
    },
event_raid_item:{
      default:event_raid_itemFbSchema,
      partial:event_raid_itemFbSchemaPartial,
    },
}}
  export interface DatabaseData {  scene:SceneDbSchema,
  diva:DivaDbSchema,
  costume:CostumeDbSchema,
  valkyrie:ValkyrieDbSchema,
  music:MusicDbSchema,
  sns:SnsDbSchema,
  system:SystemDbSchema,
  adventure:AdventureDbSchema,
  event_story:Event_storyDbSchema,
  ar_event:Ar_eventDbSchema,
  ar_marker:Ar_markerDbSchema,
  event_score_a:Event_score_aDbSchema,
  game:GameDbSchema,
  emblem:EmblemDbSchema,
  grow_item:Grow_itemDbSchema,
  sp_item:Sp_itemDbSchema,
  uc_item:Uc_itemDbSchema,
  vc_item:Vc_itemDbSchema,
  compo:CompoDbSchema,
  energy_item:Energy_itemDbSchema,
  tips:TipsDbSchema,
  gacha_ticket:Gacha_ticketDbSchema,
  episode:EpisodeDbSchema,
  event_weekday:Event_weekdayDbSchema,
  drop:DropDbSchema,
  medal:MedalDbSchema,
  event_item:Event_itemDbSchema,
  event_ticket:Event_ticketDbSchema,
  epi_item:Epi_itemDbSchema,
  event_gacha_ticket:Event_gacha_ticketDbSchema,
  mv_ticket:Mv_ticketDbSchema,
  present_item:Present_itemDbSchema,
  event_raid_item:Event_raid_itemDbSchema,

  }
  export interface DatabaseDataPartial {  scene?:SceneDbSchemaPartial,
  diva?:DivaDbSchemaPartial,
  costume?:CostumeDbSchemaPartial,
  valkyrie?:ValkyrieDbSchemaPartial,
  music?:MusicDbSchemaPartial,
  sns?:SnsDbSchemaPartial,
  system?:SystemDbSchemaPartial,
  adventure?:AdventureDbSchemaPartial,
  event_story?:Event_storyDbSchemaPartial,
  ar_event?:Ar_eventDbSchemaPartial,
  ar_marker?:Ar_markerDbSchemaPartial,
  event_score_a?:Event_score_aDbSchemaPartial,
  game?:GameDbSchemaPartial,
  emblem?:EmblemDbSchemaPartial,
  grow_item?:Grow_itemDbSchemaPartial,
  sp_item?:Sp_itemDbSchemaPartial,
  uc_item?:Uc_itemDbSchemaPartial,
  vc_item?:Vc_itemDbSchemaPartial,
  compo?:CompoDbSchemaPartial,
  energy_item?:Energy_itemDbSchemaPartial,
  tips?:TipsDbSchemaPartial,
  gacha_ticket?:Gacha_ticketDbSchemaPartial,
  episode?:EpisodeDbSchemaPartial,
  event_weekday?:Event_weekdayDbSchemaPartial,
  drop?:DropDbSchemaPartial,
  medal?:MedalDbSchemaPartial,
  event_item?:Event_itemDbSchemaPartial,
  event_ticket?:Event_ticketDbSchemaPartial,
  epi_item?:Epi_itemDbSchemaPartial,
  event_gacha_ticket?:Event_gacha_ticketDbSchemaPartial,
  mv_ticket?:Mv_ticketDbSchemaPartial,
  present_item?:Present_itemDbSchemaPartial,
  event_raid_item?:Event_raid_itemDbSchemaPartial,

  }
  
  export interface FbData
  {  diva:DivaFbSchema,
  costume:CostumeFbSchema,
  version:VersionFbSchema,
  valkyrie:ValkyrieFbSchema,
  music:MusicFbSchema,
  sns:SnsFbSchema,
  system:SystemFbSchema,
  adventure:AdventureFbSchema,
  event_story:Event_storyFbSchema,
  scene:SceneFbSchema,
  energy_item:Energy_itemFbSchema,
  grow_item:Grow_itemFbSchema,
  tips:TipsFbSchema,
  episode:EpisodeFbSchema,
  mv_ticket:Mv_ticketFbSchema,
  present_item:Present_itemFbSchema,
  event_raid_item:Event_raid_itemFbSchema,

  }

  export interface FbDataPartial
  {  diva?:DivaFbSchemaPartial,
  costume?:CostumeFbSchemaPartial,
  version?:VersionFbSchemaPartial,
  valkyrie?:ValkyrieFbSchemaPartial,
  music?:MusicFbSchemaPartial,
  sns?:SnsFbSchemaPartial,
  system?:SystemFbSchemaPartial,
  adventure?:AdventureFbSchemaPartial,
  event_story?:Event_storyFbSchemaPartial,
  scene?:SceneFbSchemaPartial,
  energy_item?:Energy_itemFbSchemaPartial,
  grow_item?:Grow_itemFbSchemaPartial,
  tips?:TipsFbSchemaPartial,
  episode?:EpisodeFbSchemaPartial,
  mv_ticket?:Mv_ticketFbSchemaPartial,
  present_item?:Present_itemFbSchemaPartial,
  event_raid_item?:Event_raid_itemFbSchemaPartial,

  }

  export const databaseEntries = ["scene", "diva", "costume", "valkyrie", "music", "sns", "system", "adventure", "event_story", "ar_event", "ar_marker", "event_score_a", "game", "emblem", "grow_item", "sp_item", "uc_item", "vc_item", "compo", "energy_item", "tips", "gacha_ticket", "episode", "event_weekday", "drop", "medal", "event_item", "event_ticket", "epi_item", "event_gacha_ticket", "mv_ticket", "present_item", "event_raid_item"] as const;
  export type DatabaseEntries = typeof databaseEntries[number];
  export const fbEntries = ["diva", "costume", "version", "valkyrie", "music", "sns", "system", "adventure", "event_story", "scene", "energy_item", "grow_item", "tips", "episode", "mv_ticket", "present_item", "event_raid_item"] as const;
  export type FbEntries = typeof fbEntries[number];