import { z } from "zod";

export const _HNJKJCDDIMGDbSchema = z.object({
  /**
  * LIHEBNPAIFI_SId - 
  *
  * 
  */
  "LIHEBNPAIFI": z.coerce.number(),
  /**
  * Items - 
  *
  * 
  */
  "Items": z.array(z.coerce.number())
  });
export type HNJKJCDDIMGDbSchema = z.infer<typeof _HNJKJCDDIMGDbSchema>;
export const _OPGDJANLKBMDbSchema = z.object({
  /**
  * BFOLFCOBBJD_RateId - 
  *
  * 
  */
  "BFOLFCOBBJD": z.coerce.number(),
  /**
  * HMFFHLPNMPH_count - 
  *
  * 
  */
  "HMFFHLPNMPH": z.array(z.coerce.number()),
  /**
  * ADKDHKMPMHP_rate - 
  *
  * 
  */
  "ADKDHKMPMHP": z.array(z.coerce.number()),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.array(z.coerce.number())
  });
export type OPGDJANLKBMDbSchema = z.infer<typeof _OPGDJANLKBMDbSchema>;
export const _NBPHJDCOECHDbSchema = z.object({
  /**
  * KPEOJPKLJBH_Set - 
  *
  * 
  */
  "KPEOJPKLJBH": z.array(_HNJKJCDDIMGDbSchema),
  /**
  * FDCBLEDPHBM_Rate - 
  *
  * 
  */
  "FDCBLEDPHBM": z.array(_OPGDJANLKBMDbSchema),
  /**
  * LMILCGIFPGC_RareSet - 
  *
  * 
  */
  "LMILCGIFPGC": z.array(_HNJKJCDDIMGDbSchema),
  /**
  * ABNFGCEDJIM_RareRate - 
  *
  * 
  */
  "ABNFGCEDJIM": z.array(_OPGDJANLKBMDbSchema),
  /**
  * BNFPHOEFKBA_GameDropRate - 
  *
  * 
  */
  "BNFPHOEFKBA": z.array(z.coerce.number()),
  /**
  * CFECAEBGLIH_GameDropMaNe - 
  *
  * 
  */
  "CFECAEBGLIH": z.array(z.coerce.number()),
  /**
  * BFNDKINIEOE_GameDropMaEq - 
  *
  * 
  */
  "BFNDKINIEOE": z.array(z.coerce.number()),
  /**
  * ENLMDHJIPLA_GameDropEvCnt - 
  *
  * 
  */
  "ENLMDHJIPLA": z.array(z.coerce.number()),
  /**
  * DGCBAFGBOCL_GameDropEvBns - 
  *
  * 
  */
  "DGCBAFGBOCL": z.array(z.coerce.number())
  });
export type NBPHJDCOECHDbSchema = z.infer<typeof _NBPHJDCOECHDbSchema>;


export const _HNJKJCDDIMGDbSchemaPartial = z.object({
  /**
  * LIHEBNPAIFI_SId - 
  *
  * 
  */
  "LIHEBNPAIFI": z.coerce.number().optional(),
  /**
  * Items - 
  *
  * 
  */
  "Items": z.array(z.coerce.number().optional()).optional()
  });
export type HNJKJCDDIMGDbSchemaPartial = z.infer<typeof _HNJKJCDDIMGDbSchemaPartial>;
export const _OPGDJANLKBMDbSchemaPartial = z.object({
  /**
  * BFOLFCOBBJD_RateId - 
  *
  * 
  */
  "BFOLFCOBBJD": z.coerce.number().optional(),
  /**
  * HMFFHLPNMPH_count - 
  *
  * 
  */
  "HMFFHLPNMPH": z.array(z.coerce.number().optional()).optional(),
  /**
  * ADKDHKMPMHP_rate - 
  *
  * 
  */
  "ADKDHKMPMHP": z.array(z.coerce.number().optional()).optional(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.array(z.coerce.number().optional()).optional()
  });
export type OPGDJANLKBMDbSchemaPartial = z.infer<typeof _OPGDJANLKBMDbSchemaPartial>;
export const _NBPHJDCOECHDbSchemaPartial = z.object({
  /**
  * KPEOJPKLJBH_Set - 
  *
  * 
  */
  "KPEOJPKLJBH": z.array(_HNJKJCDDIMGDbSchemaPartial.optional()).optional(),
  /**
  * FDCBLEDPHBM_Rate - 
  *
  * 
  */
  "FDCBLEDPHBM": z.array(_OPGDJANLKBMDbSchemaPartial.optional()).optional(),
  /**
  * LMILCGIFPGC_RareSet - 
  *
  * 
  */
  "LMILCGIFPGC": z.array(_HNJKJCDDIMGDbSchemaPartial.optional()).optional(),
  /**
  * ABNFGCEDJIM_RareRate - 
  *
  * 
  */
  "ABNFGCEDJIM": z.array(_OPGDJANLKBMDbSchemaPartial.optional()).optional(),
  /**
  * BNFPHOEFKBA_GameDropRate - 
  *
  * 
  */
  "BNFPHOEFKBA": z.array(z.coerce.number().optional()).optional(),
  /**
  * CFECAEBGLIH_GameDropMaNe - 
  *
  * 
  */
  "CFECAEBGLIH": z.array(z.coerce.number().optional()).optional(),
  /**
  * BFNDKINIEOE_GameDropMaEq - 
  *
  * 
  */
  "BFNDKINIEOE": z.array(z.coerce.number().optional()).optional(),
  /**
  * ENLMDHJIPLA_GameDropEvCnt - 
  *
  * 
  */
  "ENLMDHJIPLA": z.array(z.coerce.number().optional()).optional(),
  /**
  * DGCBAFGBOCL_GameDropEvBns - 
  *
  * 
  */
  "DGCBAFGBOCL": z.array(z.coerce.number().optional()).optional()
  });
export type NBPHJDCOECHDbSchemaPartial = z.infer<typeof _NBPHJDCOECHDbSchemaPartial>;


export const dropDbSchema = _NBPHJDCOECHDbSchema;
export const dropDbSchemaPartial = _NBPHJDCOECHDbSchemaPartial;

export type DropDbSchema = z.infer<typeof dropDbSchema>;
export type DropDbSchemaPartial = z.infer<typeof dropDbSchemaPartial>;