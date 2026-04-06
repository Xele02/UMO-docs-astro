import { reportError } from "@components/PageContext";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";

export const pageDataSnsRoomLinkSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "NPKPBDIDBBG[].OPFGFINHFCE")
    .addBuilder(slugSpecBuilder["sns_room"])
    .addFlag("SnsRoomLink")
type PageDataSnsRoomLink = PageDataSpecBuilderInfer<typeof pageDataSnsRoomLinkSpec>

export const SnsRoomLink = ({roomId, pageData}:{roomId:number, pageData:PageDataSnsRoomLink}) =>
{
    const sns_data = pageData.database?.sns;
    if(!sns_data.NPKPBDIDBBG[roomId])
    {
        reportError("Missing sns room "+roomId+" database data");
        return "";
    }
    return <a href={getUrl("sns_room", roomId, pageData) || ""}>{sns_data.NPKPBDIDBBG[roomId].OPFGFINHFCE}</a>;
}
    