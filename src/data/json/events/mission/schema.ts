import { z } from "astro/zod";

export const eventMissionSchema = z.object({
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
        inventory_end_date:z.number(), // JBFDHOIKAIK
        ranking_reward_scene:z.number(), // KHIKEGLBGAF
        DPJCFLKFEPN:z.number(),
        item_type:z.number(), // MJBKGOJBPAD
        EKJFNHHKBPL:z.number(),
        month_odd:z.number(), // POGEFBMBPCB
        day_group:z.number(), // AHKNMANFILO
        save_idx:z.number(), // MOEKELIIDEO
        ranking_support:z.number(), // HKKNEAGCIEB
        extream_open:z.number(), // AHKPNPNOAMO
        lb:z.string(), // OMCAOJJGOGG
        key_prefix:z.string(), // EBGIDCIIGDO
        NJKIMJAFCPC:z.coerce.number(),
        ranking_threshold:z.array(z.number()), // JHPCPNJJHLI
        start_adventure_id:z.number(), // HIOOGLEJBKM
        end_adventure_id:z.number(), // FJCADCDNPMP
        help_ids:z.array(z.number()), // EJBGHLOOLBC
        songs:z.array(z.number()), // JKFPADIAKCK
        drops:z.array(z.number()), // EEOGPJJCKHH
        // Not used in umo db
        play_cost:z.array(z.number()).optional(),
        BKBEPOFJOJG:z.array(z.number()).optional(),
        HEABAENHIDE:z.array(z.number()).optional(),
        EPHAKDAPAHE:z.array(z.number()).optional(),
    }),
    total_rewards:z.array(z.object({ // FCIPEDFHFEM
        id:z.number(),  //PPFNGGCBJKC
        point:z.number(), // DNBFMLBNAEE
        pickup:z.boolean(), // JOPPFEHKNFO
        rewards:z.array(z.object({ // AHJNPEAMCCH
            item_id:z.number(), // GLCLFMGPMAN
            count:z.number(), // HMFFHLPNMPH
            reward_id:z.number(), // NMKEOMCMIPP
            limit:z.number(), //HJAFPEBIBOP
        }))
    })),
    quests:z.array(z.object({ // Todo questschema // NNMPGOAGEOL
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
    event_music:z.array(z.object({ // GHIHAGAOPNC
        id:z.number(), // PPFNGGCBJKC
        enabled:z.number(), // PLALNIIBLOF
        free_music:z.number(), // MPLGPBNJDJB
        music_attr:z.number(), // CJFEGGPILMF
        serie_attr:z.number(), //GBJBMBEABOP
        bonus:z.number(), // DKHIHHMOIKM
        opent_at:z.number(), // PDBPFJJCADD
        close_at:z.number() // FDBNFFNFOND
    })),
    missions:z.array(z.object({ // Todo questschema // NNMPGOAGEOL
        id:z.number(), // PPFNGGCBJKC
        target_clear_type:z.number(), // AIIEBILNLGO
        target_clear_condition_id:z.number(), // JOGDEMBADLO
        target_clear_condition_value:z.number(), // GMJBANCDOJK
        OOLNFBFBONH:z.number().optional(),
        JAFIPGKNCAA:z.number().optional(),
        JJALDEPKCIJ:z.number().optional(),
    })),
    missions_cond:z.array(z.object({
        id:z.number(), //PPFNGGCBJKC
        enabled:z.number(), //PLALNIIBLOF
        mid:z.number(), //FCBDGLEPGFJ
        desc:z.string(), //FEMMDNIELFC
        enemy_center_skill:z.number(), //MLKFDMFDFCE
        enemy_live_skill:z.number(), //DKOPDNHDLIA
    })),
    missions_set:z.array(z.object({
        id:z.number(), //PPFNGGCBJKC
        enabled:z.number(), //PLALNIIBLOF
        weight:z.number(), //MKNDAOHGOAK
        mid1:z.number(), //BGFPMGPHGJJ
        mid2:z.number(), //KEEHMNJCONJ
        mid3:z.number(), //CFMIPHDGCAG
        bns1:z.number(), //JKAEKMMOJMF
        bns2:z.number(), //DHDBOPKADII
        bns3:z.number() //OPNNCHMFEBH
    })),
    FHDCGHEKJLL:z.array(z.object({
        id:z.number(), //PPFNGGCBJKC
        desc:z.string(), //FEMMDNIELFC
        value:z.number(), //NANNGLGOFKH
    })),
    JFJJOCODMIB:z.array(z.object({
        id:z.number(), //PPFNGGCBJKC
        desc:z.string(), //FEMMDNIELFC
        value:z.number(), //NANNGLGOFKH
    })),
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
    banner_info:z.array(z.object({ // LLCLJBEJOPM
        id:z.number(), // PPFNGGCBJKC
        open_at:z.number(), // PDBPFJJCADD
        close_at:z.number(), // FDBNFFNFOND
        desc:z.string() // KLMPFGOCBHC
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

export type EventMissionSchema = z.infer<typeof eventMissionSchema>;
//export type EventCollectionSchemaPartial = z.infer<typeof eventCollectionSchemaPartial>;
