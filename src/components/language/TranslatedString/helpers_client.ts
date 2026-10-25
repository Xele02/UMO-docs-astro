import type { Banks, Languages } from "@components/PageContext";
import { getTranslatedString, type PageDataLanguageTranslation } from "../helpers_client";
import type { StringIdOrTranslation } from "@components/helpers_client";

export interface TranslatedStringProps<T extends Banks, L extends Languages>
{
    id:T;
    bank:Banks;
    language:L;
    fallbackToJp?:boolean;
}

export interface TranslatedStringCompProps<T extends Banks, L extends Languages, F extends boolean> extends TranslatedStringProps<T, L>
{
    pageData:PageDataLanguageTranslation<T, L, F>;
}

export interface TranslatedStringData
{
    text:string;
}


export type TranslatedStringDataInput = {
  [B in Banks]:{
    [L in Languages]:{
      [F in 'true'|'false']:{
        bank:B
        id:StringIdOrTranslation
        language:L
        fallbackToJp?:F extends 'true' ? true : false
        pageData:PageDataLanguageTranslation<B, L, F extends 'true' ? true : false>
      }
    }
  }
}[Banks][Languages]['true'|'false']

export function getTranslatedStringData<T extends TranslatedStringDataInput>(props:T) : TranslatedStringData
{
    if(props.fallbackToJp)
        return {text:getTranslatedString({...props, fallbackToJp:true})}
    return {text:getTranslatedString({...props, fallbackToJp:false})}
}