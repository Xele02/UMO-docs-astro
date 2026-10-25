import { z } from "astro/zod";

export const eventBatteSchema = z.object({
    settings:z.object( // HMBHNLCFDIH
    {
        id:z.number(), //OBGBAOLONDD_UniqueId
        name:z.string(), //OPFGFINHFCE_name
        ranking_name:z.string(), //HEDAGCNPHGD_RankingName
        ranking_name2:z.string(), //IDGAEEJLGIK_Ranking2Name
        name_for_api:z.string(), //OCGFKMHNEOF_name_for_api
        name_for_api2:z.string(), //OGMGLOFKKPA_name_for_api_2
        desc:z.string(), //FEMMDNIELFC_Desc
        ranking_start:z.number(), //BONDDBOFBND_RankingStart
        ranking_end:z.number(), //HPNOGLIFJOP_RankingEnd
        EHHFFKAFOMC:z.number(),
        ranking_end2:z.number(), //LNFKGHNHJKE_RankingEnd2
        reward_start:z.number(), //JGMDAOACOJF_RewardStart
        reward_end:z.number(), //IDDBFFBPNGI_RewardEnd
        reward_end2:z.number(), //KNLGKBBIBOH_RewardEnd2
        inventory_end_date:z.number(), //JBFDHOIKAIK_InventoryEndDate
        ranking_reward_scene:z.number(), // KHIKEGLBGAF_RankingRewardScene
        ranking_reward_scene2:z.number(), // DPJCFLKFEPN_RankingRewardScene2
        item_type:z.number(), // MJBKGOJBPAD
        month_odd:z.number(), // JMJDLDEIFKE
        day_group:z.number(), // AHKNMANFILO
        save_idx:z.number(), // MOEKELIIDEO
        lb:z.string(), // OMCAOJJGOGG
        ranking_support:z.number(), // HKKNEAGCIEB
        extream_open:z.number(), // AHKPNPNOAMO
        EKJFNHHKBPL:z.number(),
        songs:z.array(z.number()), //JKFPADIAKCK_Songs
        key_prefix:z.string(), // OCDMGOGMHGE
        NJKIMJAFCPC:z.string(), //PJBILOFOCIC
        ranking_threshold:z.array(z.number()), // JHPCPNJJHLI
        play_cost:z.array(z.number()), // HIAMHLLHAON_PlayCost / 2
        play_cost_line6:z.array(z.number()), // HIAMHLLHAON_PlayCost / 2 next
        start_adventure_id:z.number(), // HIOOGLEJBKM
        end_adventure_id:z.number(), // FJCADCDNPMP
        help_ids:z.array(z.number()), // EJBGHLOOLBC
        drops:z.array(z.number()), // EEOGPJJCKHH
        LJENLHCBLEL:z.array(z.number()),
        PLGNGKNPNCN:z.array(z.number()),
    }),
    total_rewards:z.array(z.object({ // MCHFABAKPMH
        id:z.number(),  //PPFNGGCBJKC
        point:z.number(), // FOILNHKHHDF_pt
        pickup:z.boolean(), // JOPPFEHKNFO_Pickup != 0
        rewards:z.array(z.object({ //
            item_id:z.number(), // AIHOJKFNEEN_itm
            count:z.number(), // BFINGCJHOHI_cnt
            reward_id:z.number(), // JJHPDDPKBHF
            limit:z.number(), // HJAFPEBIBOP_Limit
        }))
    })),
    quests:z.array(z.object({ // MDDOGIAFDEI
        desc:z.string(), // FEMMDNIELFC traduit
        desc_balloon:z.string(), // BGBJPGEIEDE traduit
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
        is_limited:z.coerce.boolean() // HJAFPEBIBOP != 0
    })),
    AFHHBNBCOKI:z.array(z.object({ // DDIGKGINBKL
        consecutive_win:z.number(), // EEAPIKNJNDB_ConsecutiveWin
        min:z.number(), //NNDBJGDFEEM_Min
        max:z.number(), //DOOGFEGEKLG_max
        bonus_value:z.number(), //DJJGNDCMNHF_BonusValue
        HNDOLKNBOIJ:z.number(),
        HHGFOIMIGED:z.number(),
        IBCMDICBGHH:z.number(),
        HKAILALAFDG:z.number()
    })),
    default_rivals:z.array(z.object({ //MDMKOGDHCIC
        name:z.string(), //OPFGFINHFCE_name
        notes_result:z.array(z.number()), //MJNMPAKBNKB_NotesResult
        luck:z.number(), //ENNCJKLIGKE_Luck
        leaf:z.number(), //PALEGNNHIKH_Leaf
        excellent_ratio:z.number(), //JCDEDIOAGKE_ExcellentRatio
        costume_model_id:z.number(), //JFFOEAANFPG
        difficulty:z.number(), //AKNELONELJK_difficulty
        diva_id:z.number(), //DIPKCALNIII_diva_id
        diva_level:z.number(), //HEBKEJBDCBH_diva_lv
        enabled:z.number(), //PLALNIIBLOF_en
        free_music_id:z.number(), //GOIKCKHMBDL_FreeMusicId
        id:z.number(), //PPFNGGCBJKC_id
        score1:z.number(), //EDJMDDAGCEJ_Score1
        score2:z.number(), //HEFPAIOLBAG_Score2
        scene_id:z.number(), //GLILAGLJLEP_SceneId
        scene_level:z.number(), //ECOLMPLOPFM_SceneLevel
        mlt:z.number(), //CFCIMKOHLIG_Mlt
        total:z.number(), //BDLNMOIOMHK_total
        combo:z.number(), //NLKEBAOBJCM_combo
        score:z.number(), //KNIFCANOHOC_score
        score_average:z.number(), //IPPNCOHEEOD_ScoreAverage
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
    event_music:z.array(z.object({ // GHIHAGAOPNC
        id:z.number(), //PPFNGGCBJKC_id
        enabled:z.number(), //PLALNIIBLOF_en
        free_music_id:z.number(), //MPLGPBNJDJB_FreeMusicId
        center_skill:z.number(), //CPBFAMJEODF_c_skill
        live_skill:z.number(), //MGHPJNNDCIG_l_skill
        open_at:z.number(), //PDBPFJJCADD_open_at
        close_at:z.number(), //FDBNFFNFOND_close_at
    })),
    GCFOLMHPDBG:z.array(z.object({ // PLHPEOKOMHH
        id:z.number(), //PPFNGGCBJKC_id
        enabled:z.number(), //PLALNIIBLOF_en
        event_music_id:z.number(), //KOJMEPJBOJM_EvMusicId
        open_at:z.number(), //PDBPFJJCADD_open_at
        close_at:z.number(), //FDBNFFNFOND_close_at
    })),
    class_datas:z.array(z.object({ // NIPMOFJPFJG
        id:z.number(), //PPFNGGCBJKC_id
        enabled:z.number(), //PLALNIIBLOF_en
        emblem_id:z.number(), //APGKOJKNNGP_EmblemId
        score:z.number(), //AFKHNFBOMKI_sc
        ex_bonus:z.number(), //GCPKJPNENJJ_ExBns
        b_min:z.number(), //FLOAHHHAOLE_BMin
        b_max:z.number(), //COJMPBFFJFI_BMax
        a_min:z.number(), //KPFDEBIEAME_AMin
        a_max:z.number(), //MCBDCDLKACL_AMax
        s_min:z.number(), //JLDNDNNDEEH_SMin
        s_max:z.number(), //LIIIGJFLAAB_SMax
        ex_min:z.number(), //NGNKKFNDEPD_ExMin
        ex_max:z.number(), //MKOKEGGPFBC_ExMax
        points:z.array(z.number()), //HHOFENIINIJ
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
    // Only older battle
    ADPFKHEMNBL:z.array(z.object({ // KIEKMCKCMGD/2
        id:z.number(), // PPFNGGCBJKC
        v1:z.number(), //KFCIJBLDHOK
        v2:z.number()  //JLEIHOEGMOP
    })),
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

export type EventBattleSchema = z.infer<typeof eventBatteSchema>;
