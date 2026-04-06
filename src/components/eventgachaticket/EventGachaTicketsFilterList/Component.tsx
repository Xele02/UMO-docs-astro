import EventGachaTicketImage from "../EventGachaTicketImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataEventGachaTicketImageSpec } from "../EventGachaTicketImage/helpers_client";

export const pageDataEventGachaTicketsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["eventgachaticket"])
    .addBuilder(pageDataEventGachaTicketImageSpec)
    .addFlag("EventGachaTicketsList")
type PageDataEventGachaTicketsList = PageDataSpecBuilderInfer<typeof pageDataEventGachaTicketsListSpec>

export const EventGachaTicketsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEventGachaTicketsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("eventgachaticket", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EventGachaTicketImage id={id} pageData={pageData} />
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
        key:"eventgachatickets_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
