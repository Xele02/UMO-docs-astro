import DivaImage from "../DivaImage/Component";
import { DivaImageType } from "../DivaImage/helpers_client";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import type { DeepType } from "@components/helpers_client";
import type { PageDataDatabase } from "@components/database/helpers_client";

export const pageDataDivaListSpec = new PageDataSpecBuilder()
    //.addSlug("diva")
    .addBuilder(slugSpecBuilder["diva"])
    //.addDatabase(["diva"])
    .addDatabaseDeepPick("diva", "CDENCMNHNGA[].AHHJLDLAPAN")
    .addDatabaseDeepPick("diva", "CDENCMNHNGA[].AIHCEGFANAM")
    .addDatabaseDeepPick("diva", "CDENCMNHNGA[].CMCKNKKCNDK[].HFIDCMNFBJG")
    .addDatabaseDeepPick("diva", "CDENCMNHNGA[].CMCKNKKCNDK[].ANAJIAENLNB")
    .addFlag("DivaList")
    .addArrayFilter("database.diva.CDENCMNHNGA[].CMCKNKKCNDK", (data:DeepType<PageDataDatabase<["diva"]>, "database.diva.CDENCMNHNGA[].CMCKNKKCNDK[]">, _:number) => data.ANAJIAENLNB == 120)
type PageDataDivaList = PageDataSpecBuilderInfer<typeof pageDataDivaListSpec>

export const DivasList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataDivaList, hydrate:boolean}) =>
{
    const DivaCard = ({id}:{id:number}) => {
        const url = getUrl("diva", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <DivaImage type={DivaImageType.LSizeCrop} id={id} />
        </a>
        )
    }

    const hydrateFilter = hydrate && {
        groupBy_info:[
            {
            //key:"serie",
            meta_name:"serie",
            select_title:"Serie",
            title_func: function(g:string) {
                const names = ["", "Macross Delta", "Macross Frontier", "Macross 7", "Macross"];
                return names[parseInt(g)];
            }
            }
        ],
        sort_infos:[
            {
            meta_name:"stat_life",
            select_title:"Stat - Max Life",
            }
        ],
        user_default:{
            groupUser:{meta_name:"serie"}
        }
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        const diva_db = pageData.database.diva.CDENCMNHNGA.find(d => d.AHHJLDLAPAN == c);
        if(!diva_db)
            throw new Error("Diva not found")
        return {
        key:"diva_"+c.toString(),
        content() { return <DivaCard id={c} /> },
        meta:{
            idx:c,
            serie:diva_db.AIHCEGFANAM,
            stat_life:diva_db.CMCKNKKCNDK.find(c => c.ANAJIAENLNB == 120)?.HFIDCMNFBJG || 0
        }
        }
    })} {...hydrateFilter} />
    </>
    );
}
