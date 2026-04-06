import type { DatabaseEntriesAll, DatabasesContainerT, DatabaseType, FbContainerT, PageDataDatabase, PageDataDatabaseDeepPickNoType, PageDataFb, PageDataFbDeepPickNoType } from "@components/database/helpers_client"
import { deepCopy, deepFilterArray, deepMergeCopy, deepPickFromPath, type DeepKeyOf, type DeepMerge } from "@components/helpers_client"
import { normalizeAdd, type AddedLanguage, type AddLanguageInput, type PageDataLanguage } from "@components/language/helpers_client"
import { type Banks, type languages, type Languages } from "@components/PageContext"
//import { type SlugSpecT, type SlugTypes } from "@components/route_helpers_client"
import type { FbData, FbEntries } from "@data/json/database/schema"

export type PageDataEmpty = {}

export type PageDataSpecInner = {
  language?:{ [K in Banks]?: Languages[] },
  database?:DatabaseEntriesAll[],
  fb?:FbEntries[],
  //slug?:SlugTypes[]
  flag?:string[]
}


type Writable<T>={
  -readonly [K in keyof T]:T[K]
}
type NormalizeAddArray<V> = 
  V extends (infer U)[] ? {[K in (U & Banks)]:Writable<typeof languages>} :
  V extends object ? {-readonly [K in keyof V]:Writable<V[K]>} : 
  never


type NormalizeAdd<V> = 
  V extends (infer U)[] ? {[K in (U & Banks)]:[Languages]} :
  V extends object ? V : 
  never


type PageDataSpecTyped<T, V> = 
  T extends "language" ? AddedLanguage<NormalizeAdd<V>> :
  T extends "database" ? V extends readonly DatabaseEntriesAll[] ? DatabasesContainerT<V> : never :
  T extends "fb" ? V extends readonly FbEntries[] ? FbContainerT<V> : never :
  T extends "flag" ? V extends string[] ? {[K in V[number]]:true} : never : 
  never

export type PageDataSpecTypes<T> = {
  [K in keyof T]:PageDataSpecTyped<K, T[K]>
}

type MergeUnique<
  A extends readonly any[],
  B extends readonly any[],
  R extends any[] = []
> =
  A extends readonly [infer H, ...infer T]
    ? MergeUnique<T, B, H extends R[number] ? R : [...R, H]>
    : B extends readonly [infer H, ...infer T]
      ? MergeUnique<[], T, H extends R[number] ? R : [...R, H]>
      : R;
type MergeLanguage<A, B> =
  A extends Record<infer K, any[]>
    ? B extends Record<infer K2, any[]>
      ? {
          [P in K | K2]:
            P extends K & K2 ? MergeUnique<A[P],B[P]> :
            P extends K ? A[P] :
            P extends K2 ? B[P] :
            never
            //(A[P][number] | B[P][number])[]
        }
      : A & B
    : A & B;

type MergeTuples<
    A extends any[],
    B extends any[]
> = [...A, ...B];

export type MergeSpec<A, B> = {
  [K in keyof A | keyof B]:
    K extends "language"
      ? K extends keyof A
        ? K extends keyof B
          ? MergeLanguage<NormalizeAddArray<A[K]>, NormalizeAddArray<B[K]>>
          : NormalizeAddArray<A[K]>
        : K extends keyof B
          ? NormalizeAddArray<B[K]>
          : never
      : K extends keyof B
        ? K extends keyof A
          ? A[K] extends any[]
            ? B[K] extends any[]
              ? MergeUnique<A[K],B[K]>
              : never
            :A[K] & B[K]
          : B[K]
        : K extends keyof A
          ? A[K]
          : never;
};
/*type MergeSlugArray<T extends readonly (keyof SlugSpecT)[]> =
  T extends readonly [infer H, ...infer R]
    ? H extends keyof SlugSpecT
      ? SlugSpecT[H] extends PageDataSpecInner
        ? R extends readonly (keyof SlugSpecT)[]
            ? MergeSpec<ResolvePageDataSlug<SlugSpecT[H]>, MergeSlugArray<R>>
            : ResolvePageDataSlug<SlugSpecT[H]>
          :{}
      : {}
    : {};*/

/*export type ResolvePageDataSlug<T extends PageDataSpecInner> =
  T extends { slug: readonly (keyof SlugSpecT)[] }
    ? MergeSpec<
        Omit<T, "slug">,
        MergeSlugArray<T["slug"]>
      >
    : T;*/

