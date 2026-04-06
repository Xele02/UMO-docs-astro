import EpisodeImage from "../EpisodeImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataEpisodeListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["episode"])
    .addFlag("EpisodeList")
type PageDataEpisodeList = PageDataSpecBuilderInfer<typeof pageDataEpisodeListSpec>

export const EpisodesList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEpisodeList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("episode", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EpisodeImage id={id} />
        </a>
        )
    }

    const hydrateFilter = hydrate && {
        pagination:true
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        return {
        key:"episodes_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c//pageData.database?.episode?.BBAJKJPKOHD?.[c - 1]?.EILKGEADKGH || c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
