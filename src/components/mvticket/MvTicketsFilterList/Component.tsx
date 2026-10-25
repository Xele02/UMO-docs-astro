import MvTicketImage from "../MvTicketImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataMvTicketImageSpec } from "../MvTicketImage/helpers_client";

export const pageDataMvTicketsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["mvticket"])
    .addBuilder(pageDataMvTicketImageSpec)
    .addFlag("MvTicketsList")
type PageDataMvTicketsList = PageDataSpecBuilderInfer<typeof pageDataMvTicketsListSpec>

export const MvTicketsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataMvTicketsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("mvticket", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <MvTicketImage id={id} pageData={pageData} />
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
        key:"mvtickets_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
