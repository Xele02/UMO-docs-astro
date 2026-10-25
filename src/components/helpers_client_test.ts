// @ts-nocheck
import Test from "@pages/unit_tests/test.astro";
import { type DeepMerge, type DeepPick, type DeepType } from "./helpers_client"

type Test = {
    a?:{
        d: boolean,
        b:{
            c:number
        }
    },
    d:{
      e:number
    },
    f:{
      g:number,
      h:number
    }[],
    g:Map<number, {
      k:number,
      l:boolean,
      m:number,
      p:{
        a:number
        b:number
      }[]
    }>
    h:number[][],
    z:boolean,
    ornull:{a:number} | {b:string} | null
    ornull2:{a:number} | {b:string} | null
}

const testDataMap:DeepType<Test, "g"> = new Map();
testDataMap.set(1, {k:2, l:true, m:8, p:[{a:8, b:9}, {a:7, b:10}]})
const testData:Test = {
    a:{
        d:false,
        b:{
            c:2
        }
    },
    d:{
        e:5
    },
    f:[{
        g:6,
        h:7
    }, {
        g:9,
        h:10
    }],
    g:testDataMap,
    h:[[2, 8, 6], [4, 5]],
    z:true,
    ornull:{a:7},
    ornull2:null
}

type TTTT2 = {
    a: {
        b: {
            c: number;
        };
    };
  } | { 
    c:{}
// } | {
//     f: {
//         g: number;
//     }[];
// } | {
//     f: {
//         h: number;
//     }[];
}

type TTTT3 = [{
    f: {
        g: number;
    }[];
},{
    f: {
        h: number;
    }[];
}
]

type T = DeepPick<Test, "a.b">
type TTT2 = DeepPick<Test, "g[].k">
type TTT3 = DeepPick<Test, "g[].p">
type TTT4 = DeepPick<Test, "g[].p[]">
type TTT5 = DeepPick<Test, "g[].p[].a">
type TTTT = DeepPick<Test, ["a.b","d","f[].g","f[].h", "g[].k", "g[].l"]>;
const map:DeepType<TTTT, "g"> = new Map()
map.set(1, {k:1, l:true})
const TTTT_test:TTTT = {a:{b:{c:2}}, d:{e:2}, f:[{g:1, h:2}, {g:4, h:5}], g:map}
//type TTT = DeepMergeUnion<TTTT2>
type TT2 = DeepMerge<TTTT3[0], TTTT3[1]>
type TT = DeepPick<Test, "f[]">
type TT8 = DeepPick<Test, "ornull">
type TT9 = DeepPick<Test, "ornull2">

type TestT<T> = T extends object ? T : never

type T2 = DeepType<Test, "a.b.c">
const n2:T2|undefined = testData.a?.b.c
type T2P = DeepPick<Test, "a.b.c">
const n2P:{a?:{b:{c:number}}} = testData

type T4 = DeepType<Test, "f">
const n4:T4 = testData.f;
type T4P = DeepPick<Test, "f">
const n4P:TestT<T4P> = testData

type T5 = DeepType<Test, "f[]">
const n5:T5 = testData.f[0]
type T5P = DeepPick<Test, "f[]">
const n5P:TestT<T5P> = testData

type T6 = DeepType<Test, "f[].g">
const n6:T6 = testData.f[0].g;
type T6P = DeepPick<Test, "f[].g">
const n6P:TestT<T6P> = testData

type T8 = DeepType<Test, "g">
const n8:T8 = testData.g;
type T8P = DeepPick<Test, "g">
const n8P:TestT<T8P> = testData

type T9 = DeepType<Test, "g[]">
const n9:T9|undefined = testData.g.get(1)
type T9P = DeepPick<Test, "g[]">
const n9P:TestT<T9P> = testData

type T10 = DeepType<Test, "g[].k">
const n10:T10|undefined = testData.g.get(1)?.k
type T10P = DeepPick<Test, "g[].k">
const n10P:TestT<T10P> = testData

type T16 = DeepType<Test, "g[].l">
const n16:T16|undefined = testData.g.get(1)?.l
type T16P = DeepPick<Test, "g[].l">
const n16P:TestT<T16P> = testData

type T11 = DeepType<Test, "g[].p">
const n11:T11|undefined = testData.g.get(1)?.p
type T11P = DeepPick<Test, "g[].p">
const n11P:TestT<T11P> = testData

type T12 = DeepType<Test, "g[].p[]">
const n12:T12|undefined = testData.g.get(1)?.p[1]
type T12P = DeepPick<Test, "g[].p[]">
const n12P:TestT<T12P> = testData

type T13 = DeepType<Test, "h">
const n13:T13|undefined = testData.h
type T13P = DeepPick<Test, "h">
const n13P:TestT<T13P> = testData

type T14 = DeepType<Test, "h[]">
const n14:T14|undefined = testData.h[0]
type T14P = DeepPick<Test, "h[]">
const n14P:TestT<T14P> = testData

type T15 = DeepType<Test, "h[][]">
const n15:T15|undefined = testData.h[0][1]
type T15P = DeepPick<Test, "h[][]">
const n15P:TestT<T15P> = testData

type T17 = DeepType<Test, "a.d">
const n17:T17|undefined = testData.a?.d
type T17P = DeepPick<Test, "a.d">
const n17P:{a?:{d:boolean}} = testData

type T18 = DeepType<Test, "z">
const n18:T18 = testData.z
type T18P = DeepPick<Test, "z">
const n18P:TestT<T18P> = testData

// type T3 = DeepType<PageData, "database.adventure.CDENCMNHNGA[]">
// type T7 = DeepType<PageData, "database.adventure.CDENCMNHNGA[].BPNKGDGBBFG">

// function test()
// {
//   //const test:Test = {a:{b:{c:2}}}
//   //const test2 = getValue(pageData, path<PageData>().pick("database").done());
//   //const test2 = getValue(data, path<Data>().pick("varA").index(0).done())
//   //const test2 = getValueFromPath(pageData, "database.adventure.CDENCMNHNGA[].BPNKGDGBBFG", undefined, [0]);

// }
