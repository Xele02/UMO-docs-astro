import GrowItemImage from "../GrowItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataGrowItemImageSpec } from "../GrowItemImage/helpers_client";

export const pageDataGrowItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["growitem"])
    .addBuilder(pageDataGrowItemImageSpec)
    .addFlag("GrowItemsList")
type PageDataGrowItemsList = PageDataSpecBuilderInfer<typeof pageDataGrowItemsListSpec>

export const GrowItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataGrowItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("growitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <GrowItemImage id={id} pageData={pageData} />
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
        key:"growitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
