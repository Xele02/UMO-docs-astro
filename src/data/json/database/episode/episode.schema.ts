import { z } from "zod";

export const _HMGPODKEFBADbSchema = z.object({
  /**
  * KELFCMEOPPM_EpisodeId - 
  *
  * 
  */
  "KELFCMEOPPM": z.coerce.number(),
  /**
  * IOFHEGJPHKG_StepId - 
  *
  * 
  */
  "IOFHEGJPHKG": z.coerce.number(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * FGOGPCMHPIN_Count - 
  *
  * 
  */
  "FGOGPCMHPIN": z.coerce.number(),
  /**
  * HHJGBJCIFON_Rewards - 
  *
  * 
  */
  "HHJGBJCIFON": z.array(z.coerce.number())
  });
export type HMGPODKEFBADbSchema = z.infer<typeof _HMGPODKEFBADbSchema>;
export const _FMLIFJBPFNADbSchema = z.object({
  /**
  * IOFHEGJPHKG_StepId - 
  *
  * 
  */
  "IOFHEGJPHKG": z.coerce.number(),
  /**
  * FGOGPCMHPIN_Count - 
  *
  * 
  */
  "FGOGPCMHPIN": z.coerce.number(),
  /**
  * JENFHJDFFAD_Pt - 
  *
  * 
  */
  "JENFHJDFFAD": z.array(z.coerce.number())
  });
export type FMLIFJBPFNADbSchema = z.infer<typeof _FMLIFJBPFNADbSchema>;
export const _JNIKPOIKFACDbSchema = z.object({
  /**
  * MFKJAOLIPMA_IsVc - 
  *
  * 
  */
  "MFKJAOLIPMA": z.preprocess(c => c=="True", z.boolean()),
  /**
  * JDLJPNMLFID_ItemCount - 
  *
  * 
  */
  "JDLJPNMLFID": z.coerce.number(),
  /**
  * KIJAPOFAGPN_ItemId - 
  *
  * 
  */
  "KIJAPOFAGPN": z.coerce.number()
  });
export type JNIKPOIKFACDbSchema = z.infer<typeof _JNIKPOIKFACDbSchema>;
export const _KMOGDEOKHPGDbSchema = z.object({
  /**
  * BBAJKJPKOHD_EpisodeList - 
  *
  * 
  */
  "BBAJKJPKOHD": z.array(_HMGPODKEFBADbSchema),
  /**
  * KODIKHBMBBJ_Steps - 
  *
  * 
  */
  "KODIKHBMBBJ": z.array(_FMLIFJBPFNADbSchema),
  /**
  * LFAAEPAAEMB_Rewards - 
  *
  * 
  */
  "LFAAEPAAEMB": z.array(_JNIKPOIKFACDbSchema)
  });
export type KMOGDEOKHPGDbSchema = z.infer<typeof _KMOGDEOKHPGDbSchema>;


export const _HMGPODKEFBADbSchemaPartial = z.object({
  /**
  * KELFCMEOPPM_EpisodeId - 
  *
  * 
  */
  "KELFCMEOPPM": z.coerce.number().optional(),
  /**
  * IOFHEGJPHKG_StepId - 
  *
  * 
  */
  "IOFHEGJPHKG": z.coerce.number().optional(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * FGOGPCMHPIN_Count - 
  *
  * 
  */
  "FGOGPCMHPIN": z.coerce.number().optional(),
  /**
  * HHJGBJCIFON_Rewards - 
  *
  * 
  */
  "HHJGBJCIFON": z.array(z.coerce.number().optional()).optional()
  });
export type HMGPODKEFBADbSchemaPartial = z.infer<typeof _HMGPODKEFBADbSchemaPartial>;
export const _FMLIFJBPFNADbSchemaPartial = z.object({
  /**
  * IOFHEGJPHKG_StepId - 
  *
  * 
  */
  "IOFHEGJPHKG": z.coerce.number().optional(),
  /**
  * FGOGPCMHPIN_Count - 
  *
  * 
  */
  "FGOGPCMHPIN": z.coerce.number().optional(),
  /**
  * JENFHJDFFAD_Pt - 
  *
  * 
  */
  "JENFHJDFFAD": z.array(z.coerce.number().optional()).optional()
  });
export type FMLIFJBPFNADbSchemaPartial = z.infer<typeof _FMLIFJBPFNADbSchemaPartial>;
export const _JNIKPOIKFACDbSchemaPartial = z.object({
  /**
  * MFKJAOLIPMA_IsVc - 
  *
  * 
  */
  "MFKJAOLIPMA": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * JDLJPNMLFID_ItemCount - 
  *
  * 
  */
  "JDLJPNMLFID": z.coerce.number().optional(),
  /**
  * KIJAPOFAGPN_ItemId - 
  *
  * 
  */
  "KIJAPOFAGPN": z.coerce.number().optional()
  });
export type JNIKPOIKFACDbSchemaPartial = z.infer<typeof _JNIKPOIKFACDbSchemaPartial>;
export const _KMOGDEOKHPGDbSchemaPartial = z.object({
  /**
  * BBAJKJPKOHD_EpisodeList - 
  *
  * 
  */
  "BBAJKJPKOHD": z.array(_HMGPODKEFBADbSchemaPartial.optional()).optional(),
  /**
  * KODIKHBMBBJ_Steps - 
  *
  * 
  */
  "KODIKHBMBBJ": z.array(_FMLIFJBPFNADbSchemaPartial.optional()).optional(),
  /**
  * LFAAEPAAEMB_Rewards - 
  *
  * 
  */
  "LFAAEPAAEMB": z.array(_JNIKPOIKFACDbSchemaPartial.optional()).optional()
  });
export type KMOGDEOKHPGDbSchemaPartial = z.infer<typeof _KMOGDEOKHPGDbSchemaPartial>;


export const episodeDbSchema = _KMOGDEOKHPGDbSchema;
export const episodeDbSchemaPartial = _KMOGDEOKHPGDbSchemaPartial;

export type EpisodeDbSchema = z.infer<typeof episodeDbSchema>;
export type EpisodeDbSchemaPartial = z.infer<typeof episodeDbSchemaPartial>;