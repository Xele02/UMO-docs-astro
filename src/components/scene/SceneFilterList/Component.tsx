import SceneImage from "../SceneImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList, type FilteredDataHydrate } from "@components/FilteredList";
import { pageDataSceneImageSpec } from "../SceneImage/helpers_client";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataSceneListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["scene"])
    .addBuilder(pageDataSceneImageSpec)
    .addDatabaseDeepPick("scene", "CDENCMNHNGA[].EKLIPGELKCL")
    .addDatabaseDeepPick("scene", "CDENCMNHNGA[].FKDCCLPGKDK")
    .addFlag("SceneList")
type PageDataSceneList = PageDataSpecBuilderInfer<typeof pageDataSceneListSpec>

export const ScenesList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataSceneList, hydrate:boolean}) =>
{
    const Card = ({id}:{id:number}) => {
        const url = getUrl("scene", id, pageData);
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <SceneImage pageData={pageData} id={id} />
        </a>
        )
    }

    const hydrateFilter:FilteredDataHydrate = hydrate ? {
        /*groupBy_info:[
            {
                meta_name:"serie",
                select_title:"Serie",
                title_func: function(g:string) 
                {
                    const names = ["", "Macross Delta", "Macross Frontier", "Macross 7", "Macross"];
                    return names[parseInt(g)];
                }
            }
        ],*/
        filter_infos:[
            {
                type:"list",
                title:"Rarity",
                meta_name:"rarity"
            },
            {
                type:"list",
                title:"Attribute",
                meta_name:"color"
            }
        ],
        user_default:{
            groupUser:{meta_name:""}
        },
        pagination:ids.length > 100
    } : {}

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        const scene_db = pageData.database.scene.CDENCMNHNGA.find(s => s.BCCHOBPJJKE == c);
        if(!scene_db)
            throw new Error("Scene not found");
        return {
        key:"scene_"+c.toString(),
        content() { return <Card id={c} /> },
        meta:{
            idx:c,
            rarity:scene_db.EKLIPGELKCL,
            color:scene_db.FKDCCLPGKDK
        }
        }
    })} 
    {...hydrateFilter} 
    />
    </>
    );
}
