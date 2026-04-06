// @ts-nocheck
import type { DatabaseEntriesAll, DatabasesContainer, DatabaseType } from "@components/database/helpers_client";
import { addDatabaseData, getDatabaseData, type FbContainer } from "@components/database/helpers_server";
import { languageList } from "@components/language/helpers_client";
import { addLanguageData } from "@components/language/helpers_server";
import TranslatedString from "@components/language/TranslatedString/Component";
import { getTranslatedStringData } from "@components/language/TranslatedString/helpers_client";
import { translatedTextTableConvert, translatedTextTableCreate, type TranslatedTextTableCompProps } from "@components/language/TranslatedTextTable/helpers_client";
import type { TranslatedTextTableRowProps } from "@components/language/TranslatedTextTable/Row/helpers_client";
import type { Banks, LanguageBanks, Languages, LanguageText } from "@components/PageContext";
import type { PageDataEmpty } from "@components/pagedatabuilder/helpers_client";
import { PageDataBuilder } from "@components/pagedatabuilder/helpers_server";
import type { SlugTypes } from "@components/route_helpers_client";
import type { DivaDbSchema } from "@data/json/database/diva/diva.schema";
import type { FbData, FbEntries } from "@data/json/database/schema";
import type { ValkyrieDbSchema } from "@data/json/database/valkyrie/valkyrie.schema";
import type { EventCollectionSchema } from "@data/json/events/collection/schema";
import { z } from "astro/zod";
import { number } from "astro:schema";


type PagaDataWithDatabase = PageDataEmpty & {
  database:DatabasesContainer
}

//const databaseEntriesAll = ["diva", "valkyrie" , "costume"] as const;
//type DatabaseEntriesAll = typeof databaseEntriesAll[number]
//https://dev.to/shahjalalbu/mastering-the-builder-pattern-in-typescript-a-complete-guide-2inl#advanced-builder-techniques
//https://stackoverflow.com/questions/79602691/tidiest-way-to-implement-a-builder-pattern-that-modifies-the-generic-type

/*type AddedLanguage<V> = {
  [C in (keyof AddedBanks<V>) & Banks]: {
    [D in
      | AddedLanguages<V, C>
    ]: LanguageText
  }
}*/

// class PageDataBuilderT<T extends PageDataEmpty> {
//   public pageData:T;

//   public constructor(pageData:T)
//   {
//     this.pageData = pageData;
//   }

//   private with<U>(u:U):PageDataBuilderT<T & U>{
//     return new PageDataBuilderT<T & U>({
//       ...this.pageData,
//       ...u
//     });
//   }

//   public async addDatabaseData<const TEntries extends readonly DatabaseEntriesAll[]>(database_list:TEntries)
//   {
//     return this.with({
//       database:await addDatabaseDataNew({database:{}, ...this.pageData}.database, database_list)
//     });
//   }

//   public async addFbData<const TEntries extends readonly FbEntries[]>(fb_list:TEntries)
//   {
//     return this.with({
//       fb:await addFbDataNew({fb:{}, ...this.pageData}.fb, fb_list)
//     });
//   }

//   public async addLanguageData<const TConf extends AddLanguageInput>(bank_list:TConf)
//   {
//     return this.with({
//       language:await addLanguageDataNew({language:{}, ...this.pageData}.language, bank_list)
//     });
//   }

//   public async addSlugData<const TEntries extends SlugTypes>(type:TEntries)
//   {
//     return this.with(await fillSlugPageDataNew(this.pageData, type))
//   }

//   public build()
//   {
//     return this.pageData;
//   }
// }

// class PageDataBuilder extends PageDataBuilderT<PageDataEmpty> {
//   public constructor()
//   {
//     super({})
//   }
// }

type PageDataDatabase<Entries extends readonly DatabaseEntriesAll[]> = {
  database:{
    [K in Entries[number]]:DatabaseType<K>
  }
}

type PageFbDatabase<Entries extends readonly FbEntries[]> = {
  fb:{
    [K in Entries[number]]:FbData[K]
  }
}