//const TTT = {database:["valkyrie", "adventure"],slug:["costume"]} as const satisfies PageDataSpecInner
//type RT = ResolvePageDataSlug<typeof TTT>
//type L1 = ResolvePageDataSlug<{slug:["costume"], language:["common"]}>
//type L2 = ResolvePageDataSlug<{slug:["costume"], language:{common:["jp"]}}>
//type L3 = PageDataSpecTypes<{flag:["GameVersion"]}>

//type Simplify<T> = { [K in keyof T]: T[K] };

export type MergeSpecs<V extends readonly PageDataSpecInner[]> = 
  V extends [infer H, infer H2, ...infer R]
  ? H extends PageDataSpecInner
    ? H2 extends PageDataSpecInner
      ? R extends PageDataSpecInner[]
        ? MergeSpecs<MergeTuples<[MergeSpec<H, H2>], R>>
        : never
      : never
    : never
  : V extends [infer H]
    ? H extends PageDataSpecInner
      ? /*ResolvePageDataSlug<*/H/*>*/
      : never
    : never

// type BB = MergeSpec<{database:["diva"]}, {database:["costume"]}>
// type AA = MergeTuples<[MergeSpec<{database:["diva"]}, {database:["costume"]}>], [{database:["valkyrie"]}]>
// type TT1 = MergeSpecs<[{database:["diva"]}]>
// type TT1b = MergeSpecs<[{database:["diva"], slug:["costume"]}]>
// type TT2 = MergeSpecs<[{database:["diva"]}, {database:["valkyrie"]}]>
// type TT3 = MergeSpecs<[{database:["diva"]}, {database:["valkyrie"]}, {database:["costume"]}]>
//type TT4 = MergeSpecs<[{language:["master"]}, {language:{master:["en"]}}]>
//type TT4b = MergeSpecs<[{language:{master:["en"]}}, {language:["master"]}]>

export type PageDataFlag<T extends string> = PageDataSpecTypes<{flag:[T]}>

export function mergeSpec<U extends PageDataSpecInner, V extends PageDataSpecInner[]>(target:U, ...others:V):MergeSpecs<[U, ...V]>
{
    const other = others.shift();
    return mergeSpec(deepMergeCopy(target, other), ...others);
}

type PageDataSpecState = PageDataSpecInner/*{
  database:{[K in DatabaseEntriesAll]:boolean},
  fb:{[K in FbEntries]:boolean},
  language:AddLanguageInput,
  flag:string[],
}*/

// type KeyTrue<T> = {
//   [K in keyof T]: T[K] extends true ? K : never
// }[keyof T];

// type TupleToUnion<T> = 
//   T extends [infer H, ...infer P] ? H | TupleToUnion<P> : never

type AddDb<S extends PageDataSpecState, N extends DatabaseEntriesAll[]> =
  MergeSpec<S, {database:N}>
  /*Omit<S, "database"> & {
    database:{
      [K in DatabaseEntriesAll]:
        S["database"][K] extends true ? true :
        N extends (infer U)[] ? K extends U ? true : false :
        false
    }
  };*/

type AddDbInfer<T, N extends DatabaseEntriesAll[]> = 
  DeepMerge<T, PageDataDatabase<N>>

type AddDbDeepPickInfer<T, Entry extends DatabaseEntriesAll, Path extends string> =
  [Entry] extends any ? DeepMerge<T, PageDataDatabaseDeepPickNoType<Entry, Path>> : never

type AddFb<S extends PageDataSpecState, N extends FbEntries[]> =
  MergeSpec<S, {fb:N}>
  /*Omit<S, "fb"> & {
    fb:{
      [K in FbEntries]:
        S["fb"][K] extends true ? true : 
        N extends (infer U)[] ? K extends U ? true : false :
        false
    }
  };*/

type AddFbInfer<T, N extends FbEntries[]> = 
  DeepMerge<T, PageDataFb<N>>

type AddFbDeepPickInfer<T, Entry extends FbEntries, Path extends string> =
  DeepMerge<T, PageDataFbDeepPickNoType<Entry, Path>>

type AddLanguage<S extends PageDataSpecState, TConf extends AddLanguageInput> = 
  MergeSpec<S, {language:NormalizeAdd<TConf>}>
  /*Omit<S, "language"> & {
    language:DeepMerge<S["language"], NormalizeAdd<TConf>>
  }*/
  
type AddLanguageInner<T, TConf extends AddLanguageInput> = DeepMerge<T, PageDataLanguage<TConf>>

type AddFlag<S extends PageDataSpecState, N extends string> = 
  MergeSpec<S, {flag:[N]}>
 /*Omit<S, "flag"> & {
  flag:[N, ...S["flag"]]
 }*/

