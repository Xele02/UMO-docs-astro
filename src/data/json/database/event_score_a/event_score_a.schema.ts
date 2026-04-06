import { z } from "zod";

export const _DKGDLFPELABDbSchema = z.object({
  /**
  * OBGBAOLONDD_UniqueId - 
  *
  * Event unique id
  */
  "OBGBAOLONDD": z.coerce.number(),
  /**
  * OPFGFINHFCE_name - 
  *
  * Name of the event
  */
  "OPFGFINHFCE": z.coerce.string(),
  /**
  * HEDAGCNPHGD_RankingName - 
  *
  * Unused
  */
  "HEDAGCNPHGD": z.coerce.string(),
  /**
  * OCGFKMHNEOF_name_for_api - 
  *
  * Ranking id
  */
  "OCGFKMHNEOF": z.coerce.string(),
  /**
  * BONDDBOFBND_RankingStart - 
  *
  * 
  */
  "BONDDBOFBND": z.coerce.number(),
  /**
  * HPNOGLIFJOP_RankingEnd - 
  *
  * 
  */
  "HPNOGLIFJOP": z.coerce.number(),
  /**
  * LNFKGHNHJKE_RankingEnd2 - 
  *
  * 
  */
  "LNFKGHNHJKE": z.coerce.number(),
  /**
  * JGMDAOACOJF_RewardStart - 
  *
  * 
  */
  "JGMDAOACOJF": z.coerce.number(),
  /**
  * IDDBFFBPNGI_RewardEnd - 
  *
  * 
  */
  "IDDBFFBPNGI": z.coerce.number(),
  /**
  * KNLGKBBIBOH_RewardEnd2 - 
  *
  * 
  */
  "KNLGKBBIBOH": z.coerce.number(),
  /**
  * KHIKEGLBGAF_RankingRewardScene - 
  *
  * Unused
  */
  "KHIKEGLBGAF": z.coerce.number(),
  /**
  * POGEFBMBPCB_MonthOdd - 
  *
  * Unused
  */
  "POGEFBMBPCB": z.coerce.number(),
  /**
  * AHKNMANFILO_DayGroup - 
  *
  * Unused
  */
  "AHKNMANFILO": z.coerce.number(),
  /**
  * MOEKELIIDEO_SaveIdx - 
  *
  * Index in the player save (3 slot inoriginal game)
  */
  "MOEKELIIDEO": z.coerce.number(),
  /**
  * AHKPNPNOAMO_ExtreamOpen - 
  *
  * Allow the extreme difficulty
  */
  "AHKPNPNOAMO": z.coerce.number(),
  /**
  * HKKNEAGCIEB_RankingSupport - 
  *
  * True if it has ranking
  */
  "HKKNEAGCIEB": z.coerce.number(),
  /**
  * CAPAPAABKDP_FreeMusic - 
  *
  * List of event songs
  */
  "CAPAPAABKDP": z.array(z.coerce.number()),
  /**
  * JHPCPNJJHLI_RankingThreshold - 
  *
  * List of ranking threshold for the popup filter
  */
  "JHPCPNJJHLI": z.array(z.coerce.number()),
  /**
  * EBGIDCIIGDO_KeyPrefix - 
  *
  * Prefix id for gift box reward
  */
  "EBGIDCIIGDO": z.coerce.string()
  });
export type DKGDLFPELABDbSchema = z.infer<typeof _DKGDLFPELABDbSchema>;
export const _AAAPPIKNOKBDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * KFCIJBLDHOK_v1 - 
  *
  * 
  */
  "KFCIJBLDHOK": z.coerce.number(),
  /**
  * JLEIHOEGMOP_v2 - 
  *
  * 
  */
  "JLEIHOEGMOP": z.coerce.number()
  });
export type AAAPPIKNOKBDbSchema = z.infer<typeof _AAAPPIKNOKBDbSchema>;
export const _HIHJGPDLNDNDbSchema = z.object({
  /**
  * FJOEBCMGDMI_m_stringParam - String Params
  *
  * 
  */
  "FJOEBCMGDMI": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.string())),
  /**
  * OHJFBLFELNK_m_intParam - Int Params
  *
  * 
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())),
  /**
  * NGHKJOEDLIP_Settings - 
  *
  * 
  */
  "NGHKJOEDLIP": _DKGDLFPELABDbSchema,
  /**
  * ADPFKHEMNBL - 
  *
  * Unused and unread
  */
  "ADPFKHEMNBL": z.array(_AAAPPIKNOKBDbSchema)
  });
export type HIHJGPDLNDNDbSchema = z.infer<typeof _HIHJGPDLNDNDbSchema>;


