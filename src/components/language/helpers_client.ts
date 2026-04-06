import type { Languages, LanguageText } from "@components/PageContext";
import { languages, reportError, type Banks } from "@components/PageContext";

export type AddLanguageInput =
  | Banks[]
  | { [K in Banks]?: Languages[] }

export type AddedBanks<A> =
  A extends readonly Banks[] ? A[number]
  : A extends Record<infer K, any> ? K
  : never

export type AddedLanguages<A, C extends Banks> =
  A extends readonly Banks[]
    ? Languages
    : A extends Record<C, readonly Languages[]>
      ? A[C][number]
      : never

export type AddedLanguage<V> = {
  [C in AddedBanks<V> & Banks]: {
    [D in AddedLanguages<V, C>]: LanguageText
  }
};

export type PageDataLanguageSingle<B extends Banks, L extends Languages> = //PageDataLanguage<{[K in B]: [L]}>
{
  language: {
    [K in B]: {
      [D in L]: LanguageText
    }
  }  
}

export type PageDataLanguage<T extends AddLanguageInput> = {
    language:AddedLanguage<T>
}
//type TTT = PageDataLanguage<["menu"]>
//type TTT2 = PageDataLanguage<{"menu":["fr"]}>

export type PageDataLanguageTranslation<B extends Banks, L extends Languages, F extends boolean> = PageDataLanguageSingle<B,L> & (F extends true ? PageDataLanguageSingle<B,"jp"> : {})

export type PageDataLanguageInput = {
  [B in Banks]:{
    [L in Languages]:{
      [F in 'true'|'false']:{
        bank:B
        id:string
        language:L
        fallbackToJp:F extends 'true' ? true : false
        pageData:PageDataLanguageTranslation<B, L, F extends 'true' ? true : false>
      }
    }
  }
}[Banks][Languages]['true'|'false']

function getBankLanguageData<
  B extends Banks,
  L extends Languages
>(pageData: PageDataLanguageSingle<B, L>, bank: B, language: L) {
  return pageData.language?.[bank]?.[language];
}

export function getTranslatedString<T extends PageDataLanguageInput>(props:T):string
{
  type BankKey = typeof props.bank;
  type LanguageKey = typeof props.language;
  const {bank, id, language, fallbackToJp, pageData} = props;

  const languageData = getBankLanguageData(pageData as PageDataLanguageSingle<BankKey, LanguageKey>, bank, language);

  if(languageData == undefined)
  {
    reportError(`Missing pageData.language.[${bank}].[${language}]`)
    return "";
  }

  if(id in languageData && languageData[id] != "")
      return languageData[id];
  if(fallbackToJp)
  {
    return getTranslatedString({...props, language:"jp", fallbackToJp:false, pageData:pageData as PageDataLanguageSingle<T["bank"],"jp"> });
  }
  return "";
}

export const languageList = [
    {name:"Japanese", locale:"jp"},
    {name:"English", locale:"en"},
    {name:"French", locale:"fr"},
    {name:"Chinese", locale:"zh_Hans"},
    {name:"Korean", locale:"ko"},
] as const satisfies {name:string, locale:Languages}[];

type NormalizedAdd = {
  readonly [K in Banks]?: readonly Languages[]
}


export function normalizeAdd(add: AddLanguageInput): NormalizedAdd {
  const obj: Partial<Record<Banks, readonly Languages[]>> = {}

  if (Array.isArray(add)) {
    for (const c of add as Banks[]) {
      obj[c] = languages
    }
    return obj
  } else {
    return add as NormalizedAdd
  }
}
