import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type EnergyItemLinkType = ItemLinkType;
export const EnergyItemLinkType = {...ItemLinkType}

export const pageDataEnergyItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["energyitem"])
    .addFlag("EnergyItemLink")
type PageDataEnergyItemLink = PageDataSpecBuilderInfer<typeof pageDataEnergyItemLinkSpec>

export interface EnergyItemLinkCompProps {
    id:number
    pageData:PageDataEnergyItemLink
    type?:EnergyItemLinkType
}