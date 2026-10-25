import { z } from "astro/zod";
import { languageObjZod, type Languages } from "./PageContext";

type BuildTuple<
  N extends number,
  T extends any[] = []
> = T['length'] extends N ? T : BuildTuple<N, [1, ...T]>;

type Prev<N extends number> =
  BuildTuple<N> extends [any, ...infer R] ? R['length'] : 0;

/**
 * Converts a union type to an intersection type
 *
 * @template U - Union type
 */
/*type UnionToIntersection<U> = (
  U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never;*/

/**
 * Extracts any top-level and/or deep key of an object
 *
 * @remarks Returns never if T is not an object
 *
 * @template T - The object
 */
type Atomic =
  | string | number | boolean | bigint | symbol
  | null | undefined | Date | Function | RegExp;

type KeyDeep<K, Deep> = K extends string ? Deep extends 8 ? `${K}` : `.${K}` : never

export type DeepKeyOf<
  T,
  Depth extends number = 8
> =
  Depth extends 0
    ? never
    : T extends Atomic
      ? never
      : T extends readonly (infer U)[]
        ? `[]` | `[]${DeepKeyOf<U, Prev<Depth>>}`
        : T extends Map<any, infer V>
          ? `[]` | `[]${DeepKeyOf<V, Prev<Depth>>}`
          : {
              [K in keyof T & (string | number)]:KeyDeep<`${K}` | `${K}${DeepKeyOf<NonNullable<T[K]>,Prev<Depth>>}`, Depth>
            }[keyof T & (string | number)];


/**
 * Picks a deep slice of an object
 *
 * @remarks Does not have autocomplete. use {@link DeepPick}
 *
 * @template TObject - The object
 * @template {string | number} TKey - The key
 */

type DeepTypePickArray<TObject, TKey extends string | number> = 
  TObject extends (infer U)[]
    ? DeepPickLax<NonNullable<U>, TKey>[]
    : TObject extends Map<infer V, infer U>
      ? Map<V, DeepPickLax<NonNullable<U>, TKey>>
      : `Does not extends an array. TKey is ${TKey}`

type DeepTypePickObject<TObject, ArrKey extends string | number, TKey extends string | number> = 
  TObject extends object
    ? ArrKey extends keyof TObject 
      ? TKey extends DeepKeyOf<NonNullable<TObject[ArrKey]>> | ""
        ? {
            [P in ArrKey & keyof TObject]:DeepPickLax<NonNullable<TObject[ArrKey]>, TKey>
          }
        : `${TKey} does not extends object ${ArrKey} or ""`
      : `${ArrKey} is not in object.`
    : `Object is not an object. Arrkey:${ArrKey}`

type DeepPickLax<TObject, TKey extends string | number> = //UnionToIntersection<
  TKey extends `${infer THead}.${infer TTail}` // key with a . => head.tail
    ? THead extends `[]${infer TTail2}` // head stat with []tail2
      ? DeepTypePickArray<TObject, `${DotMerge<TTail2,TTail>}`>
      : THead extends `${infer ArrKey}[]${infer TTail2}`
        ? DeepTypePickObject<TObject, ArrKey, `[]${TTail2}.${TTail}`>
        : DeepTypePickObject<TObject, THead, TTail>
    : TKey extends `${infer THead}[]${infer TTail}` // key without a . but head[]tail
      ? THead extends ""
        ? DeepTypePickArray<TObject, TTail>
        : DeepTypePickObject<TObject, THead, `[]${TTail}`>
      : TKey extends ""
        ? TObject
        : DeepTypePickObject<TObject, TKey, "">// standalone key
//>

type DeepTypeLaxArray<TObject, TKey extends string | number> = 
  TObject extends (infer U)[]
    ? DeepTypeLax<NonNullable<U>, TKey>
    : TObject extends Map<any, infer U>
      ? DeepTypeLax<NonNullable<U>, TKey>
      : `Does not extends an array. TKey is ${TKey}`

