import { type Banks, type LanguageBanks, type LanguageText } from "@components/PageContext";
import { normalizeAdd, type AddedBanks, type AddedLanguages, type AddLanguageInput } from "./helpers_client";

export async function getLanguageData(bank_name:string, language:string)
{
    const module = await import(`../../data/json/texts/${bank_name}_${language}.data.json`)
    return module.default
}

export type PartialDeep<T> = {
  [K in keyof T]?: T[K] extends object ? PartialDeep<T[K]> : T[K]
}

type BaseAt<
  Base,
  C extends PropertyKey
> = C extends keyof Base ? Base[C] : {}

type MergeLanguageBank<
  Base extends PartialDeep<LanguageBanks>,
  Add
> = {
  [C in (keyof Base | AddedBanks<Add>) & Banks]: {
    [D in
      | keyof BaseAt<Base, C>
      | AddedLanguages<Add, C>
    ]: LanguageText
  }
}

export type AddLanguageRes<
    Base extends PartialDeep<LanguageBanks>,
    Add extends AddLanguageInput
> = MergeLanguageBank<Base, Add>

export async function addLanguageData<
  Base extends PartialDeep<LanguageBanks>,
  Add extends AddLanguageInput
>(container:Base, bank_list:Add) : Promise<AddLanguageRes<Base, Add>>
{
  const normalizedAdd = normalizeAdd(bank_list)
  const result: any = structuredClone(container ?? {})

  const addCs = Object.keys(normalizedAdd) as Banks[]

  for (const c of addCs) {
    result[c] ??= {}

    const dToAdd = normalizedAdd[c] ?? []

    for (const d of dToAdd) {
      result[c][d] ??= await getLanguageData(c, d)
    }
  }

  return result
}