export const _DKGDLFPELABDbSchemaPartial = z.object({
  /**
  * OBGBAOLONDD_UniqueId - 
  *
  * Event unique id
  */
  "OBGBAOLONDD": z.coerce.number().optional(),
  /**
  * OPFGFINHFCE_name - 
  *
  * Name of the event
  */
  "OPFGFINHFCE": z.coerce.string().optional(),
  /**
  * HEDAGCNPHGD_RankingName - 
  *
  * Unused
  */
  "HEDAGCNPHGD": z.coerce.string().optional(),
  /**
  * OCGFKMHNEOF_name_for_api - 
  *
  * Ranking id
  */
  "OCGFKMHNEOF": z.coerce.string().optional(),
  /**
  * BONDDBOFBND_RankingStart - 
  *
  * 
  */
  "BONDDBOFBND": z.coerce.number().optional(),
  /**
  * HPNOGLIFJOP_RankingEnd - 
  *
  * 
  */
  "HPNOGLIFJOP": z.coerce.number().optional(),
  /**
  * LNFKGHNHJKE_RankingEnd2 - 
  *
  * 
  */
  "LNFKGHNHJKE": z.coerce.number().optional(),
  /**
  * JGMDAOACOJF_RewardStart - 
  *
  * 
  */
  "JGMDAOACOJF": z.coerce.number().optional(),
  /**
  * IDDBFFBPNGI_RewardEnd - 
  *
  * 
  */
  "IDDBFFBPNGI": z.coerce.number().optional(),
  /**
  * KNLGKBBIBOH_RewardEnd2 - 
  *
  * 
  */
  "KNLGKBBIBOH": z.coerce.number().optional(),
  /**
  * KHIKEGLBGAF_RankingRewardScene - 
  *
  * Unused
  */
  "KHIKEGLBGAF": z.coerce.number().optional(),
  /**
  * POGEFBMBPCB_MonthOdd - 
  *
  * Unused
  */
  "POGEFBMBPCB": z.coerce.number().optional(),
  /**
  * AHKNMANFILO_DayGroup - 
  *
  * Unused
  */
  "AHKNMANFILO": z.coerce.number().optional(),
  /**
  * MOEKELIIDEO_SaveIdx - 
  *
  * Index in the player save (3 slot inoriginal game)
  */
  "MOEKELIIDEO": z.coerce.number().optional(),
  /**
  * AHKPNPNOAMO_ExtreamOpen - 
  *
  * Allow the extreme difficulty
  */
  "AHKPNPNOAMO": z.coerce.number().optional(),
  /**
  * HKKNEAGCIEB_RankingSupport - 
  *
  * True if it has ranking
  */
  "HKKNEAGCIEB": z.coerce.number().optional(),
  /**
  * CAPAPAABKDP_FreeMusic - 
  *
  * List of event songs
  */
  "CAPAPAABKDP": z.array(z.coerce.number().optional()).optional(),
  /**
  * JHPCPNJJHLI_RankingThreshold - 
  *
  * List of ranking threshold for the popup filter
  */
  "JHPCPNJJHLI": z.array(z.coerce.number().optional()).optional(),
  /**
  * EBGIDCIIGDO_KeyPrefix - 
  *
  * Prefix id for gift box reward
  */
  "EBGIDCIIGDO": z.coerce.string().optional()
  });
export type DKGDLFPELABDbSchemaPartial = z.infer<typeof _DKGDLFPELABDbSchemaPartial>;
export const _AAAPPIKNOKBDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * KFCIJBLDHOK_v1 - 
  *
  * 
  */
  "KFCIJBLDHOK": z.coerce.number().optional(),
  /**
  * JLEIHOEGMOP_v2 - 
  *
  * 
  */
  "JLEIHOEGMOP": z.coerce.number().optional()
  });
export type AAAPPIKNOKBDbSchemaPartial = z.infer<typeof _AAAPPIKNOKBDbSchemaPartial>;
export const _HIHJGPDLNDNDbSchemaPartial = z.object({
  /**
  * FJOEBCMGDMI_m_stringParam - String Params
  *
  * 
  */
  "FJOEBCMGDMI": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.string())).optional(),
  /**
  * OHJFBLFELNK_m_intParam - Int Params
  *
  * 
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())).optional(),
  /**
  * NGHKJOEDLIP_Settings - 
  *
  * 
  */
  "NGHKJOEDLIP": _DKGDLFPELABDbSchemaPartial.optional(),
  /**
  * ADPFKHEMNBL - 
  *
  * Unused and unread
  */
  "ADPFKHEMNBL": z.array(_AAAPPIKNOKBDbSchemaPartial.optional()).optional()
  });
export type HIHJGPDLNDNDbSchemaPartial = z.infer<typeof _HIHJGPDLNDNDbSchemaPartial>;


export const event_score_aDbSchema = _HIHJGPDLNDNDbSchema;
export const event_score_aDbSchemaPartial = _HIHJGPDLNDNDbSchemaPartial;

export type Event_score_aDbSchema = z.infer<typeof event_score_aDbSchema>;
export type Event_score_aDbSchemaPartial = z.infer<typeof event_score_aDbSchemaPartial>;