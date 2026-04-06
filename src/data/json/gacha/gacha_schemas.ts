import { z } from "astro/zod";


export const gachaSchema = z.array(z.object({
    id:z.number(),
    productType:z.number(),
    buy_limit:z.number(),
    closed_at:z.number(),
    group_key:z.string().optional(),
    item_set_name_for_api:z.array(z.string()).optional(),
    imageUrl:z.string().optional(),
    label:z.number(),
    name:z.string(),
    original_name:z.string(),
    normal_lot_free_setting:z.object({
        duration_days:z.number().optional(),
        reset_hours:z.number().optional(),
        reset_count:z.number().optional()
    }).optional(),
    opened_at:z.number(),
    price_by_currency:z.preprocess((t:any) =>
        {
            var res = new Map()
            Object.entries(t).forEach(([k, v]:[k:any, v:any]) => {
                res.set(k, v)
            })
            return res;
        }, z.map(z.coerce.number(), z.coerce.number())),
    platform_product_id:z.string().optional(),
    price:z.number().optional(),
    description:z.object({
        banner_id:z.number().optional(),
        bg_id:z.string().describe("gc=(gachaicon) or pl=(plate) or int (plate)").optional(),
        close_at:z.number().optional(),
        cost_item_id:z.number().optional(),
        day_count:z.number().optional(),
        desc:z.string().optional(),
        disable_carousel:z.coerce.boolean().optional(),
        episode:z.preprocess((c:any) => c.split(","), z.array(z.coerce.number())).optional(),
        feature:z.array(z.number()).optional(),
        free_badge_mess:z.string().optional(),
        free_multi:z.string().optional(),
        free_single:z.string().optional(),
        free_only:z.coerce.boolean().optional(),
        free_texture_id:z.number().optional(),
        group_id:z.number().optional(),
        kakutei:z.number().or(z.string()).optional(),
        label:z.string().optional(),
        link_id:z.number().optional(),
        link_count:z.number().optional(),
        name:z.string(),
        new_episode:z.preprocess((c:any) => c.split(","), z.array(z.coerce.number())).optional(),
        new_scene:z.preprocess((c:any) => c.split(","), z.array(z.coerce.number())).optional(),
        original_name:z.string(),
        one_day:z.coerce.boolean().optional(),
        open_time:z.number().optional(),
        pickup:z.preprocess((c:any) => c.split(","), z.array(z.coerce.number())).optional(),
        sale_button_visible:z.coerce.boolean().optional().default(true),
        show_popup:z.coerce.boolean().optional(),
        templ:z.string().optional(),
        ver:z.number().optional(),
        view_order:z.number().optional(),
    }),
    guessed_entries:z.array(z.string()).optional(),
    reconst_entries:z.array(z.string()).optional(),
    refs:z.array(z.string()).optional(),
    status:z.number().optional().default(0),
    comments:z.string().optional(),
    home_banner_image:z.coerce.string().optional(),
    home_pickup_image:z.coerce.string().optional(),
    pickup_image:z.coerce.string().optional(),
    product_image:z.coerce.string().optional(),
    title_image:z.coerce.string().optional(),
    media_title:z.coerce.string().optional(),
    media_banner:z.coerce.string().optional(),
}));

export const gachaLotSchema = z.object({
    SAKASHO_CURRENT_DATE_TIME:z.number(),
    SAKASHO_CURRENT_MASTER_REVISION:z.number(),
    description:z.string(),
    items:z.array(z.object({
        group_key:z.string(),
        name:z.string(),
        probability:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()),
        quantity:z.number(),
        value:z.number()
    })),
    probability_per_group_key:z.object({
        rarity_1:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_2:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_3:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_4:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_5:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_6:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
        rarity_7:z.preprocess((c:any) => c.split(" ")[0], z.coerce.number()).optional(),
    })
})

export type GachaSchema = z.infer<typeof gachaSchema>;
export type GachaSchemaPartial = Partial<GachaSchema>;
export type GachaLotSchema = z.infer<typeof gachaLotSchema>;
