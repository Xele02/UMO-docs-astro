import { ItemLinkType } from "@components/item/ItemLink/helpers_client2";
import { pageDataSceneImageSpec } from "../SceneImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export type SceneLinkType = ItemLinkType;
export const SceneLinkType = {...ItemLinkType}

export const pageDataSceneLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["scene"])
    .addBuilder(pageDataSceneImageSpec)
    .addFlag("SceneLink")
type PageDataSceneLink = PageDataSpecBuilderInfer<typeof pageDataSceneLinkSpec>

export interface SceneLinkCompProps {
    id:number, 
    pageData:PageDataSceneLink,
    type?:SceneLinkType
}