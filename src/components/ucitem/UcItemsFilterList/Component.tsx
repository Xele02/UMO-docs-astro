import UcItemImage from "../UcItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataUcItemImageSpec } from "../UcItemImage/helpers_client";

export const pageDataUcItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["ucitem"])
    .addBuilder(pageDataUcItemImageSpec)
    .addFlag("UcItemsList")
export type PageDataUcItemsList = PageDataSpecBuilderInfer<typeof pageDataUcItemsListSpec>//SlugPageDataMap["ucitem"];

export const UcItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataUcItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("ucitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <UcItemImage id={id} pageData={pageData} />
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
        key:"ucitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
