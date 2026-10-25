import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { slugSpecBuilder } from "@components/route_helpers_client"
import { pageDataGetCostumeInfoSpec, type CosInfo } from "../helpers_client"
import { CostumeImageType, pageDataCostumeImageSpec } from "../CostumeImage/helpers_client"

export enum CostumeLinkType {
    Text,
    Image
}

export const pageDataCostumeLinkSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataGetCostumeInfoSpec)
    .addBuilder(slugSpecBuilder["costume"])
    .addFlag("CostumeLink")
    .addBuilder(pageDataCostumeImageSpec)
type PageDataCostumeLink = PageDataSpecBuilderInfer<typeof pageDataCostumeLinkSpec>

export type CostumeLinkCompProps = CosInfo & {
    pageData:PageDataCostumeLink
    type?:CostumeLinkType
    innerType?:CostumeImageType
}