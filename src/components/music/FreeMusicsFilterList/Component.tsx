import FreeMusicImage from "../FreeMusicImage/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { pageDataFreeMusicImageSpec } from "../FreeMusicImage/helpers_client";

export const pageDataFreeMusicsListSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["free-music"])
    .addFlag("FreeMusicsList")
    .addBuilder(pageDataFreeMusicImageSpec)
type PageDataFreeMusicsList = PageDataSpecBuilderInfer<typeof pageDataFreeMusicsListSpec>

export const FreeMusicsList = ({ids, pageData}:{ids:number[], pageData:PageDataFreeMusicsList}) =>
{
    const MusicCard = ({id}:{id:number}) => {
        const url = getUrl("free-music", id, pageData) || "";
        return (
        <a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
            <FreeMusicImage id={id} pageData={pageData} />
        </a>
        )
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        //const music_db = pageData.database?.music?.GEAANLPDJBP?.[c - 1];
        return {
        key:"music_"+c.toString(),
        content() { return <MusicCard id={c} /> },
        meta:{
            idx:c,
        }
        }
    })} />
    </>
    );
}
