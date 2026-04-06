import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataUcItemImageSpec } from "../UcItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type UcItemLinkType = ItemLinkType;
export const UcItemLinkType = {...ItemLinkType}

export const pageDataUcItemLinkSpec = new PageDataSpecBuilder()
    .addLanguage({master:["jp"]})
    .addBuilder(slugSpecBuilder["ucitem"])
    .addBuilder(pageDataUcItemImageSpec)
    .addFlag("UcItemLink")
type PageDataUcItemLink = PageDataSpecBuilderInfer<typeof pageDataUcItemLinkSpec>

export interface UcItemLinkCompProps {
    id:number
    pageData:PageDataUcItemLink
    type?:UcItemLinkType
}