import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataMedalImageSpec } from "../MedalImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type MedalLinkType = ItemLinkType;
export const MedalLinkType = {...ItemLinkType}

export const pageDataMedalLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["medal"])
    .addBuilder(pageDataMedalImageSpec)
    .addFlag("MedalLink")
type PageDataMedalLink = PageDataSpecBuilderInfer<typeof pageDataMedalLinkSpec>

export interface MedalLinkCompProps {
    id:number
    pageData:PageDataMedalLink
    type?:MedalLinkType
}