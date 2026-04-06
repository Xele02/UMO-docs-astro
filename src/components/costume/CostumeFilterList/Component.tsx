import { CostumeImage } from "../CostumeImage/Component";
import { CostumeImageType, pageDataCostumeImageSpec } from "../CostumeImage/helpers_client";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import { FilteredList } from "@components/FilteredList";
import { getCostumeName, pageDataGetCostumeNameSpec } from "../helpers_client";
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

export const pageDataDivaCostumeCardSpec = new PageDataSpecBuilder()
    .addBuilder(pageDataGetCostumeNameSpec)
    .addBuilder(pageDataCostumeImageSpec)
    .addDatabaseDeepPick("costume", "CDENCMNHNGA[].BJGNGNPHCBA[].INDDJNMPONH")
    .addBuilder(slugSpecBuilder["costume"])
    .addFlag("DivaCostumeCard")
    
type PageDataDivaCostumeCard = PageDataSpecBuilderInfer<typeof pageDataDivaCostumeCardSpec>

export const DivaCostumeCard = ({id, pageData}:{id:number, pageData:PageDataDivaCostumeCard}) =>
{
    const cosData = pageData.database.costume.CDENCMNHNGA[id-1];
    const hasColor = cosData?.BJGNGNPHCBA?.find(d => d?.INDDJNMPONH == 4);
    const url = getUrl("costume", id, pageData) || "";//getLinkById("documentation_game_costume_"+id.toString());
    const colorImg = hasColor && (<><span style={{position:'absolute', maxWidth:'50%', right:'0', bottom:'0', backgroundColor:'#FFBBBBAA', borderRadius:'50%'}}><CostumeImage pageData={pageData} type={CostumeImageType.Costume} id={id} color={1} /></span></>);
    const colorName = hasColor ? (<>/ {getCostumeName({id:id, color:1}, pageData)}</>) : "";
    return (
        <a
        href={url}
        className={clsx('card ', styles.cardContainer)}>
        <div style={{position:'relative'}}><CostumeImage pageData={pageData} type={CostumeImageType.Costume} id={id} />
        {colorImg}</div>
        {getCostumeName({id:id}, pageData)}{colorName}
        </a>
    );
}

export const pageDataCostumesListSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("costume","CDENCMNHNGA[].JPIDIENBGKH")
    .addBuilder(pageDataDivaCostumeCardSpec)
    .addFlag("CostumeList")

type PageDataCostumesList = PageDataSpecBuilderInfer<typeof pageDataCostumesListSpec>

export const CostumesList = ({ids, pageData}:{ids:number[], pageData:PageDataCostumesList, hydrate:boolean}) =>
{
    return (<>
    <FilteredList 
    content_list={ids.map((c, idx) => {
        const cosData = pageData.database?.costume?.CDENCMNHNGA?.[c-1];
        return {
        key:"costume_"+cosData?.JPIDIENBGKH?.toString(),
        content() { return <DivaCostumeCard id={c} pageData={pageData} /> },
        meta:{
            idx:idx,
        }
        }
    }) || []} />
    </>
    );
}
