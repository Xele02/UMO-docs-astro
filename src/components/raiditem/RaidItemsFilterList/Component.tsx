import RaidItemImage from "../RaidItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataRaidItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["raiditem"])
    .addFlag("RaidItemsList")
export type PageDataRaidItemsList = PageDataSpecBuilderInfer<typeof pageDataRaidItemsListSpec>

export const RaidItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataRaidItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("raiditem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <RaidItemImage id={id} pageData={pageData} />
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
        key:"raiditems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
