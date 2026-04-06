import { z } from "astro/zod";

export const eventPresentCampaignSchema = z.object({
    settings:z.object(
    {
        id:z.number().default(-1).describe("OBGBAOLONDD/"),
        name:z.string().default("--").describe("OPFGFINHFCE/"),
        name_for_api:z.string().default("--").describe("OCGFKMHNEOF/"),
        ranking_start:z.number().default(-1).describe("BONDDBOFBND/"),
        ranking_end:z.number().default(-1).describe("HPNOGLIFJOP/"),
        ranking_end2:z.number().default(-1).describe("LNFKGHNHJKE/"),
        reward_start:z.number().default(-1).describe("JGMDAOACOJF/"),
        reward_end:z.number().default(-1).describe("IDDBFFBPNGI/"),
        reward_end2:z.number().default(-1).describe("KNLGKBBIBOH/"),
        month_odd:z.number().default(-1).describe("POGEFBMBPCB/JMJDLDEIFKE"),
        day_group:z.number().default(-1).describe("AHKNMANFILO/"),
        save_idx:z.number().default(-1).describe("MOEKELIIDEO/"),
        key_prefix:z.string().default("--").describe("EBGIDCIIGDO/OCDMGOGMHGE"),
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
    EENHCEEKBBD:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC/"),
        month:z.number().default(-1).describe("KLCMKLPIDDJ/"),
        day:z.number().default(-1).describe("BAOFEFFADPD/"),
        start:z.number().default(-1).describe("FKPEAGGKNLC/"),
        end:z.number().default(-1).describe("KOMKKBDABJP/"),
    })).describe("EENHCEEKBBD/MAHEBNDELHE"),
    items:z.array(z.object({
        id:z.number().default(-1).describe("PPFNGGCBJKC/"),
        count:z.number().default(-1).describe("HMFFHLPNMPH/"),
        desc:z.string().default("--").describe("FEMMDNIELFC/"),
        key_1:z.string().default("--").describe("MCNPILDHLEE/"),
        key_2:z.string().default("--").describe("OJHJLJLCKAC/"),
        PNFGDBDNODC:z.number().default(-1).describe("PNFGDBDNODC/ unused"),
        ticket:z.number().default(-1).describe("KCGJGPOFOCD/"),
        item_id:z.array(z.number()).default([]).describe("GLCLFMGPMAN/COCEIPAKJKF"),
        item_count:z.array(z.number()).default([]).describe("MBJIFDBEDAC/BFINGCJHOHI"),
    })).describe("OBPOHDENMHH/BNHMOENHDFB"),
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

export type EventPresentCampaignSchema = z.infer<typeof eventPresentCampaignSchema>;
