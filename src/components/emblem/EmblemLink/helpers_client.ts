import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEmblemImageSpec } from "../EmblemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EmblemLinkType = ItemLinkType;
export const EmblemLinkType = {...ItemLinkType}

export const pageDataEmblemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["emblem"])
    .addBuilder(pageDataEmblemImageSpec)
    .addFlag("EmblemLink")
type PageDataEmblemLink = PageDataSpecBuilderInfer<typeof pageDataEmblemLinkSpec>

export interface EmblemLinkCompProps {
    id:number
    pageData:PageDataEmblemLink
    type?:EmblemLinkType
}