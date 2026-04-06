import MedalImage from "../MedalImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataMedalImageSpec } from "../MedalImage/helpers_client";

export const pageDataMedalsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["medal"])
    .addBuilder(pageDataMedalImageSpec)
    .addFlag("MedalsList")
type PageDataMedalsList = PageDataSpecBuilderInfer<typeof pageDataMedalsListSpec>

export const MedalsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataMedalsList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("medal", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <MedalImage id={id} pageData={pageData} />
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
        key:"medals_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
