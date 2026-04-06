import { z } from "astro/zod";

export const eventBoxGachaSchema = z.object({
    settings:z.object(
    {
        id:z.number().default(-1).describe("OBGBAOLONDD/"),
        id2:z.number().default(-1).describe("HFNIHKOAMGC/ Unread"),
        name:z.string().default("--").describe("OPFGFINHFCE/"),
        name_for_api:z.string().default("--").describe("OCGFKMHNEOF/"),
        desc:z.string().default("--").describe("FEMMDNIELFC/ Unread"),
        ranking_start:z.number().default(-1).describe("BONDDBOFBND/"),
        ranking_end:z.number().default(-1).describe("HPNOGLIFJOP/"),
        FCNKIKOOFKE:z.number().default(-1).describe("FCNKIKOOFKE/"),
        ranking_end2:z.number().default(-1).describe("LNFKGHNHJKE/"),
        reward_start:z.number().default(-1).describe("JGMDAOACOJF/"),
        reward_end:z.number().default(-1).describe("IDDBFFBPNGI/"),
        reward_end2:z.number().default(-1).describe("KNLGKBBIBOH/"),
        item_type:z.number().default(-1).describe("MJBKGOJBPAD/"),
        month_odd:z.number().default(-1).describe("POGEFBMBPCB/JMJDLDEIFKE"),
        day_group:z.number().default(-1).describe("AHKNMANFILO/"),
        save_idx:z.number().default(-1).describe("MOEKELIIDEO/"),
        ranking_support:z.number().default(-1).describe("HKKNEAGCIEB/"),
        lb:z.string().default("--").describe("OMCAOJJGOGG"),
        use_start_end:z.number().default(-1).describe("GMFNMNOIJHI/"),
        start:z.number().default(-1).describe("OHGDNJLFDFF/"),
        end:z.number().default(-1).describe("PHKLJGNMFBL/"),
        key_prefix:z.string().default("--").describe("EBGIDCIIGDO/OCDMGOGMHGE"),
        start_adventure_id:z.number().describe("HIOOGLEJBKM/"),
        end_adventure_id:z.number().describe("FJCADCDNPMP/"),
        help_ids:z.array(z.number()).describe("EJBGHLOOLBC")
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
    boxes:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        mver:z.number().default(-1).describe("IJEKNCDIIAE"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        link:z.number().default(-1).describe("HLOBFDBFINJ"),
        next:z.number().default(-1).describe("IHGDLBBPKFI"),
        name:z.string().default("--").describe("OPFGFINHFCE"),
        item_id:z.number().default(-1).describe("GLCLFMGPMAN"),
        cost:z.number().default(-1).describe("NDNHKMJPBCM"),
        open_at:z.number().default(-1).describe("PDBPFJJCADD"),
        close_at:z.number().default(-1).describe("FDBNFFNFOND"),
    })).describe("KGDBEMPMAIJ/GCMONMILNMH"),
    prize:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        box_id:z.number().default(-1).describe("IMMDGJAOPCD"),
        is_sp:z.number().default(-1).describe("AEDMJLGNDHN"),
        item_id:z.number().default(-1).describe("GLCLFMGPMAN"),
        value:z.number().default(-1).describe("JBGEEPFKIGG"),
        num:z.number().default(-1).describe("ADPPAIPFHML"),
    })).describe("PKPLOGBIDIG/BNHMOENHDFB"),
    mission_text:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC"),
        enabled:z.number().default(-1).describe("PLALNIIBLOF"),
        order:z.number().default(-1).describe("FPOMEEJFBIG"),
        time:z.number().default(-1).describe("GPJKJCBPBIP"),
        condition:z.number().default(-1).describe("OAFPGJLCNFM"),
        type:z.number().default(-1).describe("GBJFNGCDKPM"),
        group_id:z.number().default(-1).describe("NKNAECHNACI"),
    })).describe("FICLPLNOKOP/EBJIGPIKKNB"),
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

export type EventBoxGachaSchema = z.infer<typeof eventBoxGachaSchema>;
