import VcItemImage from "../VcItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataVcItemImageSpec } from "../VcItemImage/helpers_client";

export const pageDataVcItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["vcitem"])
    .addBuilder(pageDataVcItemImageSpec)
    .addFlag("VcItemsList")
type PageDataVcItemsList = PageDataSpecBuilderInfer<typeof pageDataVcItemsListSpec>

export const VcItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataVcItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("vcitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <VcItemImage id={id} pageData={pageData} />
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
        key:"vcitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
