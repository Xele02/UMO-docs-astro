import { z } from "astro/zod";

export const eventScoreSchema = z.object({
    settings:z.object(
    {
        id:z.number().default(-1),
        name:z.string().default("--"),
        ranking_name:z.string().default("--"),
        name_for_api:z.string().default("--"),
        ranking_start:z.number().default(-1),
        ranking_end:z.number().default(-1),
        ranking_end2:z.number().default(-1),
        reward_start:z.number().default(-1),
        reward_end:z.number().default(-1),
        reward_end2:z.number().default(-1),
        ranking_reward_scene:z.number().default(-1),
        month_odd:z.number().default(-1),
        day_group:z.number().default(-1),
        save_idx:z.number().default(-1),
        extream_open:z.number().default(-1),
        ranking_support:z.number().default(-1),
        free_music:z.preprocess((t:any) => t.split(","), z.array(z.coerce.number())).default([]),
        key_prefix:z.string().default("--"),
        ranking_threshold:z.array(z.number()).default([-1])
    }),
    int_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())),
    string_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())),
    ADPFKHEMNBL:z.array(z.object({
        id:z.number(),
        v1:z.number(),
        v2:z.number()
    })),
    rewards:z.array(z.object({
        ranking_threshold:z.number().default(-1),
        rewards:z.array(z.object({
            item_id:z.number().default(-1),
            number:z.number().default(-1)
        })).default([])
    })).default([]),
    players_results:z.array(z.object({
        rank:z.number(),
        score:z.number()
    })).optional(),
    refs:z.array(z.string()).optional(),
    status:z.number().default(0),
    comments:z.string().optional(),
    media_banner:z.number().optional(),
    media_title:z.number().optional(),
    banner:z.number().optional(),
    home_pickup_image:z.number().optional(),
    home_banner_image:z.number().optional(),
});

export type EventScoreSchema = z.infer<typeof eventScoreSchema>;
