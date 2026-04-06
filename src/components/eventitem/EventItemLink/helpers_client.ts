import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventItemImageSpec } from "../EventItemImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EventItemLinkType = ItemLinkType;
export const EventItemLinkType = {...ItemLinkType}

export const pageDataEventItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventitem"])
    .addFlag("EventItemLink")
    .addBuilder(pageDataEventItemImageSpec)
type PageDataEventItemLink = PageDataSpecBuilderInfer<typeof pageDataEventItemLinkSpec>

export interface EventItemLinkCompProps {
    id:number
    pageData:PageDataEventItemLink
    type?:EventItemLinkType
}