type DeepTypeLaxObject<TObject, ArrKey extends string | number, TKey extends string | number> = 
  TObject extends object
    ? ArrKey extends keyof TObject 
      ? TKey extends DeepKeyOf<NonNullable<TObject[ArrKey]>> | ""
        ? DeepTypeLax<NonNullable<TObject[ArrKey]>, TKey>
        : `${TKey} does not extends object ${ArrKey} or ""`
      : `${ArrKey} is not in object.`
    : `Object is not an object. Arrkey:${ArrKey}`

type DotMerge<T extends string, U extends string> = T extends "" ? U : U extends "" ? T : `${T}.${U}`

type DeepTypeLax<TObject, TKey extends string | number> = 
  TKey extends `${infer THead}.${infer TTail}` // key with a . => head.tail
    ? THead extends `[]${infer TTail2}` // head stat with []tail2
      ? DeepTypeLaxArray<TObject, `${DotMerge<TTail2,TTail>}`>
      : THead extends `${infer ArrKey}[]${infer TTail2}`
        ? DeepTypeLaxObject<TObject, ArrKey, `[]${TTail2}.${TTail}`>
        : DeepTypeLaxObject<TObject, THead, TTail>
    : TKey extends `${infer THead}[]${infer TTail}` // key without a . but head[]tail
      ? THead extends ""
        ? DeepTypeLaxArray<TObject, TTail>
        : DeepTypeLaxObject<TObject, THead, `[]${TTail}`>
      : TKey extends ""
        ? TObject
        : DeepTypeLaxObject<TObject, TKey, "">// standalone key
;

/**
 * Superset of {@link DeepPickLax} with stricter TKey type argument
 *
 * @remarks Use this instead of {@link DeepPickLax}
 *
 * @template {object} TObject - The object
 * @template {DeepKeyOf<TObject>} TKey - The key
 */
export type DeepPick<
  TObject extends object,
  TKey extends DeepKeyOf<TObject> | DeepKeyOf<TObject>[]
> = TKey extends DeepKeyOf<TObject>[]
  ? DeepPickArray<TObject, TKey>
  : TKey extends DeepKeyOf<TObject> ? DeepPickLax<TObject, TKey> : never

type DeepPickArray<TObject extends object,  TKey extends DeepKeyOf<TObject>[], Res = {}> = 
  TKey extends[infer THead, ...infer TOthers]
    ? THead extends DeepKeyOf<TObject> 
      ? TOthers extends DeepKeyOf<TObject> []
        ? DeepPickArray<TObject, TOthers, DeepMerge<DeepPickLax<TObject, THead>, Res>>
        : DeepMerge<DeepPickLax<TObject, THead>, Res>
      : never
    : Res 

export type DeepType<
  TObject extends object,
  TKey extends DeepKeyOf<TObject>
> = DeepTypeLax<TObject, TKey>;

type FieldWithPossiblyUndefined<T, Key> = GetFieldType<Exclude<T, undefined>, Key> | Extract<T, undefined>

type GetIndexedField<T, K> = K extends keyof T 
  ? T[K]
  : K extends `${number}`
    ? '0' extends keyof T // tuples have string keys, return undefined if K is not in tuple
      ? undefined
      : number extends keyof T
        ? T[number]
        : undefined
    : undefined

type GetFieldType<T, P> = P extends `${infer Left}.${infer Right}`
  ? Left extends keyof T
    ? FieldWithPossiblyUndefined<T[Left], Right>
    : Left extends `${infer FieldKey}[${infer IndexKey}]`
      ? FieldKey extends keyof T
        ? FieldWithPossiblyUndefined<GetIndexedField<Exclude<T[FieldKey], undefined>, IndexKey> | Extract<T[FieldKey], undefined>, Right>
        : undefined
      : undefined
  : P extends keyof T
    ? T[P]
    : P extends `${infer FieldKey}[${infer IndexKey}]`
      ? FieldKey extends keyof T
        ? GetIndexedField<Exclude<T[FieldKey], undefined>, IndexKey> | Extract<T[FieldKey], undefined>
        : undefined
      : undefined

