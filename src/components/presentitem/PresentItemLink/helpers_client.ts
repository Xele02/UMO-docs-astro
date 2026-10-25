import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataPresentItemImageSpec } from "../PresentItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type PresentItemLinkType = ItemLinkType;
export const PresentItemLinkType = {...ItemLinkType}

export const pageDataPresentItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["presentitem"])
    .addFlag("PresentItemLink")
    .addBuilder(pageDataPresentItemImageSpec)
type PageDataPresentItemLink = PageDataSpecBuilderInfer<typeof pageDataPresentItemLinkSpec>

export interface PresentItemLinkCompProps {
    id:number
    pageData:PageDataPresentItemLink
    type?:PresentItemLinkType
}