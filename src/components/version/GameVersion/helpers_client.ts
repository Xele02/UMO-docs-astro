import { reportError } from "@components/PageContext"
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import type { GGCGMFLDFMAFbSchema } from "@data/json/database/version/version.fb.schema";

export interface GameVersionData {
    versionData:GGCGMFLDFMAFbSchema | undefined
}

export const pageDataGameVersionSpec = new PageDataSpecBuilder()
    .addFb(["version"])
    .addFlag("GameVersion")

export interface GameVersionCompProps {
    version:number,
    pageData:PageDataSpecBuilderInfer<typeof pageDataGameVersionSpec>
}

export function getGameVersionData(props:GameVersionCompProps) : GameVersionData
{
    const { version, pageData } = props;
    var versionData = pageData.fb.version.MFLNKKKEGJH?.find((c) => c.OFMGALJGDAO == version);
    if(versionData == undefined && version != 0)
    {
        reportError('Missing data.fb.version for id '+version);
        throw new Error("Version not found")
    }
    return {versionData:versionData};
}