export type DeepMerge<A, B> = 
  A extends (infer UA)[]
  ? B extends (infer UB)[]
    ? DeepMerge<UA, UB>[]
    : A
  : A extends Map<infer UA, infer VA>
    ? B extends Map<infer UB, infer VB>
      ? UA extends UB
        ? Map<UA, DeepMerge<VA, VB>>
        : never
      : A
    : A extends object
      ? B extends object
        ? {[K in keyof A | keyof B]: K extends keyof A & keyof B ? DeepMerge<A[K], B[K]> : K extends keyof A ? A[K] : K extends keyof B ? B[K] : never }
        : never
      : A extends never
        ? B
        : A

export type DeepMergeArray<A, Res = undefined> = 
  A extends [infer Head, ...infer Tail]
  ? Res extends undefined
    ? DeepMergeArray<Tail, Head>
    : DeepMergeArray<Tail, DeepMerge<Res, Head>>
  : A extends [] 
    ? Res
    : DeepMerge<A, Res>

/*type DeepMergeT1 = DeepMerge<{a:number, d:number}, {b:number, d:number}>
const deepMergeT1Check:DeepMergeT1={a:1, b:2, d:6}
type DeepMergeT2 = DeepMerge<{a:number, d:{e:number}}, {b:number, d:{f:number}}>
const deepMergeT2Check:DeepMergeT2={a:1, b:2, d:{e:5, f:6}}
type DeepMergeT3 = DeepMerge<{a:number, d:{e:number}[]}, {b:number, d:{f:number}[]}>
const deepMergeT3Check:DeepMergeT3={a:1, b:2, d:[{e:5, f:6}, {e:5, f:6}]}
type DeepMergeT4 = DeepMergeArray<[{a:number, d:number}, {b:number, d:number}]>*/

  
/*
type OptionalPropertyOf<T> = Exclude<{
  [K in keyof T]: T extends Record<K, T[K]>
    ? never
    : K
}[keyof T], undefined>

type Merge<T1, T2,
    First = {
        [K in (keyof T1)]: K extends keyof T2 ? T1[K] | T2[K] : T1[K]
    }, OptionalSecond = {
        [K in Exclude<OptionalPropertyOf<T2>, keyof T1>]+?: T2[K]
    },
    NonOptionalSecond = {
        [K in Exclude<keyof T2, keyof First | keyof OptionalSecond>]: T2[K]
    }> = First & OptionalSecond & NonOptionalSecond
*/

// type Head<T> = T extends [infer I, ...infer _Rest] ? I : never
// type Tail<T> = T extends [infer _I, ...infer Rest] ? Rest : never

// type Zip_DeepMergeTwoTypes<T, U> = T extends []
//   ? U
//   : U extends []
//   ? T
//   : [
//       DeepMergeTwoTypes<Head<T>, Head<U>>,
//       ...Zip_DeepMergeTwoTypes<Tail<T>, Tail<U>>
//   ]


// /**
//  * Take two objects T and U and create the new one with uniq keys for T a U objectI
//  * helper generic for `DeepMergeTwoTypes`
//  */
// type GetObjDifferentKeys<
//   T,
//   U,
//   T0 = Omit<T, keyof U> & Omit<U, keyof T>,
//   T1 = { [K in keyof T0]: T0[K] }
//  > = T1
// /**
//  * Take two objects T and U and create the new one with the same objects keys
//  * helper generic for `DeepMergeTwoTypes`
//  */
// type GetObjSameKeys<T, U> = Omit<T | U, keyof GetObjDifferentKeys<T, U>>

// type MergeTwoObjects<
//   T,
//   U, 
//   // non shared keys are optional
//   T0 = Partial<GetObjDifferentKeys<T, U>>
//   // shared keys are recursively resolved by `DeepMergeTwoTypes<...>`
//   & {[K in keyof GetObjSameKeys<T, U>]: DeepMergeTwoTypes<T[K], U[K]>},
//   T1 = { [K in keyof T0]: T0[K] }
// > = T1

// // it merge 2 static types and try to avoid of unnecessary options (`'`)
// export type DeepMergeTwoTypes<T, U> =
//   // ----- 2 added lines ------
//   // this line ⏬
//   [T, U] extends [any[], any[]]
//     // ... and this line ⏬
//     ? Zip_DeepMergeTwoTypes<T, U>
//     // check if generic types are objects
//     : [T, U] extends [{ [key: string]: unknown}, { [key: string]: unknown } ]
//       ? MergeTwoObjects<T, U>
//       : T | U

