import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type RaidItemLinkType = ItemLinkType;
export const RaidItemLinkType = {...ItemLinkType}

export const pageDataRaidItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["raiditem"])
    .addFlag("RaidItemLink")
type PageDataRaidItemLink = PageDataSpecBuilderInfer<typeof pageDataRaidItemLinkSpec>

export interface RaidItemLinkCompProps {
    id:number
    pageData:PageDataRaidItemLink
    type?:RaidItemLinkType
}