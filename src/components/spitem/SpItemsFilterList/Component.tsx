import SpItemImage from "../SpItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataSpItemImageSpec } from "../SpItemImage/helpers_client";

export const pageDataSpItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["spitem"])
    .addBuilder(pageDataSpItemImageSpec)
    .addFlag("SpItemsList")
type PageDataSpItemsList = PageDataSpecBuilderInfer<typeof pageDataSpItemsListSpec>

export const SpItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataSpItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("spitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <SpItemImage id={id} pageData={pageData} />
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
        key:"spitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
