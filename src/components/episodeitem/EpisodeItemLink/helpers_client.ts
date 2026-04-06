import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEpisodeItemImageSpec } from "../EpisodeItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EpisodeItemLinkType = ItemLinkType;
export const EpisodeItemLinkType = {...ItemLinkType}

export const pageDataEpisodeItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["episodeitem"])
    .addFlag("EpisodeItemLink")
    .addBuilder(pageDataEpisodeItemImageSpec)
type PageDataEpisodeItemLink = PageDataSpecBuilderInfer<typeof pageDataEpisodeItemLinkSpec>

export interface EpisodeItemLinkCompProps {
    id:number
    pageData:PageDataEpisodeItemLink
    type?:EpisodeItemLinkType
}