import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client"
import { slugSpecBuilder } from "@components/route_helpers_client"

export enum ValkyrieLinkType {
    Text,
    Image
}

export const pageDataValkyrieLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["valkyrie"])
    .addLanguage({master:["en"]})
    .addFlag("ValkyrieLink")
type PageDataValkyrieLink = PageDataSpecBuilderInfer<typeof pageDataValkyrieLinkSpec>

export interface ValkyrieLinkCompProps {
    id:number, 
    pageData:PageDataValkyrieLink
    type?:ValkyrieLinkType
}