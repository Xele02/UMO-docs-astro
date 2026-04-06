import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventTicketImageSpec } from "../EventTicketImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EventTicketLinkType = ItemLinkType;
export const EventTicketLinkType = {...ItemLinkType}

export const pageDataEventTicketLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventticket"])
    .addBuilder(pageDataEventTicketImageSpec)
    .addFlag("EventTicketLink")
type PageDataEventTicketLink = PageDataSpecBuilderInfer<typeof pageDataEventTicketLinkSpec>

export interface EventTicketLinkCompProps {
    id:number
    pageData:PageDataEventTicketLink
    type?:EventTicketLinkType
}