import { z } from "astro/zod";

export const eventCollectionSchema = z.object({
    settings:z.object(
    {
        id:z.number(), // OBGBAOLONDD
        name:z.string(), // OPFGFINHFCE
        ranking_name:z.string(), // HEDAGCNPHGD
        IDGAEEJLGIK:z.string(),
        name_for_api:z.string(), // OCGFKMHNEOF
        OGMGLOFKKPA:z.string(),
        desc:z.string(), // FEMMDNIELFC
        ranking_start:z.number(), // BONDDBOFBND
        EHHFFKAFOMC:z.number(),
        ranking_end:z.number(), // HPNOGLIFJOP
        ranking_end2:z.number(), // LNFKGHNHJKE
        reward_start:z.number(), // JGMDAOACOJF
        reward_end:z.number(), // IDDBFFBPNGI
        reward_end2:z.number(), // KNLGKBBIBOH
        inventory_end_date:z.number(), // JBFDHOIKAIK
        ranking_reward_scene:z.number(), // KHIKEGLBGAF
        DPJCFLKFEPN:z.number(),
        item_type:z.number(), // MJBKGOJBPAD
        month_odd:z.number(), // JMJDLDEIFKE
        day_group:z.number(), // AHKNMANFILO
        save_idx:z.number(), // MOEKELIIDEO
        lb:z.string(), // OMCAOJJGOGG
        EKJFNHHKBPL:z.number(),
        key_prefix:z.string(), // OCDMGOGMHGE
        PJBILOFOCIC:z.string(),
        MPKNCMEAMLO:z.number(),
        extream_open:z.number(), // AHKPNPNOAMO
        ranking_support:z.number(), // HKKNEAGCIEB
        free_music:z.array(z.coerce.number()), // KOHMHBGOFFI
        HKEAFPNNAPC:z.array(z.coerce.number()),
        MCDPPHKEMJI:z.array(z.coerce.number()),
        BJHHDGCOACI:z.array(z.coerce.number()),
        JDDIOIMOFDE:z.array(z.coerce.number()),
        DMDHPBNAPKI:z.array(z.coerce.number()), // DMDHPBNAPKI /2
        HOJFGDGNBCF:z.array(z.coerce.number()), // DMDHPBNAPKI /2eme moitié
        ranking_threshold:z.array(z.number()), // JHPCPNJJHLI
        start_adventure_id:z.number(), // HIOOGLEJBKM
        end_adventure_id:z.number(), // FJCADCDNPMP
        help_ids:z.array(z.number()), // EJBGHLOOLBC
        drops:z.array(z.number()) // EEOGPJJCKHH
    }),
    total_rewards:z.array(z.object({ // MCHFABAKPMH
        id:z.number(),  //PPFNGGCBJKC
        point:z.number(), // FOILNHKHHDF
        pickup:z.boolean(), // JOPPFEHKNFO
        rewards:z.array(z.object({
            item_id:z.number(), // AIHOJKFNEEN
            count:z.number(), // BFINGCJHOHI
            reward_id:z.number(), // JJHPDDPKBHF
            is_limited:z.boolean(), // HJAFPEBIBOP
        }))
    })),
    event_music:z.array(z.object({ // GHIHAGAOPNC
        id:z.number(), //_PPFNGGCBJKC
        enabled:z.number(), // PLALNIIBLOF
        free_music:z.number(), // MPLGPBNJDJB
        bonus:z.number(), // DKHIHHMOIKM
        opent_at:z.number(), // PDBPFJJCADD
        close_at:z.number() // FDBNFFNFOND
    })),
    quests:z.array(z.object({ // Todo questschema // MDDOGIAFDEI
        desc:z.string(), // FEMMDNIELFC traduit
        desc_balloon:z.string(), // BGBJPGEIEDE traduit
        enabled:z.number(), // PLALNIIBLOF
        LMPPENOILPF:z.number(), // ADCKKAFCIAC
        id:z.number(), // PPFNGGCBJKC
        type:z.number(), // GBJFNGCDKPM
        group:z.number().optional(),
        target_music_type:z.number(), // BDKFOMGCOOE
        target_music_condition_id:z.number(), // PJGIAKGGHPF
        target_difficulty_type:z.number(), // MMCBOJHFDEF
        target_unit_type:z.number(), // JBECECBFFBF
        target_unit_condition_id:z.number(), // LDOMFAMFGLM
        target_unit_condition_value:z.number(), // BMDGADMKOIH
        target_clear_type:z.number(), // AIIEBILNLGO
        target_clear_condition_id:z.number(), // JOGDEMBADLO
        target_clear_condition_value:z.number(), // GMJBANCDOJK
        target_clear_count:z.number(), // AIEOAMKDHJC
        target_next_music:z.number().optional(),
        OOLNFBFBONH:z.number().optional(),
        JAFIPGKNCAA:z.number().optional(),
        JJALDEPKCIJ:z.number().optional(),
        HJNLDPMJFLB:z.number().optional(),
        item_id:z.number(), // GLCLFMGPMAN
        item_count:z.number(), // MBJIFDBEDAC
        slt:z.number(), // JJHPDDPKBHF
        slt2:z.number(), // KOACGMPOIGN
        link_quest_id:z.number(), // HLOBFDBFINJ
        order:z.number(), // FPOMEEJFBIG
        opened_at:z.number(), // FNEIADJMHHO
        close_at:z.number(), // EICJBAEDMNM
        is_limited:z.boolean() // HJAFPEBIBOP != 0
    })),
    bonuses:z.array(z.object({ // OLACFKILCFD
        id:z.number(), // PPFNGGCBJKC
        scene_id:z.number(), // CNKFPJCGNFE
        bonus_before:z.number(), // GNFBMCGMCFO
        bonus_after:z.number() // BFFGFAMJAIG
    })).optional(),
    episode_bonus_by_scene_rarity:z.array(z.object({ // MIOCOKLMLBD
        id:z.number(), // PPFNGGCBJKC
        bonus_before:z.number(), // GNFBMCGMCFO
        bonus_after:z.number() // BFFGFAMJAIG
    })).optional(),
    episode_bonus_info:z.array(z.object({ // IEJLJIHIDJC
        episode_id:z.number(), // KHPHAAMGMJP
        base_bonus:z.number(), // OFIAENKCJME
        gacha_ids:z.array(z.number()) // JMLCLHHLJHM
    })).optional(),
    ADPFKHEMNBL:z.array(z.object({ // KIEKMCKCMGD/2
        id:z.number(), // PPFNGGCBJKC
        v1:z.number(), //KFCIJBLDHOK
        v2:z.number()  //JLEIHOEGMOP
    })),
    GKCBPNPEJJF:z.array(z.object({ // KIEKMCKCMGD 2nd part
        id:z.number(), // PPFNGGCBJKC
        v1:z.number(), //KFCIJBLDHOK
        v2:z.number()  //JLEIHOEGMOP
    })),
    MBHDIJJEOFL:z.array(z.object({ // MHKNGJMEGFI
        id:z.number(), // PPFNGGCBJKC
        type:z.number(), // GBJFNGCDKPM
        value:z.number(), // JBGEEPFKIGG
        spurt:z.number() // MAFAIIHJAFG
    })),
    banner_info:z.array(z.object({ // IHNBOEPLJKE
        id:z.number(), // PPFNGGCBJKC
        open_at:z.number(), // PDBPFJJCADD
        close_at:z.number(), // FDBNFFNFOND
        desc:z.string() // FEMMDNIELFC
    })),
    int_params:z.preprocess((t:any) => // BHGDNGHDDAC LJNAKDMILMC/JBGEEPFKIGG
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())),
    string_params:z.preprocess((t:any) => // MHGMDJNOLMI LJNAKDMILMC/JBGEEPFKIGG
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())),
    rewards:z.array(z.object({
        ranking_threshold:z.number(),
        rewards:z.array(z.object({
            item_id:z.number(),
            number:z.number()
        }))
    })).optional(),
    song_rewards:z.array(z.object({
        ranking_threshold:z.number(),
        rewards:z.array(z.object({
            item_id:z.number(),
            number:z.number()
        }))
    })).optional(),
    players_results:z.array(z.object({
        rank:z.number(),
        point:z.number()
    })).optional(),
    players_song_results:z.array(z.object({
        rank:z.number(),
        point:z.number()
    })).optional(),
    refs:z.array(z.string()).optional(),
    status:z.number().optional().default(0),
    comments:z.string().optional(),
    media_banner:z.number().optional(),
    media_title:z.number().optional(),
    home_pickup_image:z.number().optional(),
    home_banner_image:z.number().optional(),
    banner:z.number().optional(),
    music_image:z.number().optional(),
    background:z.number().default(-1),
    sources_url:z.array(z.string()).optional()
});

