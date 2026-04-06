import type { Banks, Languages, LanguageText } from "@components/PageContext";
import type { TranslatedTextTableRowCompProps, TranslatedTextTableRowProps } from "./Row/helpers_client";
import type { AddLanguageInput, PageDataLanguage } from "../helpers_client";

export type TranslatedTextTableProps<T extends TranslatedTextTableRowProps<Banks,Languages>[]> = 
{
    data:T
}

type AnotherFromData<T extends readonly TranslatedTextTableRowProps<Banks, Languages>[]> = {
  language:{
    [N in T[number]["bank"] & Banks]: {
      [K in Extract<T[number], { bank: N }>["language"]]: LanguageText
    };
  }
};

export type TranslatedTextTableCompProps<T extends TranslatedTextTableRowProps<Banks,Languages>[]> = TranslatedTextTableProps<T> &
{
    pageData:AnotherFromData<T>;
}

export type TranslatedTextTableCompPropsList = {
    [B in Banks]:{
        [L in Languages]:TranslatedTextTableCompProps<TranslatedTextTableRowProps<B,L>[]>
    }
}[Banks][Languages]

export interface TranslatedTextTableData<T extends TranslatedTextTableRowCompProps<Banks,Languages>[]>
{
    data:T
}
// type UnionToIntersection<U> =
//   (U extends any ? (k: U) => void : never) extends
//   (k: infer I) => void ? I : never
  


type InnerWithAnotherPerItem<
  T extends TranslatedTextTableRowProps<Banks, Languages>,
  A extends AnotherFromData<any>
> = T & {
  //readonly pageData: A;
  readonly pageData: {
    language:{
      [K in T["bank"]]: Pick<A["language"][K], T["language"]>;
    }
  };
};

type Res<T extends TranslatedTextTableRowProps<Banks,Languages>[]> = {
    data: {
        [K in keyof T]: InnerWithAnotherPerItem<
            T[K],
            TranslatedTextTableCompProps<T>["pageData"]
        >;
    };
}

export function getTranslatedTextTableData<
    T extends TranslatedTextTableRowProps<Banks,Languages>[]
>(props:TranslatedTextTableCompProps<T>) : Res<T>
{
    return {
        data: props.data.map(item => ({
            ...item,
            pageData: props.pageData
        })) as any
    };
}

export interface TranslatedTextTableIn {
    data:{
        name:string;
        id:string;
        bank:Banks;
        params?:string[]
        language:Languages;
    }[],
    castInfo:{menu:["en"]}
    pageData:any
}

export interface TranslatedTextTableOut<T extends AddLanguageInput> {
    data:{
        name:string;
        id:string;
        bank:Banks;
        params?:string[]
        language:Languages;
    }[],
    castInfo:T
    pageData:PageDataLanguage<T>
}

export function translatedTextTableCreate<T extends TranslatedTextTableRowProps<Banks,Languages>[]>(props:TranslatedTextTableCompProps<T>)
{
    return {...props, pageData:props.pageData as any, castInfo:
        //Object.fromEntries(props.data.map(c => ([c.bank, [c.language]])))
        {menu:["en"]} as const
    }
}

export function translatedTextTableConvert<T extends TranslatedTextTableOut<AddLanguageInput>>(props:T)//:TranslatedTextTableOutRes<T>
{
    const {castInfo, ...data} = props;
    return {
        data:data.data,
        pageData:data.pageData as PageDataLanguage<T["castInfo"]>
    }
}
