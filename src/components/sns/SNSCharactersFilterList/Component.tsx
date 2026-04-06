import { FilteredList } from "@components/FilteredList";
import TranslatedString from "@components/language/TranslatedString/Component";
import clsx from "clsx";
import styles from '@styles/styles.module.css';
import SNSCharaImage from '@components/sns/SNSCharaImage/Component'
import { getUrl, slugSpecBuilder } from "@components/route_helpers_client";
import type { DeepType } from "@components/helpers_client";
import { pageDataSnsCharaImageSpec } from "../SNSCharaImage/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";

const pageDataCharaSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "KHCACDIKJLG[].IDELKEKDIFD")
export const pageDataSnsCharactersListSpec = new PageDataSpecBuilder()
    .addDatabaseDeepPick("sns", "KHCACDIKJLG[].CPKMLLNADLJ")
    .addBuilder(slugSpecBuilder["sns_chara"])
    .addBuilder(pageDataSnsCharaImageSpec)
    .addBuilder(pageDataCharaSpec)
    .addLanguage({snsDb_text:["fr", "jp"]})
    .addFlag("SnsCharactersList")
type PageDataSnsCharactersList = PageDataSpecBuilderInfer<typeof pageDataSnsCharactersListSpec>

type PageDataChara = PageDataSpecBuilderInfer<typeof pageDataCharaSpec>
type CharaPartial = DeepType<PageDataChara, "database.sns.KHCACDIKJLG[]">

export const SnsCharactersList = ({ids, pageData}:{ids:number[], pageData:PageDataSnsCharactersList}) =>
{
    const Card = ({data}:{data:CharaPartial}) => {
        const cidx = data.IDELKEKDIFD - 1;
        const url = getUrl("sns_chara", data.IDELKEKDIFD, pageData);
        return (
            <a
            href={url}
            className={clsx('card ', styles.cardContainer)} key={data.IDELKEKDIFD}><SNSCharaImage id={data.IDELKEKDIFD || 0} pageData={pageData} />
            <TranslatedString pageData={pageData} bank="snsDb_text" id={"chara_name_"+cidx.toString().padStart(4, '0')+"_txt"} language="fr" fallbackToJp={true} />
            </a>
        );
    }

    return (<>
    <FilteredList 
    content_list={ids.map(c => {
        const elem_db = pageData.database.sns.KHCACDIKJLG.find(d => d.IDELKEKDIFD == c);
        if(!elem_db)
            throw new Error("Sns chara not found")
        return {
        key:"chara_"+c.toString(),
        content() { return elem_db && <Card data={elem_db} /> },
        meta:{
            idx:c,
            serie:elem_db.CPKMLLNADLJ,
        }
        }
    })}
    groupBy_info={[
        {
        //key:"serie",
        meta_name:"serie",
        select_title:"Serie",
        title_func: function(g:string) {
            const names = ["", "Macross Delta", "Macross Frontier", "Macross 7", "Macross", "Others"];
            return names[parseInt(g)];
        }
        }
    ]}
    user_default={
    {
        groupUser:{meta_name:""}
    }
    } />
    </>
    );
}
