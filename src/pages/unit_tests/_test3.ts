// @ts-nocheck
import type { DatabaseType, PageDataDatabaseDeepPickArray } from "@components/database/helpers_client"
import type { DeepKeyOf, DeepMergeArray } from "@components/helpers_client"
import type { Banks, languages } from "@components/PageContext"
import { PageDataSpecBuilder, type MergeSpec, type PageDataFlag, type PageDataSpecBuilderInfer, type PageDataSpecInner } from "@components/pagedatabuilder/helpers_client"
import { PageDataBuilder } from "@components/pagedatabuilder/helpers_server"
import { z } from "astro/zod"

export type Test3_Name1 = "a" | "b"
export type Test3_Name2 = "z" | "y"

export type Test3_C<T extends Test3_A<Test3_Name1, Test3_Name2>[]> = {} /*Something depending of all Test3_Name1/Test3_Name2*/

export type Test3_A<T1 extends Test3_Name1, T2 extends Test3_Name2> = {
    var1:T1,
    var2:T2
}

export type Test3_B<T extends Test3_A<Test3_Name1, Test3_Name2>[]> = {
    data:T,
    data2:Test3_C<T>
}


type NormalizeAdd2<V> = 
  V extends (infer U)[] ? {[K in (U & Banks)]:Writable<typeof languages>} :
  V extends object ? {-readonly [K in keyof V]:Writable<V[K]>} : 
  never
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
type MergeTuples<
    A extends any[],
    B extends any[]
> = [...A, ...B];
type Writable<T>={
  -readonly [K in keyof T]:T[K]
}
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

/*const pageData = await new PageDataBuilder().addSpec({
        language:["master", "common"],
    } as const, pageDataGetCostumeName)
    .then(b => b.build());
type T = MergeSpecs<[{
        language:["master", "common"]
    },typeof pageDataGetCostumeName]>*/
type TTT = NormalizeAdd2<["master", "common"]>
type TTT2 = NormalizeAdd2<{readonly master:readonly ["en", "jp"]}>
type TT = MergeLanguage<NormalizeAdd2<readonly ["master", "common"]>, NormalizeAdd2<{readonly master:readonly ["en", "jp"]}>>
type TT3 = MergeLanguage<NormalizeAdd2<{master:["en", "fr"]}>, NormalizeAdd2<{master:["en", "jp"]}>>
type TTTT = MergeSpec<{language:["master, common"]},{language:{master:["en"]}}>
type TTTTT = MergeSpec<{
    readonly language: ["master", "common"];
}, MergeSpec<{
    readonly database: ["costume"];
    readonly flag: ["GetCostumeInfo"];
}, {
    readonly language: {
        readonly master: ["en", "jp"];
    };
    readonly flag: ["GetCostumeName"];
}>>
type TTTTT2 = MergeSpec<{
    readonly language: ["master", "common"];
}, {
    readonly language: {
        readonly master: ["en", "jp"];
    };
}>


type PageDataGetCostumeInfo = DeepMergeArray<[PageDataDatabaseDeepPickArray<"costume",["CDENCMNHNGA[].JPIDIENBGKH","CDENCMNHNGA[].AHHJLDLAPAN","CDENCMNHNGA[].DAJGPBLEEOB"]>, PageDataFlag<"GetCostumeInfo">]>
const pageDataGetCostumeInfo = {
    database:["costume"],
    flag:["GetCostumeInfo"]
} as const satisfies PageDataSpecInner
const pageDataGetCostumeInfoBuild = new PageDataSpecBuilder()
    .addDatabaseDeepPick("costume","CDENCMNHNGA[].JPIDIENBGKH")
    .addDatabaseDeepPick("costume","CDENCMNHNGA[].AHHJLDLAPAN")
    .addDatabaseDeepPick("costume","CDENCMNHNGA[].DAJGPBLEEOB")
    .addFlag("GetCostumeInfo");
type PageDataGetCostumeInfo_ = PageDataSpecBuilderInfer<typeof pageDataGetCostumeInfoBuild>;
const pageDataGetCostumeInfo_ = pageDataGetCostumeInfoBuild.build();

const aa = {a:["diva", "costume"]} as const;
type AA = typeof aa;
type EE = ["diva"];
const ee:EE = ["diva"]

const list = ["ANAJIAENLNB", "HFIDCMNFBJG", "PFJCOCPKABN", "JFJDLEMNKFE", "GDOLPGBLMEA", "ONDFNOOICLE", "HCFOMFDPGEC"] as const;

const paths = list.map(
  c => `CDENCMNHNGA[].CMCKNKKCNDK[].${c}`as
      `CDENCMNHNGA[].CMCKNKKCNDK[].${typeof c}`
) satisfies readonly DeepKeyOf<DatabaseType<"diva">>[];


const builder = new PageDataSpecBuilder()
    //.addDatabase(["diva"] as const).addDatabase(['valkyrie', "costume"])
    //.addFlag("A").addFlag("B")
    //.addDatabaseDeepPick("costume","CDENCMNHNGA[].JPIDIENBGKH").addDatabaseDeepPick("costume","CDENCMNHNGA[].AHHJLDLAPAN")
    //.addLanguage(["master", "common"])
    //.addLanguage({master:["en"], adv_text:["jp"]})
    //.addFb(["adventure"])
    //.addFbDeepPick("costume", "AMNNIENGDHI[].IIFJDHKAMED[]")
    .addSlug("costume")

const pData = builder.build();
//type PData = ReturnType<typeof builder.infer>;
type PData = PageDataSpecBuilderInfer<typeof builder>

const pageData_:PData = await new PageDataBuilder().addSpec(pData).then(b => b.build());

const builder2 = new PageDataSpecBuilder().addBuilder(builder).addDatabase(["valkyrie"]).addFlag("BB");
const pData2 = builder2.build();
type PData2 = PageDataSpecBuilderInfer<typeof builder2>
const pageData2_:PData2 = await new PageDataBuilder().addSpec(pData2).then(b => b.build());

const builder3 = new PageDataSpecBuilder().addDatabase(["costume"]).addLanguage({master:["jp", "en"]})/*.addSlug("diva")*/.build()

const zodtest = z.string();
type Z = z.infer<typeof zodtest>
