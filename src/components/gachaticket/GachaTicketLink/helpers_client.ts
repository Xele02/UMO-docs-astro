import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataGachaTicketImageSpec } from "../GachaTicketImage/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type GachaTicketLinkType = ItemLinkType;
export const GachaTicketLinkType = {...ItemLinkType}

export const pageDataGachaTicketLinkSpec = new PageDataSpecBuilder()
        .addBuilder(slugSpecBuilder["gachaticket"])
        .addBuilder(pageDataGachaTicketImageSpec)
        .addFlag("GachaTicketLink")

type PageDataGachaTicketLink = PageDataSpecBuilderInfer<typeof pageDataGachaTicketLinkSpec>

export interface GachaTicketLinkCompProps {
    id:number
    pageData:PageDataGachaTicketLink
    type?:GachaTicketLinkType
}