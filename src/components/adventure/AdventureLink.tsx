import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";

export const pageDataAdventureLinkSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["adventure"])
    .addFlag("AdventureLink")
type PageDataAdventureLink = PageDataSpecBuilderInfer<typeof pageDataAdventureLinkSpec>

export const AdventureLink = ({id, pageData, content, children}:{id:string|number, pageData:PageDataAdventureLink, content?:string} & React.PropsWithChildren) =>
{
    const _sid = typeof(id) == "string" ? id : id.toString().padStart(6,'0');
    return <a href={getUrl("adventure", _sid, pageData) || ""}>{content || children || _sid}</a>
}
