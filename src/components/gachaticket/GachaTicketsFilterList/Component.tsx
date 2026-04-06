import GachaTicketImage from "../GachaTicketImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataGachaTicketImageSpec } from "../GachaTicketImage/helpers_client";

export const pageDataGachaTicketsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["gachaticket"])
    .addBuilder(pageDataGachaTicketImageSpec)
    .addFlag("GachaTicketsList")
type PageDataGachaTicketsList = PageDataSpecBuilderInfer<typeof pageDataGachaTicketsListSpec>

export const GachaTicketsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataGachaTicketsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("gachaticket", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <GachaTicketImage id={id} pageData={pageData} />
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
        key:"gachatickets_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
