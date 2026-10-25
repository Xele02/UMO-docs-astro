import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataMvTicketImageSpec } from "../MvTicketImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type MvTicketLinkType = ItemLinkType;
export const MvTicketLinkType = {...ItemLinkType}

export const pageDataMvTicketLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["mvticket"])
    .addBuilder(pageDataMvTicketImageSpec)
    .addFlag("MvTicketLink")
type PageDataMvTicketLink = PageDataSpecBuilderInfer<typeof pageDataMvTicketLinkSpec>

export interface MvTicketLinkCompProps {
    id:number
    pageData:PageDataMvTicketLink
    type?:MvTicketLinkType
}