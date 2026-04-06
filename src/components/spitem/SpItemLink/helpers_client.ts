import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataSpItemImageSpec } from "../SpItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type SpItemLinkType = ItemLinkType;
export const SpItemLinkType = {...ItemLinkType}

export const pageDataSpItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["spitem"])
    .addBuilder(pageDataSpItemImageSpec)
    .addFlag("SpItemLink")
type PageDataSpItemLink = PageDataSpecBuilderInfer<typeof pageDataSpItemLinkSpec>

export interface SpItemLinkCompProps {
    id:number
    pageData:PageDataSpItemLink
    type?:SpItemLinkType
}