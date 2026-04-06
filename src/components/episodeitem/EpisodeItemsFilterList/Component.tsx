import EpisodeItemImage from "../EpisodeItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEpisodeItemImageSpec } from "../EpisodeItemImage/helpers_client";

export const pageDataEpisodeItemsSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["episodeitem"])
    .addFlag("EpisodeItems")
    .addBuilder(pageDataEpisodeItemImageSpec)
type PageDataEpisodeItems = PageDataSpecBuilderInfer<typeof pageDataEpisodeItemsSpec>

export const EpisodeItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEpisodeItems, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("episodeitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EpisodeItemImage id={id} pageData={pageData} />
        </a>
        )
    }

    const hydrateFilter = hydrate && {
        pagination:false
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        return {
        key:"episodeitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
