import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataCompoImageSpec } from "../CompoImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type CompoLinkType = ItemLinkType;
export const CompoLinkType = {...ItemLinkType}

export const pageDataCompoLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["compo"])
    .addFlag("CompoLink")
    .addBuilder(pageDataCompoImageSpec)
type PageDataCompoLink = PageDataSpecBuilderInfer<typeof pageDataCompoLinkSpec>

export interface CompoLinkCompProps {
    id:number
    pageData:PageDataCompoLink
    type?:CompoLinkType
}