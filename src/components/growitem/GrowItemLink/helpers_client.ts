import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataGrowItemImageSpec } from "../GrowItemImage/helpers_client";
import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type GrowItemLinkType = ItemLinkType;
export const GrowItemLinkType = {...ItemLinkType}

export const pageDataGrowItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["growitem"])
    .addBuilder(pageDataGrowItemImageSpec)
    .addFlag("GrowItemLink")
type PageDataGrowItemLink = PageDataSpecBuilderInfer<typeof pageDataGrowItemLinkSpec>

export interface GrowItemLinkCompProps {
    id:number
    pageData:PageDataGrowItemLink
    type?:GrowItemLinkType
}