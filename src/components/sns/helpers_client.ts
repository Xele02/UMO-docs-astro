import { z } from "astro/zod";


export const snsDataSchema = z.object({}).catchall(z.object({
    talkId:z.number(),
    startIndex:z.number(),
    endIndex:z.number(),
    headMessageIndex:z.number(),
    snsTalkDatas:z.array(z.object({
        index:z.number(),
        charaId:z.number(),
        windowShapeId:z.number(),
        windowSizeId:z.number(),
        messageIndex:z.number(),
        timeOffset:z.number()
    }))
}))

export type snsDataSchema = z.infer<typeof snsDataSchema>;
