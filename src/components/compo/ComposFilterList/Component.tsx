import CompoImage from "../CompoImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { pageDataCompoImageSpec } from "../CompoImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataCompoListSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataCompoImageSpec)
    //.addSlug("compo")
    .addBuilder(slugSpecBuilder["compo"])
    .addFlag("CompoList")
type PageDataCompoList = PageDataSpecBuilderInfer<typeof pageDataCompoListSpec>

export const ComposList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataCompoList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("compo", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <CompoImage id={id} pageData={pageData} />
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
        key:"compos_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