function deepFunctionInternal(data:any, steps:string[], cb:Function):any
{
  const step = steps.shift() || "";
  if(data instanceof Map)
  {
    if(step == "[]")
    {
      for(let entry of data.entries())
      {
        deepFunctionInternal(entry[1], [...steps], cb)
      }
      return
    }
    else
      throw new Error(`Step ${step} does not match Map`)
  }
  if(Array.isArray(data))
  {
    if(step == "[]")
    {
      if(steps.length != 0)
        data.forEach(c => deepFunctionInternal(c, [...steps], cb));
      else
        data.forEach((c, idx) => data[idx] = cb(c));
      return
    }
    else
      throw new Error(`Step ${step} does not match Array`)
  }
  if(data !== null && typeof(data) === 'object')
  {
    if(step in data)
    {
      if(steps.length != 0)
        deepFunctionInternal(data[step], [...steps], cb)
      else
        data[step] = cb(data[step])
      return
    }
  }
  throw new Error(`Missing type ${typeof data} for step ${step}`)
}

function deepFunction<TData extends object, TPath extends DeepKeyOf<TData>>(
  data: TData,
  path: TPath,
  cb:Function
)
{
  const steps = path.replaceAll("[]",".[]").split(".")
  deepFunctionInternal(data, steps, cb);
}

export function deepFilterArray<TData extends object, TPath extends DeepKeyOf<TData>>(
  data: TData,
  path: TPath,
  funcs: Function[]
):TData
{
  /*const steps = path.replaceAll("[]",".[]").split(".")
  const inner =  deepPickFromPathInternal(data, steps)
  if(Array.isArray(inner[1]))
    inner[0] = inner[1].filter((_, idx) => idx in indexes )*/
  deepFunction(data, path, (array:any) => {
    if(Array.isArray(array))
      return array.filter((c, idx) => funcs.some((f) => f(c, idx)));
    else if(typeof(array) === "object" )
    {
      return Object.fromEntries(Object.entries(array).filter(([k, v]) => funcs.some((f) => f(v, k))))
    }
    return array;
  })
  return data;
}

function deepPickFromPathInternal(data:any, steps:string[]):any
{
  if(steps.length == 0)
      return data;

  const step = steps.shift() || "";
  if(step == "" && steps.length > 0)
    return deepPickFromPathInternal(data, steps);
  if(data instanceof Map)
  {
    if(step == "[]")
    {
      const newMap = new Map();
      for(let entry of data.entries())
      {
        newMap.set(entry[0], deepPickFromPathInternal(entry[1], [...steps]))
      }
      return newMap;
    }
    else
      throw new Error(`Step ${step} does not match Map`)
  }
  if(Array.isArray(data))
  {
    if(step == "[]")
    {
      return data.map(c => deepPickFromPathInternal(c, [...steps]));
    }
    else
      throw new Error(`Step ${step} does not match Array`)
  }
  if(data !== null && typeof(data) === 'object')
  {
    if(step in data)
    {
      return {[step]:deepPickFromPathInternal(data[step], [...steps])}
    }
  }
  throw new Error(`Missing type ${typeof data} for step ${step}`)
}

export function deepPickFromPath<
  TData extends object,
  //TPath extends string,
  TPath extends DeepKeyOf<TData>>(
  data: TData,
  path: TPath,
):DeepPick<TData, TPath>
{
  const steps = path.replaceAll("[]",".[]").split(".")
  return deepPickFromPathInternal(data, steps) as DeepPick<TData, TPath>
}

export function getValueFromPath<
  TData,
  //TPath extends string,
  TPath extends DeepKeyOf<TData>,
  //TDefault = GetFieldType<TData, TPath>
  TDefault = DeepTypeLax<TData, TPath>
