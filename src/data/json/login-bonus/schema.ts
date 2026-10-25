import { stringIdOrTranslation } from "@components/helpers_client";
import { z } from "astro/zod";

export const loginBonusSchemaSimple = z.object({
    id:z.number(),
    name:stringIdOrTranslation,
    description:stringIdOrTranslation.optional(),
    type:z.string(),
    bg_id:z.string().optional(), // optional if type == "regular"
    opened_at:z.number().default(0),
    closed_at:z.number().default(0),
    repeat_with_count:z.number().optional(),
    repeat_with_period:z.number().optional(),
    inventory_message:stringIdOrTranslation,
    prizes:z.array(z.object({
        items : z.array(z.object({
            item_id:z.number(),
            count:z.number()
        }))
    })).or(z.string()), // string if needed but not set

    refs:z.array(z.string()).optional(),
    status:z.number().optional().default(0),
    comments:z.string().optional(),
    home_banner_image:z.number().optional(),
});

export type LoginBonusSchemaSimple = z.infer<typeof loginBonusSchemaSimple>;
