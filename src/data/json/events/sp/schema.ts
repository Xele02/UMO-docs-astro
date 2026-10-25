import { z } from "astro/zod";

export const eventSpSchema = z.object({
    settings:z.object(
    {
        id:z.number().default(-1).describe("OBGBAOLONDD/"),
        id2:z.number().default(-1).describe("HFNIHKOAMGC Unused"),
        name:z.string().default("--").describe("OPFGFINHFCE/"),
        ranking_name:z.string().default("--").describe("HEDAGCNPHGD Unused"),
        name_for_api:z.string().default("--").describe("OCGFKMHNEOF/"),
        desc:z.string().default("--").describe("FEMMDNIELFC/"),
        ranking_start:z.number().default(-1).describe("BONDDBOFBND/"),
        ranking_end:z.number().default(-1).describe("HPNOGLIFJOP/"),
        BCPHKGGOEKA:z.number().default(-1).describe("BCPHKGGOEKA/"),
        ranking_end2:z.number().default(-1).describe("LNFKGHNHJKE/"),
        reward_start:z.number().default(-1).describe("JGMDAOACOJF/"),
        reward_end:z.number().default(-1).describe("IDDBFFBPNGI/"),
        reward_end2:z.number().default(-1).describe("KNLGKBBIBOH/"),
        item_type:z.number().default(-1).describe("MJBKGOJBPAD/"),
        month_odd:z.number().default(-1).describe("POGEFBMBPCB/JMJDLDEIFKE"),
        day_group:z.number().default(-1).describe("AHKNMANFILO/"),
        save_idx:z.number().default(-1).describe("MOEKELIIDEO/"),
        lb:z.string().default("--").describe("OMCAOJJGOGG"),
        ranking_support:z.number().default(-1).describe("HKKNEAGCIEB/"),
        start:z.number().default(-1).describe("OHGDNJLFDFF/"),
        end:z.number().default(-1).describe("PHKLJGNMFBL/"),
        key_prefix:z.string().default("--").describe("EBGIDCIIGDO/OCDMGOGMHGE"),
        NJKIMJAFCPC:z.string().default("--").describe("NJKIMJAFCPC/PJBILOFOCIC"),
        start_adventure_id:z.number().describe("HIOOGLEJBKM/"),
        end_adventure_id:z.number().describe("FJCADCDNPMP/")
    }).describe("NGHKJOEDLIP/HMBHNLCFDIH"),
    int_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())).describe("OHJFBLFELNK/BHGDNGHDDAC"),
    string_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())).describe("FJOEBCMGDMI/MHGMDJNOLMI"),
    page_btn:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC/"),
        mver:z.number().default(-1).describe("IJEKNCDIIAE/"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF/"),
        button_id:z.number().default(-1).describe("MGLJCOMOGLO/"),
        button_type:z.number().default(-1).describe("PNDEAHGLJIC/"),
        transition_id:z.number().default(-1).describe("LPDLBACJKIB/"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD/"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND/"),
        image_id:z.number().default(-1).describe("GNOFNIOLPPC/"),
        event_id:z.number().default(-1).describe("BOJCOPAALNC/")
    })).describe("MCDIFBBJPMJ/OPIDLGADBPE"),
    EOKILLGMGDL:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC/"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF/"),
        gacha_id:z.number().default(-1).describe("BDEOMEBFDFF/"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD/"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND/")
    })).describe("EOKILLGMGDL/AFMPLCMMPHO"),
    revival_gacha:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        gacha_id:z.number().default(-1).describe("BDEOMEBFDFF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("MODIJHPMHGJ/IEMKMPDAJCM"),
    ticket_gacha:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        gacha_id:z.number().default(-1).describe("BDEOMEBFDFF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("OAIHCOFBEIE/OCCJOGGPJIB"),
    free10_gacha:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        gacha_id:z.number().default(-1).describe("BDEOMEBFDFF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("AIJIJLFKNOM/OMLANIGCHDA"),
    child_events:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        event_id:z.number().default(-1).describe("DNJLJMKKDNA"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("ALGFDOBECLI/MHCBBBFJALG"),
    portal_bg:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        bg_id:z.number().default(-1).describe("OENPCNBFPDA"),
        group:z.number().default(-1).describe("KGICDMIJGDF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("FDGNDLBDJFH/KKENLPIJOBN"),
    stone_sale:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        ALMEBFDEGBG:z.array(z.number()).describe("ALMEBFDEGBG"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("LMLMPLLNEDG/BPFJNIGNLEJ"),
    daily_adv:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        chapter:z.number().default(-1).describe("KDGJBBFKLGI"),
        adv_id:z.number().default(-1).describe("OIAAFFHGBBD"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD")
    })).describe("JIEIOFMJEBI/HHIGONDIHDF"),
    quests:z.array(z.object({
        desc:z.string().default("--").describe("FEMMDNIELFC"), //traduit
        desc_balloon:z.string().default("--").describe("BGBJPGEIEDE"), //traduit
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        LMPPENOILPF:z.number().default(-1).describe("ADCKKAFCIAC"),
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        type:z.number().default(-1).describe("GBJFNGCDKPM"),
        group:z.number().default(-1).describe("KGICDMIJGDF"),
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
        item_id:z.number().default(-1).describe("GLCLFMGPMAN"),
        item_count:z.number().default(-1).describe("MBJIFDBEDAC"),
        slt:z.number().default(-1).describe("JJHPDDPKBHF"),
        slt2:z.number().default(-1).describe("KOACGMPOIGN"),
        link_quest_id:z.number().default(-1).describe("HLOBFDBFINJ"),
        order:z.number().default(-1).describe("FPOMEEJFBIG"),
        opened_at:z.number().default(-1).describe("FNEIADJMHHO"),
        close_at:z.number().default(-1).describe("EICJBAEDMNM"),
        limit:z.number().default(-1).describe("HJAFPEBIBOP")
    })).describe("NNMPGOAGEOL"),
    sub_event_ids:z.array(z.number()).default([]).describe("JHMBHHPDPKN/ALGFDOBECLI"),
    help_table:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND"),
        help_ids:z.number().default(-1).describe("EJBGHLOOLBC")
    })).describe("ODACAJBCJHO/JHJNMGPFAKA"),
    campaign:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        banner_id:z.number().default(-1).describe("OPKCNBFBBKP"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("CDPGPHGBNOA/DJEBGHFEOKG"),
    next_events:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        banner_id:z.array(z.number()).describe("OPKCNBFBBKP"),
        dates:z.array(z.number()).describe("BEBJKJKBOGH"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("OBILMOEOOFE/BOBEIHMGCEC"),
    weekly_events:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("GGEHACFPNPN/GFKENIPCEKK"),
    vop_campaign:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("GMJFGPNMMBD/FEMIKAOHGPL"),
    bonus_mission:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        event_id:z.number().default(-1).describe("DNJLJMKKDNA"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("PBBAKFCFGKN/PDIINOHFNGF"),
    stepup_mission:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        event_id:z.number().default(-1).describe("DNJLJMKKDNA"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND")
    })).describe("MEEIEAMCKFB/EODGIMADEGI"),
    refs:z.array(z.string()).optional(),
    status:z.number().default(0),
    comments:z.string().optional(),
    media_banner:z.number().optional(),
    media_title:z.number().optional(),
    banner:z.number().optional(),
    home_pickup_image:z.number().optional(),
    home_banner_image:z.number().optional(),
    background:z.number().default(-1),
    sources_url:z.array(z.string()).optional(),
});

export type EventSpSchema = z.infer<typeof eventSpSchema>;
