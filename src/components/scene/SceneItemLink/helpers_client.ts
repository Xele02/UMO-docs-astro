import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { pageDataSceneItemImageSpec } from "../SceneItemImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type SceneItemLinkType = ItemLinkType;
export const SceneItemLinkType = {...ItemLinkType}

export const pageDataSceneItemLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["scene"])
    .addLanguage({master:["en"]})
    .addBuilder(pageDataSceneItemImageSpec)
    .addFlag("SceneItemLink")
type PageDataSceneItemLink = PageDataSpecBuilderInfer<typeof pageDataSceneItemLinkSpec>

export interface SceneItemLinkCompProps {
    id:number, 
    pageData:PageDataSceneItemLink,
    type?:SceneItemLinkType
}