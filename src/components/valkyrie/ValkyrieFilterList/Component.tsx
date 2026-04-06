import ValkyrieImage from "../ValkyrieImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import TranslatedString from "@components/language/TranslatedString/Component";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataValkyriesListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["valkyrie"])
    .addDatabaseDeepPick("valkyrie", "CDENCMNHNGA[].GPPEFLKGGGJ")
    .addDatabaseDeepPick("valkyrie", "CDENCMNHNGA[].AIHCEGFANAM")
    .addFlag("ValkyriesList")
    .addArrayFilter("language.master.jp", (_:any, v:string) => v.startsWith("vn_"))
type PageDataValkyriesList = PageDataSpecBuilderInfer<typeof pageDataValkyriesListSpec>

export const ValkyriesList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataValkyriesList, hydrate:boolean}) =>
{
    const ValkCard = ({id}:{id:number}) => {
        const url = getUrl("valkyrie", id, pageData)
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <ValkyrieImage id={id} /><br />
            <TranslatedString pageData={pageData} bank="master" id={"vn_" + id.toString().padStart(4, '0')} language="jp" />
        </a>
        )
    }

    const filters = hydrate && {
        groupBy_info:[
            {
            //key:"serie",
            meta_name:"serie",
            select_title:"Serie",
            title_func: function(g:string) {
                const names = ["", "Macross Delta", "Macross Frontier", "Macross 7", "Macross", "Others"];
                return names[parseInt(g)];
            }
            }
        ],
        user_default:{
            groupUser:{meta_name:""}
        }
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        const valk_db = pageData.database.valkyrie.CDENCMNHNGA.find(d => d.GPPEFLKGGGJ == c);
        if(!valk_db)
            throw new Error("Valk not found");
        return {
        key:"valk_"+c.toString(),
        content() { return <ValkCard id={c} /> },
        meta:{
            idx:c,
            serie:valk_db.AIHCEGFANAM,
        }
        }
    })} {...filters} />
    </>
    );
}
