import { z } from "astro/zod";

export const eventRaidLobbySchema = z.object({
    settings:z.object(
    {
        id:z.number().describe("OBGBAOLONDD"),
        name:z.string().describe("OPFGFINHFCE"),
        lobby_start:z.number().describe("CJPMLAIFCDL/BONDDBOFBND"),
        lobby_end:z.number().describe("COIHIAKHFNF/KNLGKBBIBOH"),
        raid_start:z.number().describe("NIMLIMFPNJP"),
        raid_end:z.number().describe("KCBGBFMGHPA"),
        item_type:z.number().describe("MJBKGOJBPAD"),
        save_idx:z.number().describe("MOEKELIIDEO"),
        help_ids:z.array(z.number()).describe("EJBGHLOOLBC"),
    }).describe("NGHKJOEDLIP/HMBHNLCFDIH"),
    groups:z.array(z.object({
        image_id:z.number().describe("AACHOBAAALA/PPFNGGCBJKC"),
        name:z.string().describe("OPFGFINHFCE/OPFGFINHFCE"),
        ranking_name:z.string().describe("HEDAGCNPHGD"),
        OCDBMHBNLEF:z.array(z.number()).describe("OCDBMHBNLEF")
    })).describe("OJGPPOKENLG/KBFEMKJBHBL"),
    lobby_guide:z.array(z.object({
        id:z.number().describe("PPFNGGCBJKC"),
        phase:z.number().describe("GJNIPHMPMIC"),
        type:z.number().describe("INDDJNMPONH/GBJFNGCDKPM"),
        diva:z.number().describe("FDBOPFEOENF"),
        pic_id:z.number().describe("MJMPANIBFED"),
        message:z.string().describe("LICPCDCLOIO"),
    })).describe("OIIMJFCBFFG/CEPBAOMAHNH"),
    quests:z.array(z.object({
        desc:z.string().describe("FEMMDNIELFC"),
        desc_balloon:z.string().describe("BGBJPGEIEDE"),
        enabled:z.number().describe("PPEGAKEIEGM/PLALNIIBLOF"),
        LMPPENOILPF:z.number().describe("LMPPENOILPF/ADCKKAFCIAC"),
        id:z.number().describe("PPFNGGCBJKC"),
        type:z.number().describe("GBJFNGCDKPM"),
        target_music_type:z.number().describe("HMOJCCPIPBP/BDKFOMGCOOE"),
        target_music_condition_id:z.number().describe("HBJJCDIMOPO/PJGIAKGGHPF"),
        target_difficulty_type:z.number().describe("DGMIADAEGAI/MMCBOJHFDEF"),
        target_unit_type:z.number().describe("NAPODHGLKAJ/JBECECBFFBF"),
        target_unit_condition_id:z.number().describe("FHILEEHDDKN/LDOMFAMFGLM"),
        target_unit_condition_value:z.number().describe("FAHLEOKHBGH/BMDGADMKOIH"),
        target_clear_type:z.number().describe("HDAMBOOCIAA/AIIEBILNLGO"),
        target_clear_condition_id:z.number().describe("DEIEONIILLJ/JOGDEMBADLO"),
        target_clear_condition_value:z.number().describe("JJECMJFDEEP/GMJBANCDOJK"),
        target_clear_count:z.number().describe("GLDIGCJNOBO/AIEOAMKDHJC"),
        item_id:z.number().describe("KIJAPOFAGPN/GLCLFMGPMAN"),
        item_count:z.number().describe("JDLJPNMLFID/MBJIFDBEDAC"),
        slt:z.number().describe("IKJAAKEINHC/JJHPDDPKBHF"),
        slt2:z.number().describe("HPAOAKMKCMA/KOACGMPOIGN"),
        link_quest_id:z.number().describe("HHIBBHFHENH/HLOBFDBFINJ"),
        order:z.number().describe("EILKGEADKGH/FPOMEEJFBIG"),
        opened_at:z.number().describe("KJBGCLPMLCG/FNEIADJMHHO"),
        close_at:z.number().describe("GJFPFFBAKGK/EICJBAEDMNM"),
    })).describe("NNMPGOAGEOL/MDDOGIAFDEI"),
    int_params:z.preprocess((t:any) =>
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.number())).describe("OHJFBLFELNK/BHGDNGHDDAC Key:LJNAKDMILMC, Val:JBGEEPFKIGG"),
    string_params:z.preprocess((t:any) => // OHJFBLFELNK LJNAKDMILMC/JBGEEPFKIGG
    {
        var res = new Map()
        Object.entries(t).forEach(([k,c]) => {
            res.set(k, c)
        })
        return res;
    }, z.map(z.string(), z.string())).describe("FJOEBCMGDMI/MHGMDJNOLMI Key:LJNAKDMILMC, Val:JBGEEPFKIGG"),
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

export type EventRaidLobbySchema = z.infer<typeof eventRaidLobbySchema>;
