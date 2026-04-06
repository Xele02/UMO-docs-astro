import { pageDataCompoLinkSpec } from "@components/compo/CompoLink/helpers_client"
import { pageDataEmblemLinkSpec } from "@components/emblem/EmblemLink/helpers_client"
import { pageDataEnergyItemLinkSpec } from "@components/energyitem/EnergyItemLink/helpers_client"
import { pageDataEpisodeItemLinkSpec } from "@components/episodeitem/EpisodeItemLink/helpers_client"
import { pageDataEventItemLinkSpec } from "@components/eventitem/EventItemLink/helpers_client"
import { pageDataEventTicketLinkSpec } from "@components/eventticket/EventTicketLink/helpers_client"
import { pageDataGachaTicketLinkSpec } from "@components/gachaticket/GachaTicketLink/helpers_client"
import { pageDataEventGachaTicketLinkSpec } from "@components/eventgachaticket/EventGachaTicketLink/helpers_client"
import { pageDataGrowItemLinkSpec } from "@components/growitem/GrowItemLink/helpers_client"
import { pageDataMedalLinkSpec } from "@components/medal/MedalLink/helpers_client"
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { pageDataSceneItemLinkSpec } from "@components/scene/SceneItemLink/helpers_client"
import { pageDataSceneLinkSpec } from "@components/scene/SceneLink/helpers_client"
import { pageDataSpItemLinkSpec } from "@components/spitem/SpItemLink/helpers_client"
import { pageDataUcItemLinkSpec } from "@components/ucitem/UcItemLink/helpers_client"
import { pageDataVcItemLinkSpec } from "@components/vcitem/VcItemLink/helpers_client"
import type { ItemLinkType } from "./helpers_client2"
import { slugSpecBuilder } from "@components/route_helpers_client"
import { pageDataSnsTalkLinkSpec } from "@components/sns/SnsTalkLink"

const builder2 = new PageDataSpecBuilder()
    .addBuilder(pageDataGrowItemLinkSpec)
    .addBuilder(pageDataEpisodeItemLinkSpec)
    .addBuilder(pageDataEventItemLinkSpec)
    .addBuilder(pageDataEventTicketLinkSpec)
    .addBuilder(pageDataEventGachaTicketLinkSpec)
    .addBuilder(pageDataCompoLinkSpec)
    .addBuilder(pageDataEnergyItemLinkSpec)
    .addBuilder(pageDataMedalLinkSpec)
    .addBuilder(pageDataSpItemLinkSpec)
export const pageDataItemLinkSpec = new PageDataSpecBuilder()
    //.addSlug("items")
    .addBuilder(slugSpecBuilder["items"])
    .addBuilder(pageDataSceneItemLinkSpec)
    .addBuilder(pageDataSceneLinkSpec)
    .addBuilder(pageDataEmblemLinkSpec)
    .addBuilder(pageDataGachaTicketLinkSpec)
    .addBuilder(pageDataVcItemLinkSpec)
    .addBuilder(pageDataUcItemLinkSpec)
    .addBuilder(pageDataSnsTalkLinkSpec)
    .addBuilder(builder2)
    .addFlag("ItemLink")
type PageDataItemLink = PageDataSpecBuilderInfer<typeof pageDataItemLinkSpec>

export interface ItemLinkCompProps {
    id:number
    pageData:PageDataItemLink
    type?:ItemLinkType
}