export const eventCollectionSchemaPartial = z.object({
    settings:z.object(
    {
        id:z.number().optional(),
        name:z.string().optional(),
        ranking_name:z.string().optional(),
        IDGAEEJLGIK:z.string().optional(),
        name_for_api:z.string().optional(),
        OGMGLOFKKPA:z.string().optional(),
        desc:z.string().optional(),
        ranking_start:z.number().optional(),
        EHHFFKAFOMC:z.number().optional(),
        ranking_end:z.number().optional(),
        ranking_end2:z.number().optional(),
        reward_start:z.number().optional(),
        reward_end:z.number().optional(),
        reward_end2:z.number().optional(),
        inventory_end_date:z.number().optional(),
        ranking_reward_scene:z.number().optional(),
        DPJCFLKFEPN:z.number().optional(),
        item_type:z.number().optional(),
        month_odd:z.number().optional(),
        day_group:z.number().optional(),
        save_idx:z.number().optional(),
        lb:z.string().optional(),
        EKJFNHHKBPL:z.number().optional(),
        key_prefix:z.string().optional(),
        PJBILOFOCIC:z.string().optional(),
        MPKNCMEAMLO:z.number().optional(),
        extream_open:z.number().optional(),
        ranking_support:z.number().optional(),
        free_music:z.array(z.coerce.number()).optional(),
        HKEAFPNNAPC:z.array(z.coerce.number()).optional(),
        MCDPPHKEMJI:z.array(z.coerce.number()).optional(),
        BJHHDGCOACI:z.array(z.coerce.number()).optional(),
        JDDIOIMOFDE:z.array(z.coerce.number()).optional(),
        DMDHPBNAPKI:z.array(z.coerce.number()).optional(),
        HOJFGDGNBCF:z.array(z.coerce.number()).optional(),
        ranking_threshold:z.array(z.number()).optional(),
        start_adventure_id:z.number().optional(),
        end_adventure_id:z.number().optional(),
        help_ids:z.array(z.number()).optional(),
        drops:z.array(z.number().optional())
    }).optional(),
    total_rewards:z.array(z.object({
        id:z.number().optional(),
        point:z.number().optional(),
        pickup:z.boolean().optional(),
        rewards:z.array(z.object({
            item_id:z.number().optional(),
            count:z.number().optional(),
            reward_id:z.number().optional(),
            is_limited:z.boolean().optional(),
            pickup:z.boolean().optional()
        })).optional()
    })).optional(),
    event_music:z.array(z.object({
        id:z.number().optional(),
        enabled:z.number().optional(),
        free_music:z.number().optional(),
        bonus:z.number().optional(),
        opent_at:z.number().optional(),
        close_at:z.number().optional()
    })).optional(),
    quests:z.array(z.object({ // Todo questschema
        name:z.string().optional(),
        desc:z.string().optional(),
        desc_balloon:z.string().optional(),
        enabled:z.number().optional(),
        LMPPENOILPF:z.number().optional(),
        id:z.number().optional(),
        type:z.number().optional(),
        group:z.number().optional(),
        target_music_type:z.number().optional(),
        target_music_condition_id:z.number().optional(),
        target_difficulty_type:z.number().optional(),
        target_unit_type:z.number().optional(),
        target_unit_condition_id:z.number().optional(),
        target_unit_condition_value:z.number().optional(),
        target_clear_type:z.number().optional(),
        target_clear_condition_id:z.number().optional(),
        target_clear_condition_value:z.number().optional(),
        target_clear_count:z.number().optional(),
        target_next_music:z.number().optional(),
        OOLNFBFBONH:z.number().optional(),
        JAFIPGKNCAA:z.number().optional(),
        JJALDEPKCIJ:z.number().optional(),
        HJNLDPMJFLB:z.number().optional(),
        item_id:z.number().optional(),
        item_count:z.number().optional(),
        slt:z.number().optional(),
        slt2:z.number().optional(),
        link_quest_id:z.number().optional(),
        order:z.number().optional(),
        opened_at:z.number().optional(),
        close_at:z.number().optional(),
        is_limited:z.boolean().optional()
    })).optional(),
    bonuses:z.array(z.object({
        id:z.number().optional(),
        scene_id:z.number().optional(),
        bonus_before:z.number().optional(),
        bonus_after:z.number().optional()
    })).optional(),
    episode_bonus_by_scene_rarity:z.array(z.object({
        id:z.number().optional(),
        bonus_before:z.number().optional(),
        bonus_after:z.number().optional()
    })).optional(),
    episode_bonus_info:z.array(z.object({
        episode_id:z.number().optional(),
        base_bonus:z.number().optional(),
        gacha_ids:z.array(z.number()).optional()
    })).optional(),
    ADPFKHEMNBL:z.array(z.object({
        id:z.number().optional(),
        v1:z.number().optional(),
        v2:z.number().optional()
    })).optional(),
    GKCBPNPEJJF:z.array(z.object({
        id:z.number().optional(),
        v1:z.number().optional(),
        v2:z.number().optional()
    })).optional(),
    MBHDIJJEOFL:z.array(z.object({
        id:z.number().optional(),
        type:z.number().optional(),
        value:z.number().optional(),
        spurt:z.number().optional()
    })).optional(),
    banner_info:z.array(z.object({
        id:z.number().optional(),
        open_at:z.number().optional(),
        close_at:z.number().optional(),
        desc:z.string().optional()
    })).optional(),
    int_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())).optional(),
    string_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())).optional(),
    rewards:z.array(z.object({
        ranking_threshold:z.number().optional(),
        rewards:z.array(z.object({
            item_id:z.number().optional(),
            number:z.number().optional()
        })).optional()
    })).optional(),
    song_rewards:z.array(z.object({
        ranking_threshold:z.number().optional(),
        rewards:z.array(z.object({
            item_id:z.number().optional(),
            number:z.number().optional()
        })).optional()
    })).optional(),
    players_results:z.array(z.object({
        rank:z.number().optional(),
        point:z.number().optional()
    })).optional(),
    refs:z.array(z.string()).optional(),
    status:z.number().optional().default(0),
    comments:z.string().optional(),
    media_banner:z.number().optional(),
    home_pickup_image:z.number().optional(),
    home_banner_image:z.number().optional(),
    banner:z.number().optional(),
    music_image:z.number().optional(),
    sources_url:z.array(z.string()).optional()
});

export type EventCollectionSchema = z.infer<typeof eventCollectionSchema>;
export type EventCollectionSchemaPartial = z.infer<typeof eventCollectionSchemaPartial>;
