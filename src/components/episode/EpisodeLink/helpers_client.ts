import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EpisodeLinkType = ItemLinkType;
export const EpisodeLinkType = {...ItemLinkType}

export const pageDataEpisodeLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["episode"])
    .addFlag("EpisodeLink")
type PageDataEpisodeLinkComp = PageDataSpecBuilderInfer<typeof pageDataEpisodeLinkSpec>

export interface EpisodeLinkCompProps {
    id:number
    pageData:PageDataEpisodeLinkComp
    type?:EpisodeLinkType
}