>(
  data: TData,
  path: TPath,
  defaultValue?: TDefault,
  indexes?:(number|string)[]
): {path:string, value:DeepTypeLax<TData, TPath> | TDefault} {
  const _indexes = (indexes || [])
  let i = 0;
  const replacedPath = path.replaceAll("[]", ".[]").replace(/\[\]/g, () => (_indexes[i++] ?? "[]").toString());
  const replacedPath2 = replacedPath.replaceAll(".", "/");
  const value = replacedPath
    .split(/[.[\]]/)
    .filter(Boolean)
    .reduce<DeepTypeLax<TData, TPath>>(
      (value, key) => {
        if(value instanceof Map)
        {
          if(value.has(key))
            return value.get(key)
          return value.get(parseInt(key))
        }
        else
          return (value as any)?.[key]
      },
      data as any
    );

  return {
    path:replacedPath2, 
    value:value !== undefined ? value : (defaultValue as TDefault)
  };
}

/*type DeepMerge<U, V> = U & V;

type ReduceUnion<
  U,
  Acc = undefined
> =
  [U] extends [never]
    ? Acc
    : U extends infer T
      ? ReduceUnion<
          Exclude<U, T>,
          DeepMerge<Acc, T>
        >
      : never*/

//type Rt = ReduceUnion<{a:number} | {b:number}>

/*type Fold<A, Acc> =
  [A] extends [never]
    ? Acc
    : A extends infer T
      ? Fold<Exclude<A, T>, Type<T, Acc>>
      : never*/

function isObject(item: any) {
    return (item && typeof item === 'object' && !Array.isArray(item));
}

export function deepCopy(data:any):any
{
  if(data instanceof Map)
  {
    const newMap = new Map()
    for(let entry of data.entries())
    {
      newMap.set(entry[0], deepCopy(entry[1]))
    }
    return newMap;
  }
  else if(Array.isArray(data))
  {
    return data.map(c => deepCopy(c));
  }
  else if(data !== null && typeof(data) === 'object')
  {
    return Object.fromEntries(Object.entries(data).map(([k, v]) => ([k, deepCopy(v)])))
  }
  return data;
}

export function deepMerge(target: any, ...sources: any[]): any {
    if (!sources.length) return target;
    const source = sources.shift();

    if (isObject(target) && isObject(source)) {
        for (const key in source) {
            if (isObject(source[key])) {
                if (!target[key]) Object.assign(target, { [key]: source[key] });
                deepMerge(target[key], source[key]);
            } else {
                Object.assign(target, { [key]: source[key] });
            }
        }
    }
    return deepMerge(target, ...sources);
}

export function deepMergeCopy(target: any, ...sources: any[]): any {
    if (!sources.length) return target;
    const source = sources.shift();

    if (isObject(target) && isObject(source)) {
        for (const key in source) {
            if (!target[key]) Object.assign(target, { [key]: deepCopy(source[key]) });
            else deepMergeCopy(target[key], source[key]);
        }
    }
    if(Array.isArray(target) && Array.isArray(source))
    {
      if(target.length == 0)
      {
        target = deepCopy(source);
      }
      else if(source.length != 0)
      {
        if(typeof(target[0]) === 'object')
        {
          // merge objects
          target = target.map((c, idx) => deepMergeCopy(c, source[idx]))
        }
        else
          target.push(...deepCopy(source))
      }
    }
    return deepMergeCopy(target, ...sources);
}
export function deepFreeze<T>(obj: T): T {
    Object.getOwnPropertyNames(obj).forEach(name => {
        const prop = (obj as any)[name];
        if (typeof prop === 'object' && prop !== null) {
            deepFreeze(prop);
        }
    });
    return Object.freeze(obj);
}

export const stringIdOrTranslation = z.object({
    bank:z.string(),
    id:z.string()
}).or(languageObjZod).or(z.string()).default("___MISSINGTEXT___");

export type StringIdOrTranslation = z.infer<typeof stringIdOrTranslation>;

export function getStringValue(data:StringIdOrTranslation, pageData:any, language:Languages = "jp"):string
{
  if(typeof(data) === "object")
  {
    if("bank" in data)
    {
      return pageData.language[data.bank][language][data.id];
    }
    else 
    {
      return data[language] || "";
    }
  }
  return "";
}
