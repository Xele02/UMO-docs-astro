import { z } from "astro/zod";

export const eventAprilFoolSchema = z.object({
    settings:z.object(
    {
        id:z.number().default(-1).describe("OBGBAOLONDD/"),
        name:z.string().default("--").describe("OPFGFINHFCE/"),
        ranking_name:z.string().default("--").describe("HEDAGCNPHGD Unused"),
        name_for_api:z.string().default("--").describe("OCGFKMHNEOF/"),
        ranking_start:z.number().default(-1).describe("BONDDBOFBND/"),
        ranking_end:z.number().default(-1).describe("HPNOGLIFJOP/"),
        ranking_end2:z.number().default(-1).describe("LNFKGHNHJKE/"),
        reward_start:z.number().default(-1).describe("JGMDAOACOJF/"),
        reward_end:z.number().default(-1).describe("IDDBFFBPNGI/"),
        reward_end2:z.number().default(-1).describe("KNLGKBBIBOH/"),
        ranking_reward_scene:z.number().default(-1).describe("KHIKEGLBGAF"),
        month_odd:z.number().default(-1).describe("POGEFBMBPCB/JMJDLDEIFKE"),
        day_group:z.number().default(-1).describe("AHKNMANFILO/"),
        save_idx:z.number().default(-1).describe("MOEKELIIDEO/"),
        has_activate_item:z.number().default(-1).describe("OILIKPOBBGD/"),
        display_home_mission_announce:z.number().default(-1).describe("AMCPINEGNPG/"),
        home_announce_image_id:z.number().default(-1).describe("HBACKHIOIBG/AGGLDFOKCLJ"),
        BMKDEHFGHFG:z.number().default(-1).describe("BMKDEHFGHFG/EODIMCFIMMP"),
        home_announce_clear_type:z.number().default(-1).describe("OFGDLGBFOOA/GLFPABNKHHA"),
        key_prefix:z.string().default("--").describe("EBGIDCIIGDO/OCDMGOGMHGE"),
        NJKIMJAFCPC:z.string().default("--").describe("NJKIMJAFCPC/PJBILOFOCIC"),
        extream_open:z.number().default(-1).describe("AHKPNPNOAMO"),
        ranking_support:z.number().default(-1).describe("HKKNEAGCIEB/"),
        free_music:z.string().default("---").describe("CAPAPAABKDP/KOHMHBGOFFI"),
        ranking_threshold:z.array(z.number()).default([]).describe("JHPCPNJJHLI"),
    }).describe("NGHKJOEDLIP/HMBHNLCFDIH"),
    int_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t || {}).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())).describe("OHJFBLFELNK/BHGDNGHDDAC"),
    string_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t || {}).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())).describe("FJOEBCMGDMI/MHGMDJNOLMI"),
    event_music:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        free_music:z.number().default(-1).describe("MPLGPBNJDJB"),
        step:z.number().default(-1).describe("LGADCGFMLLD"),
        enemy_c_skill:z.number().default(-1).describe("MLKFDMFDFCE"),
        enemy_l_skill:z.number().default(-1).describe("DKOPDNHDLIA"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND"),
    })).describe("IJJHFGOIDOK/GHIHAGAOPNC"),
    quests:z.array(z.object({
        desc:z.string().default("--").describe("FEMMDNIELFC"), //traduit
        desc_balloon:z.string().default("--").describe("BGBJPGEIEDE"), //traduit
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        LMPPENOILPF:z.number().default(-1).describe("ADCKKAFCIAC"),
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        type:z.number().default(-1).describe("GBJFNGCDKPM"),
        target_music_type:z.number().default(-1).describe("BDKFOMGCOOE"),
        target_music_condition_id:z.number().default(-1).describe("PJGIAKGGHPF"),
        target_difficulty_type:z.number().default(-1).describe("MMCBOJHFDEF"),
        target_unit_type:z.number().default(-1).describe("JBECECBFFBF"),
        target_unit_condition_id:z.number().default(-1).describe("LDOMFAMFGLM"),
        target_unit_condition_value:z.number().default(-1).describe("BMDGADMKOIH"),
        target_clear_type:z.number().default(-1).describe("AIIEBILNLGO"),
        target_clear_condition_id:z.number().default(-1).describe("JOGDEMBADLO"),
        target_clear_condition_value:z.number().default(-1).describe("GMJBANCDOJK"),
        target_clear_count:z.number().default(-1).describe("AIEOAMKDHJC"),
        next_music:z.number().default(-1).describe("CMPNCNFICGG"),
        item_id:z.number().default(-1).describe("GLCLFMGPMAN"),
        item_count:z.number().default(-1).describe("MBJIFDBEDAC"),
        slt:z.number().default(-1).describe("JJHPDDPKBHF"),
        slt2:z.number().default(-1).describe("KOACGMPOIGN"),
        link_quest_id:z.number().default(-1).describe("HLOBFDBFINJ"),
        order:z.number().default(-1).describe("FPOMEEJFBIG"),
        opened_at:z.number().default(-1).describe("FNEIADJMHHO"),
        close_at:z.number().default(-1).describe("EICJBAEDMNM")
    })).describe("NNMPGOAGEOL/MDDOGIAFDEI"),
    ADPFKHEMNBL:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        v1:z.number().default(-1).describe("KFCIJBLDHOK"),
        v2:z.number().default(-1).describe("JLEIHOEGMOP"),
    })).describe("ADPFKHEMNBL unused"),
    refs:z.array(z.string()).optional(),
    status:z.number().default(0),
    comments:z.string().optional(),
    media_banner:z.number().optional(),
    media_title:z.number().optional(),
    home_pickup_image:z.number().optional(),
    home_banner_image:z.number().optional(),
    background:z.number().default(-1),
    sources_url:z.array(z.string()).optional(),
});

export type EventAprilFoolSchema = z.infer<typeof eventAprilFoolSchema>;
