import EnergyItemImage from "../EnergyItemImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataEnergyItemsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["energyitem"])
    .addFlag("EnergyItemsList")
export type PageDataEnergyItemsList = PageDataSpecBuilderInfer<typeof pageDataEnergyItemsListSpec>//SlugPageDataMap["energyitem"]

export const EnergyItemsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataEnergyItemsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("energyitem", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <EnergyItemImage id={id} pageData={pageData} />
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
        key:"energyitems_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