type AddFlagInfer<T, N extends string> = DeepMerge<T, PageDataFlag<N>>

//type AddSlug<S extends PageDataSpecState, Slug extends SlugTypes> = MergeSpec<S, {slug:[Slug]}>

//type AddSlugInfer<T, Slug extends SlugTypes> = DeepMerge<T, PageDataSpecTypes<ResolvePageDataSlug<SlugSpecT[Slug]>>>

type EmptySpec = {/*
  database:{
    [K in DatabaseEntriesAll]:false
  },
  flag:[],
  language:{},
  fb:{
    [K in FbEntries]:false
  }*/
}


export type DeepMergeSpec<A, B> = 
  A extends (infer UA)[]
  ? B extends (infer UB)[]
    ? DeepMergeSpec<UA, UB>[]
    : A
  : A extends Map<infer UA, infer VA>
    ? B extends Map<infer UB, infer VB>
      ? UA extends UB
        ? Map<UA, DeepMergeSpec<VA, VB>>
        : never
      : A
    : A extends object
      ? B extends object
        ? {[K in keyof A | keyof B]: K extends keyof A & keyof B ? DeepMergeSpec<A[K], B[K]> : K extends keyof A ? A[K] : K extends keyof B ? B[K] : never }
        : never
      : A extends boolean
        ? B extends boolean
          ? A & B
          : never
        : A extends never
          ? B
          : A

type SimplifyRecurs<T> = 
  T extends (infer U)[]
  ? SimplifyRecurs<U>[]
  : T extends Map<infer V, infer U>
    ? Map<V, SimplifyRecurs<U>>
    : T extends object
      ? { [K in keyof T]:SimplifyRecurs<T[K]> }
      : T

export type PageDataSpecBuilderInfer<P extends PageDataSpecBuilder<any, any>> = 
  P extends PageDataSpecBuilder<infer T, any> ? T : never;

export class PageDataSpecBuilder<T extends any = {}, S extends PageDataSpecInner = EmptySpec> {
  private _data:PageDataSpecInner = {}
  private filters:{
    database:{
      [K in DatabaseEntriesAll]?:{
        full:boolean,
        partial:string[],
      }
    },
    fb:{
      [K in FbEntries]?:{
        full:boolean,
        partial:string[],
      }
    },
    arrays:{
      [Path in string]:Function[]
    }
    language:{
      [B in Banks]?:string[] // filters
    }
  } = {
    database:{},
    fb:{},
    arrays:{},
    language:{}
  }

  public addDatabase<const Entries extends DatabaseEntriesAll[]>(database:Entries):PageDataSpecBuilder<SimplifyRecurs<AddDbInfer<T, Entries>>, AddDb<S, Entries>>
  {
    this._data.database = this._data.database ? [...database, ...this._data.database] : database;
    database.forEach(c => {
      this.filters.database[c] = {
        full:true,
        partial:this.filters.database[c]?.partial || []
      }
    })
    return this as any;
  }
  
  public addDatabaseDeepPick<const Entry extends DatabaseEntriesAll, const Path extends DeepKeyOf<DatabaseType<Entry>>>(database:Entry, _path:Path):PageDataSpecBuilder<SimplifyRecurs<AddDbDeepPickInfer<T, Entry, Path>>, AddDb<S, [Entry]>>
  {
    this._data.database = this._data.database ? [database, ...this._data.database] : [database];
    this.filters.database[database] = {
      full:this.filters.database[database]?.full || false,
      partial:[...new Set([_path, ...(this.filters.database[database]?.partial || [])])]
    }
    return this as any;
  }

  public addFb<const Entries extends FbEntries[]>(fb:Entries):PageDataSpecBuilder<AddFbInfer<T, Entries>, AddFb<S, Entries>>
  {
    this._data.fb = this._data.fb ? [...fb, ...this._data.fb] : fb;
    fb.forEach(c => {
      this.filters.fb[c] = {
        full:true,
        partial:this.filters.fb[c]?.partial || []
      }
    })
    return this as any;
  }
  
  public addFbDeepPick<const Entry extends FbEntries, const Path extends DeepKeyOf<FbData[Entry]>>(fb:Entry, _path:Path):PageDataSpecBuilder<AddFbDeepPickInfer<T, Entry, Path>, AddFb<S, [Entry]>>
  {
    this._data.fb = this._data.fb ? [fb, ...this._data.fb] : [fb];
    this.filters.fb[fb] = {
      full:this.filters.fb[fb]?.full || false,
      partial:[...new Set([_path, ...(this.filters.fb[fb]?.partial || [])])]
    }
    return this as any;
  }

