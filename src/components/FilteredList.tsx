

import { Fragment, useMemo, useState } from 'react';
import { Dropdown } from '@components/ui/dropdown/dropdown.tsx';
//import { Dropdown } from 'primereact/dropdown';
import { SelectButton } from '@components/ui/selectbutton/selectbutton.tsx'
//import { SelectButton } from 'primereact/selectbutton';

//import "primereact/resources/themes/lara-light-cyan/theme.css";


interface ContentListDisplay {
    key:string,
    content:any
}

interface ContentListData extends ContentListDisplay {
    meta:{
        idx:number,
        [key:string]:number //string
    }
}

interface FilterInfo {
    type:"checkbox"|"list"|"text",
    title:string,
    meta_name:string,
}

interface GroupByInfo {
    meta_name:string,
    select_title:string,
    title_func?:Function
}

interface SortInfo {
    select_title:string,
    meta_name:string,
}

export interface FilteredDataHydrate {
    filter_infos?:FilterInfo[], 
    sort_infos?:SortInfo[], 
    groupBy_info?:GroupByInfo[], 
    user_default?:any,
    pagination?:boolean
}

interface FilteredListProps extends FilteredDataHydrate {
    content_list:ContentListData[]
}

export const FilteredList = ({content_list, filter_infos, sort_infos, groupBy_info, user_default, pagination}:FilteredListProps) =>
{
    /*
    content_list = [
        {
            key:XXX
            content:XXX
            meta = {
                idx:XXX // default sort
                XXX:YYY
            }
        }
    ]
    filter_infos = [
        {
            type: checkbox, list, text
            comparison: equal, greater, lower, ...
        }
    ]
    sort_infos = [
        {
            meta_name: XXX,
            select_title: XXX
            sort_func = (a,b) => {  } // optional
        }
    ]
    groupBy_info = [
        {
            key:XXX
            meta_name: XXX
            select_title: XXX
            title_func = (a) => {} // optional
        }
    ]
    */

    const [filterUser, setFilterUser] = useState(user_default?.filterUser || {}) // XXX = XXX
    const [groupUser, setGroupUser] = useState( groupBy_info?.find((c) => c.meta_name == user_default?.groupUser?.meta_name )) // meta_name = XXX
    const [sortUser, setSortUser] = useState(sort_infos?.find(c => c.meta_name == user_default?.sortUser?.meta_name)) // meta_name = XXX, is_asc = true

    const sortOptions =  ['Asc', 'Desc'];
    const [sortOrder, setSortOrder] = useState(sortOptions[0]);

    const filteredList:ContentListData[] = useMemo(() =>
    {
        return content_list.filter((c:ContentListData) => 
            !filter_infos || filter_infos.every(f => {
                // todo comparison
                return !filterUser[f.meta_name] || c.meta?.[f.meta_name] == filterUser[f.meta_name];
            })
        )
    }, [content_list, filter_infos, filterUser]);

    interface GroupFiltered {
        title?:string,
        key:string,
        items:ContentListData[]
    }

    const groupedList:GroupFiltered[] = useMemo(() =>
    {
        if(!groupBy_info || groupBy_info.length == 0 || !groupUser?.meta_name)
            return [{key:'group_none', items:filteredList}];
        const group_list = Array.from(new Set(content_list.map(c => c.meta?.[groupUser.meta_name] || undefined)));
        return group_list.map(g => {
            return {
                title:groupUser.title_func?.(g) || g,
                key:"group_"+g,
                items:filteredList.filter(c => c.meta?.[groupUser.meta_name] == g)
            }
        });
    }, [filteredList, groupBy_info, groupUser]);

    interface GroupDisplay {
        title?:string,
        key:string,
        items:ContentListDisplay[]
    }

    const list:GroupDisplay[] = useMemo(() =>
    {
        return groupedList.map(c => {
            if(!sort_infos || sort_infos.length == 0 || !sortUser?.meta_name)
            {
                return {...c, items: c.items.sort((a, b) => (a.meta.idx - b.meta.idx) * (sortOrder == 'Asc' ? 1 : -1)).map(c => {
                    return {
                        content:c.content,
                        key:c.key
                    }
                })};
            }
            else
            {
                return {...c, items: c.items.sort((a, b) => (a.meta[sortUser.meta_name] - b.meta[sortUser.meta_name]) * (sortOrder == 'Asc' ? 1 : -1)).map(c => {
                    return {
                        content:c.content,
                        key:c.key
                    }
                })};
            }
        });
    }, [groupedList, sort_infos, sortUser, sortOrder]);
    /*
    [
        {
            title:XXX
            key:XXX
            items:[
                content:<>
                key:XXX
            ]
        }
    ]
    */

    const filterElems = (<>
    {filter_infos && <div>Filters : {
        filter_infos.map(f => {
            return <Dropdown key={f.meta_name} value={filterUser[f.meta_name]} onChange={(e) => setFilterUser({...filterUser, [f.meta_name]:e.value})} options={[...new Set(content_list.map(c => c.meta[f.meta_name]))].sort()} className="w-full md:w-14rem" showClear placeholder={f.title} />
        })
    }</div>}
    {groupBy_info && <div>Group : <Dropdown  value={groupUser} onChange={(e) => setGroupUser(e.value)} options={groupBy_info} optionLabel='select_title' className="w-full md:w-14rem" showClear placeholder="None" /></div>}
    {sort_infos && <div>Sort : <Dropdown value={sortUser} onChange={(e) => setSortUser(e.value)} options={sort_infos} optionLabel='select_title' className="w-full md:w-14rem" showClear placeholder="None" /><SelectButton value={sortOrder} onChange={(e) => setSortOrder(e.value)} options={sortOptions} /></div>}
    </>);

    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(16);
    
    const onPageChange = (event:PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    };
    const max = Math.max(...(list.map(c => c.items.length)));

    return (
        <>
        <div className='not-content'>{filterElems}</div>
        {pagination && <Paginator className='not-content' first={first} rows={rows} totalRecords={max} rowsPerPageOptions={[16, 32, 48]} onPageChange={onPageChange} />}
        {list.map((c) => {
            return <Fragment key={c.key}>
            {c.title && <h2>{c.title}</h2>}
            <section className="row not-content">
                {
                    c.items.slice((pagination && first) || undefined, (pagination && (first + rows)) || undefined).map((it) => {
                        return (
                            <article key={it.key} className="col col--3 margin-bottom--lg" style={{marginTop:'0px'}}>
                                {it.content()}
                            </article>
                        )
                    })
                }
            </section></Fragment>
        }
    )}</>);
}

