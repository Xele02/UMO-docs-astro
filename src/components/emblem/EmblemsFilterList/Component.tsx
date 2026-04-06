import EmblemImage from "../EmblemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEmblemImageSpec } from "../EmblemImage/helpers_client";

export const pageDataEmblemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["emblem"])
    .addBuilder(pageDataEmblemImageSpec)
    .addFlag("EmblemsList")
type PageDataEmblemsList = PageDataSpecBuilderInfer<typeof pageDataEmblemsListSpec>

export const EmblemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEmblemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("emblem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EmblemImage id={id} pageData={pageData} />
        </a>
        )
    }

    const hydrateFilter = hydrate && {
        pagination:true
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        //const emblem_db = pageData.database?.emblem?.CDENCMNHNGA?.[c - 1];
        return {
        key:"emblems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
