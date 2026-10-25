import type { StringIdOrTranslation } from "@components/helpers_client";
import type { PageDataLanguageSingle } from "@components/language/helpers_client";
import type { Banks, Languages } from "@components/PageContext";

export interface TranslatedTextTableRowPropsNoLang<T extends Banks>
{
    name:string;
    id:StringIdOrTranslation;
    bank:T;
    params?:string[]
}
export type TranslatedTextTableRowPropsNoLangArray = {
    [B in Banks]:TranslatedTextTableRowPropsNoLang<B>
}[Banks][]

export interface TranslatedTextTableRowProps<T extends Banks, L extends Languages> extends TranslatedTextTableRowPropsNoLang<T>
{
    language:L;
}
export type TranslatedTextTableRowPropsArray = {
    [B in Banks]:{
        [L in Languages]:TranslatedTextTableRowProps<B, L>
    }
}[Banks][Languages][]

export interface TranslatedTextTableRowCompProps<T extends Banks, L extends Languages> extends TranslatedTextTableRowProps<T, L>
{
    pageData:PageDataLanguageSingle<T, L>;
}

export interface TranslatedTextTableRowData
{
}

export function getTranslatedTextTableRowData<T extends Banks, L extends Languages>(_props:TranslatedTextTableRowCompProps<T, L>) : TranslatedTextTableRowData
{
    return {}
}