/////// TEST Get Data

const typeA1 = z.object({
  A1:z.number()
});
type TypeA1 = z.infer<typeof typeA1>;
const typeA2 = z.object({
  A2:z.number()
});
type TypeA2 = z.infer<typeof typeA2>;
const typeANames = ["typeA1", "typeA2"] as const;
type TypeANames = typeof typeANames[number];
const typeASchema = {
  typeA1:typeA1,
  typeA2:typeA2,
}
type TypeASchema = {
  typeA1:TypeA1,
  typeA2:TypeA2,
}

const typeB1 = z.object({
  B1:z.number()
});
type TypeB1 = z.infer<typeof typeB1>;
const typeB2 = z.object({
  B2:z.number()
});
type TypeB2 = z.infer<typeof typeB2>;
const typeBNames = ["typeB1", "typeB2"] as const;
type TypeBNames = typeof typeBNames[number];
const typeBSchema = {
  typeB1:typeB1,
  typeB2:typeB2,
}
type TypeBSchema = {
  typeB1:TypeB1,
  typeB2:TypeB2,
}

const typeNames = [...typeANames, ...typeBNames] as const;
type TypeNames = typeof typeNames[number];

type TypeAll<K extends TypeNames> = K extends TypeBNames ? TypeBSchema[K] : K extends TypeANames ? TypeASchema[K] : never

function isTypeA(name: TypeNames): name is TypeANames {
  return typeANames.includes(name as TypeANames);
}

function isTypeB(name: TypeNames): name is TypeBNames {
  return typeBNames.includes(name as TypeBNames);
}

function getData<T extends TypeANames>(name: T): TypeASchema[T] | undefined;
function getData<T extends TypeBNames>(name: T): TypeBSchema[T] | undefined;
function getData<T extends TypeNames>(name: T): TypeAll<T> | undefined;
function getData(name: TypeNames)
{
  if (isTypeA(name)) {
    const data = {};
    const parsed = typeASchema[name].parse(data);
    return parsed;
  }

  if (isTypeB(name)) {
    const data = {};
    const parsed = typeBSchema[name].parse(data);
    return parsed;
  }

  return undefined;
}

type Container = {
  [K in TypeNames]:TypeAll<K>
}
type Filled<
  Prev extends Partial<Container>,
  Added extends readonly TypeNames[]
> = Prev & { [K in Added[number]]: Container[K] }

function isMissingKey<
  Prev extends Partial<Container>
>(container: Prev, key: TypeNames): key is Exclude<TypeNames, keyof Prev> {
  return !(key in container);
}

export function testAddData<
  const TEntries extends readonly TypeNames[],
  Prev extends Partial<Container>
>(container:Prev, names:TEntries) : Filled<
    Prev,
    TEntries
  >
{
    /*const missingKeys = names.filter(key => !container?.[key]);
    const newEntries = 
        missingKeys.map(key => {
            const parsed = {};
            return [key, parsed];
        });*/
    const newEntries = names
      .filter((key): key is Exclude<TEntries[number], keyof Prev> =>
        !(key in container)
      )
      .map(key => {
        const parsed = {} as Container[typeof key];
        return [key, parsed] as const;
      });
    return {
        ...container,
        ...Object.fromEntries(newEntries),
    } as Filled<Prev, TEntries>;
}

function testFill<
  const TEntries extends readonly TypeNames[],
  Prev extends { types?: Partial<Container> }
>(prevData:Prev, names:TEntries) : {
  types: Filled<
    NonNullable<Prev["types"]>,
    TEntries
  >
}
{
  return {
    types: testAddData(prevData.types ?? {}, names)
  };
}


//////// Test Language Add

type TypeE = {
  [key:string]:string
}
type TypeNameD = "z" | "y" | "x"
type TypeD = {
  [K in TypeNameD]:TypeE
}
type TypeNameC = "a" | "b" | "c" | "d"
type TypeC = {
  [K in TypeNameC]:TypeD
}

