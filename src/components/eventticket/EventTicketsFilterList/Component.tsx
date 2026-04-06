import EventTicketImage from "../EventTicketImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventTicketImageSpec } from "../EventTicketImage/helpers_client";

export const pageDataEventTicketsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventticket"])
    .addBuilder(pageDataEventTicketImageSpec)
    .addFlag("EventTicketsList")
type PageDataEventTicketsList = PageDataSpecBuilderInfer<typeof pageDataEventTicketsListSpec>

export const EventTicketsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEventTicketsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("eventticket", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EventTicketImage id={id} pageData={pageData} />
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
        key:"eventtickets_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
