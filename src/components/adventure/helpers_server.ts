import { z } from "astro/zod";

export const adv_schema = z.object({
    PIIOHCJFHBD:z.array(z.object({
        BBPHAPFBFHK:z.number(),
        IIBAJDOLFBM:z.array(z.object({
            BNFLNMGOJCM:z.number(),
            BPODDGNIDBG:z.array(z.string())
        })),
        GELNDPJNLJM:z.number(),
        IAHNDJDBCAJ:z.string()
    }))
})

export type AdvSchema = z.infer<typeof adv_schema>;

export async function getAdvList():Promise<string[]>
{
    return (await import('@data/json/adv/advList.json')).default;
}

export async function getBgsList():Promise<number[]>
{
    return (await import('@public/data/images/adv/bg/bglist.json')).default;
}

export async function getCharactersList():Promise<{[k:string]:number[]}>
{
    return (await import('@public/data/images/adv/chara/charaList.json')).default;
}

export async function getAdvData(adv:string):Promise<AdvSchema>
{
    return (await import(`../../data/json/adv/${adv.padStart(6, '0')}.fb.json`)).default;
}