type PartialDeep<T> = {
  [K in keyof T]?: T[K] extends object ? PartialDeep<T[K]> : T[K]
}

type AddInput =
  | readonly TypeNameC[]
  | { readonly [K in TypeNameC]?: readonly TypeNameD[] }

type AddedC<A> =
  A extends readonly TypeNameC[] ? A[number]
  : A extends Record<infer K, any> ? K
  : never

type AddedD<A, C extends TypeNameC> =
  A extends readonly TypeNameC[]
    ? TypeNameD
    : A extends Record<C, readonly TypeNameD[]>
      ? A[C][number]
      : never

type BaseAt<
  Base,
  C extends PropertyKey
> = C extends keyof Base ? Base[C] : {}

type MergeC<
  Base extends PartialDeep<TypeC>,
  Add
> = {
  [C in (keyof Base | AddedC<Add>) & TypeNameC]: {
    [D in
      | keyof BaseAt<Base, C>
      | AddedD<Add, C>
    ]: TypeE
  }
}

type NormalizedAdd = {
  readonly [K in TypeNameC]?: readonly TypeNameD[]
}

const ALL_D: readonly TypeNameD[] = ["x", "y", "z"]

function normalizeAdd(add: AddInput): NormalizedAdd {
  const obj: Partial<Record<TypeNameC, readonly TypeNameD[]>> = {}

  if (Array.isArray(add)) {
    for (const c of add as TypeNameC[]) {
      obj[c] = ALL_D
    }
    return obj
  } else {
    return add as NormalizedAdd
  }
}


function completeContainer<
  Base extends PartialDeep<TypeC>,
  Add extends AddInput
>(
  container: Base,
  add: Add
): MergeC<Base, Add> {
  const normalizedAdd = normalizeAdd(add)
  const result: any = structuredClone(container ?? {})

  const addCs = Object.keys(normalizedAdd) as TypeNameC[]

  for (const c of addCs) {
    result[c] ??= {}

    const dToAdd = normalizedAdd[c] ?? []

    for (const d of dToAdd) {
      result[c][d] ??= {}
    }
  }

  return result
}


//////////// Test Translation table typing


type Names = "a" | "b" | "c"
type Names2 = "x" | "y" | "z"

type Inner<T extends Names, T2 extends Names2> = {
  readonly name: T
  readonly other: number
  readonly nam2: T2
}

type NamesFromData<T extends readonly Inner<Names, Names2>[]> =
  T[number]["name"]

type AnotherFromData<T extends readonly Inner<Names, Names2>[]> = {
  [N in NamesFromData<T>]: {
    [K in Extract<T[number], { name: N }>["nam2"]]: number
  }
}

type Container2<T extends readonly Inner<Names, Names2>[]> = {
  readonly data: T
  readonly another: AnotherFromData<T>
}

function test<T extends readonly Inner<Names, Names2>[]>(
  input: Container2<T>
) {}

const an = {
  a: { x: 1, z: 3 },
  c: { y: 2 }
}  satisfies AnotherFromData<typeof _data>;

const _data = [
    { name: "a", other: 1, nam2: "x" },
    { name: "a", other: 1, nam2: "z" },
    { name: "c", other: 2, nam2: "y" }
] as const;

test({
  data: _data,
  another: an
})

type InnerWithAnother<T extends Inner<Names, Names2>, A extends AnotherFromData<any>> = 
  T & { readonly another: A[T["name"]] }

function test2<T extends readonly Inner<Names, Names2>[]>(
  input: Container2<T>
): { data:{[K in keyof T]: InnerWithAnother<T[K], Container2<T>["another"]>} } {
  return input.data.map(item => ({
    ...item,
    another: input.another
  })) as any;
}

const result = test2({ data: _data, another: an });

////////////////

/////////Translated table test
function TranslatedTextTableTest<T extends TranslatedTextTableRowProps<Banks,Languages>[]>(props:TranslatedTextTableCompProps<T>)
{
  return <></>
}

/////////////////