//import { Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';
import { Paginator, type PaginatorPageChangeEvent } from '@components/ui/paginator/paginator'
import clsx from 'clsx';
import styles from '@styles/styles.module.css';
import SceneImage from './scene/SceneImage/Component';
import { getUrl, slugSpecBuilder } from './route_helpers_client';
import { pageDataSceneImageSpec } from './scene/SceneImage/helpers_client';
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from './pagedatabuilder/helpers_client';

export const pageDataTmpSceneListSpec = new PageDataSpecBuilder()
    //.addSlug("scene")
    .addBuilder(slugSpecBuilder["scene"])
    .addBuilder(pageDataSceneImageSpec)
    .addFlag("TmpSceneList")
export const SceneList = ({ids, pageData}:{ids:number[], pageData:PageDataSpecBuilderInfer<typeof pageDataTmpSceneListSpec>}) => {

    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(16);
    
    const onPageChange = (event:PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    };

    const list = ids.slice(first, first + rows).map((k) => {
        //const url = url_base + getLinkByIdSimple("documentation_game_scene_"+k.toString());
        const url = getUrl("scene", k, pageData) || "";
        return (
        <article key={k} className="col col--3 margin-bottom--lg" style={{marginTop:'0px'}}><a
            href={url}
            className={clsx('card ', styles.cardContainer)}>
        <SceneImage id={k} pageData={pageData} />
        </a></article>
        );
    })
    
    return <>
    <Paginator className='not-content' first={first} rows={rows} totalRecords={ids.length} rowsPerPageOptions={[16, 32, 48]} onPageChange={onPageChange} />
    <section className="row">
    {list}
    </section>
    </>;
}

