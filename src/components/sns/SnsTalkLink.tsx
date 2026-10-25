import { getTranslatedString } from "@components/language/helpers_client";
import { reportError } from "@components/PageContext";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";

export const pageDataSnsTalkLinkSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "CDENCMNHNGA[].MALFHCHNEFN")
    .addDatabaseDeepPick("sns", "CDENCMNHNGA[].MALFHCHNEFN")
    .addDatabaseDeepPick("sns", "CDENCMNHNGA[].AIPLIEMLHGC")
    .addBuilder(slugSpecBuilder["sns_talk"])
type PageDataSnsTalkLink = PageDataSpecBuilderInfer<typeof pageDataSnsTalkLinkSpec>

export const SnsTalkLink = ({talkId, pageData}:{talkId:number, pageData:PageDataSnsTalkLink}) =>
{
    const sns_data = pageData.database.sns;
    if(!sns_data.CDENCMNHNGA[talkId - 1])
    {
        reportError("Missing sns talk "+talkId+" database data");
        return "";
    }
    if(!sns_data.NPKPBDIDBBG[sns_data.CDENCMNHNGA[talkId - 1].MALFHCHNEFN])
    {
        reportError("Missing sns room "+sns_data.CDENCMNHNGA[talkId - 1]?.MALFHCHNEFN+" database data");
        return "";
    }
    return <a href={getUrl("sns_talk", talkId, pageData)}><img src="/data/images/items/sns/140000.png" />{sns_data.NPKPBDIDBBG[sns_data.CDENCMNHNGA[talkId - 1].MALFHCHNEFN].OPFGFINHFCE + "/"+ getTranslatedString({bank:"master", id:"sns_nm_"+sns_data.CDENCMNHNGA[talkId - 1].AIPLIEMLHGC.toString().padStart(4, '0'), language:"jp", fallbackToJp:false, pageData:pageData})}</a>;
}