/// Test intersaction map test
/*type TInter = { a:{b:number}[] } 
& { a:{c:number}[] }

function TestInter(data:TInter)
{
  const b = data.a.map(c => c.c == 2);
}*/

//////////

type PageDataDivaDatabase = PageDataDatabase<["diva"]>
type PageDataValkyrieDatabase = PageDataDatabase<["valkyrie"]>

type PageDataAndDiva = PageDataEmpty & PageDataDivaDatabase;

export default async function Display()
{
  const divaData:DivaDbSchema|undefined = await getDatabaseData("diva");
  const eventData:EventCollectionSchema[]|undefined = await getDatabaseData("event_collections");

  const data = getData("typeA1");
  const data2 = getData("typeB2");

  const names:TypeNames[] = ["typeB1", "typeA1"];
  const data3 = names.map(c => getData(c));

  const testFill1 = testFill({}, ["typeA2"])
  const testFill2 = testFill({types:{typeA1:{A1:2}}}, ["typeA2"])

  const testC1 = completeContainer({}, ["a"]);
  const testC2 = completeContainer({b:{x:{}}}, ["a"]);
  const testC3 = completeContainer({a:{x:{}}}, ["a", "b"]);
  const testC4 = completeContainer({a:{x:{}}}, {a:["z"], b:["x", "y"]});

  const db1 = await addDatabaseData({}, ["diva"]);
  const valNotUndefined = db1.diva.AGNCAAFGLBE;

  const pageData:PageDataAndDiva = await new PageDataBuilder().addDatabaseData(["diva"]).then(b => b.build());
  const valDb = pageData.database.diva?.AGNCAAFGLBE;
  const fbData:PageFbDatabase<["diva"]> = await new PageDataBuilder().addFbData(["diva"]).then(b => b.build());
  const valFb = fbData.fb.diva.NCMGOKNHGNL;
  const languageData = await new PageDataBuilder().addLanguageData(["master"]).then(b => b.build());
  const languageData2 = await new PageDataBuilder().addLanguageData({"master":["en","fr"]}).then(b => b.build());
  const languageTest1 = await addLanguageData({}, ["common"]);
  const l1 = languageTest1.common.fr;
  const languageTest2 = await addLanguageData({}, {"common":["fr", "en"]});
  const l2 = languageTest2.common.fr;

  /*const slugTest1 = await fillSlugPageData({}, "diva");
  const slugData = await new PageDataBuilder().addSlugData("costume").then(b => b.build());
  const s1 = slugData.language.master.jp;
  const s2 = slugData.database.costume.AKKDOIJNMBH;

  const itemsTest = await new PageDataBuilder().addSlugData("items").then(b => b.build());*/

  const languageData3 = await new PageDataBuilder().addLanguageData({menu:["en"]}).then(b => b.build());
  const testStr = getTranslatedStringData({
    bank:"menu",
    language:"en",
    id:"",
    pageData:languageData3
  });
  const languageData4 = await new PageDataBuilder().addLanguageData({menu:["en", "jp"]}).then(b => b.build());
  const testStr2 = getTranslatedStringData({
    bank:"menu",
    language:"en",
    id:"",
    fallbackToJp:true,
    pageData:languageData4
  });

  const TranslatedElem = <TranslatedString bank="menu" language="en" id="" pageData={languageData3} />
  const TranslatedElem2 = <TranslatedString bank="menu" language="en" id="" fallbackToJp={true} pageData={languageData4} />

  const TableTest = <TranslatedTextTableTest data={[{bank:"menu", language:"en", id:"", name:""}]} pageData={languageData3} />


  const In = {
      data:[
          {
              name:"",
              bank:"menu",
              id:"",
              language:"en"
          } as const
      ],
      pageData:languageData3
  };
  //const conv = translatedTextTableCreate(In);
  //const res = translatedTextTableConvert(conv);

  const fullTest = await new PageDataBuilder().addDatabaseData(["diva"])
      .then(b => b.addFbData(["diva"]))
      .then(b => b.addLanguageData(["master"]))
      .then(b => b.build());
  
    return (JSON.stringify(pageData));
}
