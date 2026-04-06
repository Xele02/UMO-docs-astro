import { z } from "astro/zod";

export const eventQuestSchema = z.object({
    settings:z.object( // NGHKJOEDLIP
    {
        id:z.number(), // OBGBAOLONDD
        name:z.string(), // OPFGFINHFCE
        ranking_name:z.string(), // HEDAGCNPHGD
        name_for_api:z.string(), // OCGFKMHNEOF
        desc:z.string(), // FEMMDNIELFC
        ranking_start:z.number(), // BONDDBOFBND
        ranking_end:z.number(), // HPNOGLIFJOP
        EHHFFKAFOMC:z.number(),
        ranking_end2:z.number(), // LNFKGHNHJKE
        reward_start:z.number(), // JGMDAOACOJF
        reward_end:z.number(), // IDDBFFBPNGI
        reward_end2:z.number(), // KNLGKBBIBOH
        ranking_reward_scene:z.number(), // KHIKEGLBGAF
        DPJCFLKFEPN:z.number(),
        item_type:z.number(), // MJBKGOJBPAD
        songs:z.number(), // JKFPADIAKCK
        EKJFNHHKBPL:z.number(),
        month_odd:z.number(), // POGEFBMBPCB
        day_group:z.number(), // AHKNMANFILO
        save_idx:z.number(), // MOEKELIIDEO
        ranking_support:z.number(), // HKKNEAGCIEB
        extream_open:z.number(), // AHKPNPNOAMO
        lb:z.string(), // OMCAOJJGOGG
        key_prefix:z.string(), // OCDMGOGMHGE
        ranking_threshold:z.array(z.number()), // JHPCPNJJHLI
        EPHAKDAPAHE:z.array(z.number()),
        play_cost:z.array(z.number()), // HIAMHLLHAON
        BKBEPOFJOJG:z.array(z.number()),
        start_adventure_id:z.number(), // HIOOGLEJBKM
        end_adventure_id:z.number(), // FJCADCDNPMP
        help_ids:z.array(z.number()), // EJBGHLOOLBC
        drops:z.array(z.number()), // EEOGPJJCKHH
        HEABAENHIDE:z.array(z.number())
    }),
    total_rewards:z.array(z.object({ // FCIPEDFHFEM
        id:z.number(),  //PPFNGGCBJKC
        point:z.number(), // DNBFMLBNAEE
        pickup:z.boolean(), // JOPPFEHKNFO
        rewards:z.array(z.object({ // AHJNPEAMCCH
            item_id:z.number(), // GLCLFMGPMAN
            count:z.number(), // HMFFHLPNMPH
            reward_id:z.number(), // NMKEOMCMIPP
        }))
    })),
    quests:z.array(z.object({ // Todo questschema // NNMPGOAGEOL
        desc:z.string(), // FEMMDNIELFC traduit
        enabled:z.number(), // PLALNIIBLOF
        LMPPENOILPF:z.number(), // ADCKKAFCIAC
        id:z.number(), // PPFNGGCBJKC
        type:z.number(), // GBJFNGCDKPM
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
        item_id:z.number(), // GLCLFMGPMAN
        item_count:z.number(), // MBJIFDBEDAC
        slt:z.number(), // JJHPDDPKBHF
        slt2:z.number(), // KOACGMPOIGN
        link_quest_id:z.number(), // HLOBFDBFINJ
        order:z.number(), // FPOMEEJFBIG
        opened_at:z.number(), // FNEIADJMHHO
        close_at:z.number(), // EICJBAEDMNM
    })),
    cards:z.array(z.object({  // HKODBHPMLCP
        category:z.number(), // JONPKLHMOBL
        weight:z.number(), // MKNDAOHGOAK
        points:z.number(), // EIOFPIHABFC
        IAGDDKLKGJN:z.number(),
        desc2:z.string(), //DCOFJKBIOAH
    }).merge(z.object({ // Todo questschema // NNMPGOAGEOL
        desc:z.string(), // FEMMDNIELFC traduit
        enabled:z.number(), // PLALNIIBLOF
        id:z.number(), // PPFNGGCBJKC
        target_music_type:z.number(), // BDKFOMGCOOE
        target_music_condition_id:z.number(), // PJGIAKGGHPF
        target_difficulty_type:z.number(), // MMCBOJHFDEF
        target_clear_type:z.number(), // AIIEBILNLGO
        target_clear_condition_id:z.number(), // JOGDEMBADLO
        target_clear_condition_value:z.number(), // GMJBANCDOJK
        target_clear_count:z.number(), // AIEOAMKDHJC
        item_id:z.number(), // GLCLFMGPMAN
        item_count:z.number(), // MBJIFDBEDAC
    }))),
    bonuses:z.array(z.object({ // GEGAEDDGNMA
        id:z.number(), // PPFNGGCBJKC
        scene_id:z.number(), // CNKFPJCGNFE
        bonus_before:z.number(), // GNFBMCGMCFO
        bonus_after:z.number() // BFFGFAMJAIG
    })).optional(),
    episode_bonus_by_scene_rarity:z.array(z.object({ // OGMHMAGDNAM
        id:z.number(), // PPFNGGCBJKC
        bonus_before:z.number(), // GNFBMCGMCFO
        bonus_after:z.number() // BFFGFAMJAIG
    })).optional(),
    episode_bonus_info:z.array(z.object({ // LHAKGDAGEMM
        episode_id:z.number(), // KHPHAAMGMJP
        base_bonus:z.number(), // OFIAENKCJME
        gacha_ids:z.array(z.number()) // KDNMBOBEGJM
    })).optional(),
    ADPFKHEMNBL:z.array(z.object({ // KIEKMCKCMGD/2
        id:z.number(), // PPFNGGCBJKC
        v1:z.number(), //KFCIJBLDHOK
        v2:z.number()  //JLEIHOEGMOP
    })),
    MBHDIJJEOFL:z.array(z.object({ // MBHDIJJEOFL
        id:z.number(), // PPFNGGCBJKC
        type:z.number(), // INDDJNMPONH
        value:z.number(), // JBGEEPFKIGG
        spurt:z.number() // MAFAIIHJAFG
    })),
    int_params:z.preprocess((t:any) => // FJOEBCMGDMI LJNAKDMILMC/JBGEEPFKIGG
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())),
    string_params:z.preprocess((t:any) => // OHJFBLFELNK LJNAKDMILMC/JBGEEPFKIGG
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
    players_results:z.array(z.object({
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
    sources_url:z.array(z.string()).optional(),
});

export type EventQuestSchema = z.infer<typeof eventQuestSchema>;
//export type EventCollectionSchemaPartial = z.infer<typeof eventCollectionSchemaPartial>;