  public addFlag<const Flag extends string>(flag:Flag):PageDataSpecBuilder<AddFlagInfer<T, Flag>, AddFlag<S, Flag>>
  {
    this._data.flag = this._data.flag ? [flag, ...this._data.flag] : [flag]
    return this as any;
  }

  /*public addSlug<const Slug extends SlugTypes>(slug:Slug):PageDataSpecBuilder<AddSlugInfer<T, Slug>, AddSlug<S, Slug>>
  {
    this._data.slug = this._data.slug ? [slug, ...this._data.slug] : [slug]
    return this as any
  }*/
  
  public addBuilder<T2, S2 extends PageDataSpecState>(other:PageDataSpecBuilder<T2, S2>):PageDataSpecBuilder<DeepMerge<T, T2>, MergeSpec<S, S2>>
  {
    deepMergeCopy(this._data, other._data);
    deepMergeCopy(this.filters, other.filters);
    return this as any;
  }

  public addLanguage<const TConf extends AddLanguageInput>(bank_list:TConf):PageDataSpecBuilder<AddLanguageInner<T, TConf>, AddLanguage<S, TConf>>
  {
    const normalized = normalizeAdd(bank_list);
    this._data.language = this._data.language ? deepMergeCopy(this._data.language, normalizeAdd(bank_list)) : normalized;
    // TODO add language filter
    return this as any;
  }

  public addArrayFilter<const Path extends DeepKeyOf<T>>(path:Path, filter_func:Function)
  {
    this.filters.arrays = {
      ...this.filters.arrays || {},
      [path]:[...(this.filters.arrays?.[path] || []), filter_func]
    }
    return this;
  }


  public filter(pageDataToFilter:T):T
  {
    const Res = deepCopy(pageDataToFilter);

    // First filter all arrays
    for(let [path, funcs] of Object.entries(this.filters.arrays))
    {
      deepFilterArray(Res, path, funcs);
    }

    const ResDb = Res as {
      database?:{
        [K in DatabaseEntriesAll]?:any
      },
      fb?:{
        [K in FbEntries]?:any
      },
      language?:{
        [L in Banks]?:{
          [L2 in Languages]:string[]
        }
      }
    }
    if(ResDb.database)
    {
      const db_keys = Object.entries(ResDb.database);
      let filtered_dbs = {}
      for(let db_key of db_keys)
      {
        const db_filter_setup = this.filters.database[db_key[0] as DatabaseEntriesAll]
        if(!db_filter_setup)
          continue;
        let data = db_key[1]
        // Filter Db by path if needed
        if(db_filter_setup.full)
        {
          filtered_dbs = {[db_key[0]]:data}
        }
        else
        {
          for(let pick of db_filter_setup.partial)
          {
            filtered_dbs = deepMergeCopy(filtered_dbs, {[db_key[0]]:filterByPath(data, pick)})
          }
        }
      }
      ResDb.database = filtered_dbs;
    }
    if(ResDb.fb)
    {
      const db_keys = Object.entries(ResDb.fb);
      let filtered_dbs = {}
      for(let db_key of db_keys)
      {
        const db_filter_setup = this.filters.fb[db_key[0] as FbEntries]
        if(!db_filter_setup)
          continue;
        let data = db_key[1]
        // Filter Db by path if needed
        if(db_filter_setup.full)
        {
          filtered_dbs = {[db_key[0]]:data}
        }
        else
        {
          for(let pick of db_filter_setup.partial)
          {
            filtered_dbs = deepMergeCopy(filtered_dbs, {[db_key[0]]:filterByPath(data, pick)})
          }
        }
      }
      ResDb.fb = filtered_dbs;
    }
    if(ResDb.language && this._data.language)
    {
      let filtered_language:{[B in Banks]?:{[L in Languages]?:any}} = {}
      const db_keys = Object.entries(ResDb.language);
      for(let db_key of db_keys)
      {
        const bank:Banks = db_key[0] as Banks;
        if(this._data.language[bank])
        {
          let langs:{[L in Languages]?:any} = {}
          const lang_keys = Object.entries(db_key[1])
          for(let lang_key of lang_keys)
          {
            const lang:Languages = lang_key[0] as Languages;
            if(this._data.language[bank].includes(lang))
            {
              langs[lang] = lang_key[1]
            }
          }
          filtered_language[bank] = langs
        }
      }
      Res.language = filtered_language
    }

    return Res as T;
  }

  public build(): S
  {
    return this._data as any;
  }

}

function filterByPath(data:any, path:string)
{
  //return data;
  return deepPickFromPath(data, path);
}
