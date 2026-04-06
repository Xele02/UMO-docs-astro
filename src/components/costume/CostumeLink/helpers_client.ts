import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { slugSpecBuilder } from "@components/route_helpers_client"

export const pageDataCostumeLinkSpec = new PageDataSpecBuilder()
    .addDatabase(["costume"])
    .addBuilder(slugSpecBuilder["costume"])
    .addFlag("CostumeLink")
type PageDataCostumeLink = PageDataSpecBuilderInfer<typeof pageDataCostumeLinkSpec>

export interface CostumeLinkCompProps {
    id:number
    pageData:PageDataCostumeLink
}