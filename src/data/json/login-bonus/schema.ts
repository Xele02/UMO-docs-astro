import { z } from "astro/zod";

export const loginBonusSchema = z.object({
    id:z.number(),
    name:z.string(),
    description:z.string(),
    name_for_apis:z.string(),
    opened_at:z.number(),
    closed_at:z.number(),
    reset_at:z.number(),
    max_count:z.number().nullable().optional(),
    max_period:z.number().nullable().optional(),
    repeat_with_count:z.boolean().optional(),
    repeat_with_period:z.boolean().optional(),
    prizes:z.array(z.object(
        {
            inventory_message:z.string(),
            is_lot:z.boolean(),
            items:z.array(z.object(
                {
                    count:z.number(),
                    name:z.string(),
                    type:z.number(),
                    value:z.number()
                })
            ),
            required_count:z.number()
        }),
    ).optional(),
    refs:z.array(z.string()).optional(),
    status:z.number().optional().default(0),
    comments:z.string().optional(),
    home_banner_image:z.number().optional(),
});

export type LoginBonusSchema = z.infer<typeof loginBonusSchema>;
