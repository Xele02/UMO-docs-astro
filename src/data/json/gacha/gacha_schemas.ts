import { z } from "astro/zod";

/*
// New format

{
    "description":
    {
        "bg_id":"",
        "group_id":40007,
        "name": {
            "jp": "__レイのバースデーログインボーナスです。"
        },
        "feature":[229],
        "original_name":"ガチャ情報",
        "open_time":0,
        "sale_button_visible":0,
        "ver":2,
        "view_order":0
    },
    boxes:
    {
        "id":400070,
        "productType":2,
        "buy_limit":0,
        "opened_at":0,
        "item_set_name_for_api":[ "normal_lot_4_0007_0_assured" ],
        "name":"ガチャ情報",
        "original_name":"ガチャ情報",
        "closed_at":0,
        "label":4000701,
        "price_by_currency":{ "1001": 50 },
    },
    "status":2,
    "home_banner_image":40007,
    "home_pickup_image":40007,
    "pickup_image":40007,
    "product_image":40007,
    "title_image":40007,
    "media_title":40007,
    "media_banner":40007,
    "refs":["2017-09-11T06-53-39_907135029968433152_1.jpg",
    "2017-09-11T07-41-56_907147182196662272_1.jpg"
}


*/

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
        episode:z.preprocess((c:any) => c ? c.split(",") : [], z.array(z.coerce.number())).optional(),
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
        new_episode:z.preprocess((c:any) => c ? c.split(",") : [], z.array(z.coerce.number())).optional(),
        new_scene:z.preprocess((c:any) => c ? c.split(",") : [], z.array(z.coerce.number())).optional(),
        original_name:z.string(),
        one_day:z.coerce.boolean().optional(),
        open_time:z.number().optional(),
        pickup:z.preprocess((c:any) => c ? c.split(",") : [], z.array(z.coerce.number())).optional(),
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
    step_image:z.coerce.string().optional(),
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
        probability:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()),
        quantity:z.number(),
        value:z.number()
    })),
    probability_per_group_key:z.object({
        rarity_1:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_2:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_3:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_4:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_5:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_6:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
        rarity_7:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
    })
})

export const gachaStepupLotSchema = z.object({
    SAKASHO_CURRENT_DATE_TIME:z.number(),
    SAKASHO_CURRENT_MASTER_REVISION:z.number(),
    name:z.string(),
    original_name:z.string(),
    steps:z.array(z.object({
        step_index:z.number(),
        lots:z.record(z.string().regex(/lot_[0-9]+_(normal|rare)/), 
            z.object({
                count:z.number(),
                probability_per_group_key:z.object({
                    rarity_1:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                    rarity_2:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                    rarity_3:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                    rarity_4:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                    rarity_5:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                    rarity_6:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()).optional(),
                }),
                items:z.array(z.object({
                    group_key:z.string(),
                    name:z.string(),    
                    probability:z.preprocess((c:any) => c ? c.split(" ")[0] : "", z.coerce.number()),
                    quantity:z.number(),
                    value:z.number()
                })),
            }))
    })),
})

export type GachaSchema = z.infer<typeof gachaSchema>;
export type GachaSchemaPartial = Partial<GachaSchema>;
export type GachaLotSchema = z.infer<typeof gachaLotSchema>;
export type GachaStepupLotSchema = z.infer<typeof gachaStepupLotSchema>;
