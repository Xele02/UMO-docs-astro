import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { slugSpecBuilder } from "@components/route_helpers_client"

export enum DivaLinkType {
    Text,
    Image
}

export const pageDataDivaLinkSpec = new PageDataSpecBuilder().addBuilder(slugSpecBuilder["diva"]).addFlag("DivaLink")
type PageDataDivaLink = PageDataSpecBuilderInfer<typeof pageDataDivaLinkSpec>

export interface DivaLinkCompProps {
    divaId:number
    pageData:PageDataDivaLink
    type?:DivaLinkType
}