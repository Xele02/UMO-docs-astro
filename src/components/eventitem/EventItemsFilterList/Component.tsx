import EventItemImage from "../EventItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventItemImageSpec } from "../EventItemImage/helpers_client";

export const pageDataEventItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventitem"])
    .addBuilder(pageDataEventItemImageSpec)
    .addFlag("EventItemsList")
type PageDataEventItemsList = PageDataSpecBuilderInfer<typeof pageDataEventItemsListSpec>

export const EventItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEventItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("eventitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EventItemImage id={id} pageData={pageData} />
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
        key:"eventitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
