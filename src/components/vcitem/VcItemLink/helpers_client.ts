import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataVcItemImageSpec } from "../VcItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type VcItemLinkType = ItemLinkType;
export const VcItemLinkType = {...ItemLinkType}

export const pageDataVcItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["vcitem"])
    .addLanguage({master:["jp"]})
    .addBuilder(pageDataVcItemImageSpec)
    .addFlag("VcItemLink")
type PageDataVcItemLink = PageDataSpecBuilderInfer<typeof pageDataVcItemLinkSpec>

export interface VcItemLinkCompProps {
    id:number
    pageData:PageDataVcItemLink
    type?:VcItemLinkType
}