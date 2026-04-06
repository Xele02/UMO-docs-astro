import { pageDataFreeMusicImageSpec } from "../FreeMusicImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataGetMusicNameSpec } from "../helpers_client";
import { slugSpecBuilder } from "@components/route_helpers_client";

export enum FreeMusicLinkType {
    Text,
    TextDateId,
    Image
}

export enum FreeMusicTooltipType {
    Text,
    Image,
    None
}

export const pageDataFreeMusicLinkSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataFreeMusicImageSpec)
    .addBuilder(pageDataGetMusicNameSpec)
    .addFbDeepPick("version", "MFLNKKKEGJH[].OFMGALJGDAO")
    .addFbDeepPick("version", "MFLNKKKEGJH[].IBDFJIDNDJH")
    .addDatabaseDeepPick("music", "GEAANLPDJBP[].IJEKNCDIIAE")
    .addBuilder(slugSpecBuilder["free-music"])
    .addFlag("FreeMusicLink")
type PageDataFreeMusicLink = PageDataSpecBuilderInfer<typeof pageDataFreeMusicLinkSpec>
    

export type FreeMusicLinkCompProps = {
    id:number, 
    type?:FreeMusicLinkType,
    tooltipType?:FreeMusicTooltipType,
    pageData:PageDataFreeMusicLink
}