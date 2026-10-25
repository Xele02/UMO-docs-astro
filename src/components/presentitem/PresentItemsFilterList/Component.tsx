import PresentItemImage from "../PresentItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataPresentItemImageSpec } from "../PresentItemImage/helpers_client";

export const pageDataPresentItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["presentitem"])
    .addBuilder(pageDataPresentItemImageSpec)
    .addFlag("PresentItemsList")
type PageDataPresentItemsList = PageDataSpecBuilderInfer<typeof pageDataPresentItemsListSpec>

export const PresentItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataPresentItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("presentitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <PresentItemImage id={id} pageData={pageData} />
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
        key:"presentitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
