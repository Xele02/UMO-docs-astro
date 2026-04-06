import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventGachaTicketImageSpec } from "../EventGachaTicketImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EventGachaTicketLinkType = ItemLinkType;
export const EventGachaTicketLinkType = {...ItemLinkType}

export const pageDataEventGachaTicketLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventgachaticket"])
    .addBuilder(pageDataEventGachaTicketImageSpec)
    .addFlag("EventGachaTicketLink")
type PageDataEventGachaTicketLink = PageDataSpecBuilderInfer<typeof pageDataEventGachaTicketLinkSpec>

export interface EventGachaTicketLinkCompProps {
    id:number
    pageData:PageDataEventGachaTicketLink
    type?:EventGachaTicketLinkType
}