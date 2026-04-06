import MusicImage from "../MusicImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataMusicImageSpec } from "../MusicImage/helpers_client";

export const pageDataMusicListSpec = new PageDataSpecBuilder()
    //.addSlug("music")
    .addBuilder(slugSpecBuilder["music"])
    .addDatabaseDeepPick("music", "EPMMNEFADAP[].AIHCEGFANAM")
    .addBuilder(pageDataMusicImageSpec)
    .addFlag("MusicList")
type PageDataMusicList = PageDataSpecBuilderInfer<typeof pageDataMusicListSpec>

export const MusicsList = ({ids, pageData, hydrate}:{ids:number[], pageData:PageDataMusicList, hydrate?:boolean}) =>
{
    const MusicCard = ({id}:{id:number}) => {
        const url = getUrl("music", id, pageData)
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <MusicImage id={id} pageData={pageData} />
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
        user_default:
        {
            groupUser:{meta_name:""}
        }
        
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        const music_db = pageData.database.music.EPMMNEFADAP.find(d => d.DLAEJOBELBH == c);
        if(!music_db)
            throw new Error("Music not found")
        return {
        key:"music_"+c.toString(),
        content() { return <MusicCard id={c} /> },
        meta:{
            idx:c,
            serie:music_db.AIHCEGFANAM,
        }
        }
    })}
    {...filters}
    />
    </>
    );
}
