import { z } from "zod";

export const _EPPOHFLMDBCDbSchema = z.object({
  /**
  * ANAJIAENLNB_lv - 
  *
  * 
  */
  "ANAJIAENLNB": z.coerce.number(),
  /**
  * HFIDCMNFBJG_Life - 
  *
  * 
  */
  "HFIDCMNFBJG": z.coerce.number(),
  /**
  * PFJCOCPKABN_Soul - 
  *
  * 
  */
  "PFJCOCPKABN": z.coerce.number(),
  /**
  * JFJDLEMNKFE_Vocal - 
  *
  * 
  */
  "JFJDLEMNKFE": z.coerce.number(),
  /**
  * GDOLPGBLMEA_Charm - 
  *
  * 
  */
  "GDOLPGBLMEA": z.coerce.number(),
  /**
  * ONDFNOOICLE_Fold - 
  *
  * 
  */
  "ONDFNOOICLE": z.coerce.number(),
  /**
  * HCFOMFDPGEC_Support - 
  *
  * 
  */
  "HCFOMFDPGEC": z.coerce.number()
  });
export type EPPOHFLMDBCDbSchema = z.infer<typeof _EPPOHFLMDBCDbSchema>;
export const _BJPLLEBHAGODbSchema = z.object({
  /**
  * AIHCEGFANAM_SerieAttr - Attribute
  *
  * Refer to the series where the diva belongs.
  */
  "AIHCEGFANAM": z.coerce.number(),
  /**
  * AHHJLDLAPAN_DivaId - Diva Id
  *
  * Id of the diva, used to reference it from other data.
  */
  "AHHJLDLAPAN": z.coerce.number(),
  /**
  * IDDHKOEFJFB_BodyId - Body Id
  *
  * 
  */
  "IDDHKOEFJFB": z.coerce.number(),
  /**
  * FPMGHDKACOF_PersonalityId - Personality Id
  *
  * 
  */
  "FPMGHDKACOF": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * LIOGKHIGJKN_FreeMusicId - Free Music Id
  *
  * 
  */
  "LIOGKHIGJKN": z.coerce.number(),
  /**
  * CMBCBNEODPD_HomeBgId - Home Bg Id
  *
  * Default home background for the diva
  */
  "CMBCBNEODPD": z.coerce.number(),
  /**
  * DOAJJALOKLI_Month - Birthday month
  *
  * 
  */
  "DOAJJALOKLI": z.coerce.number(),
  /**
  * PKNONBBKCCP_Day - Birthday day
  *
  * 
  */
  "PKNONBBKCCP": z.coerce.number(),
  /**
  * CMCKNKKCNDK_status - Stats by level
  *
  * Diva stat for each level.
  *
  * Level 0 has the base value, then for each level, add a stat.
  *
  * Additional values are stored in alternative type/value. Types are : 
  *
  * * 1:Life
  *
  * * 2:Sould
  *
  * * 3:Vocal
  *
  * * 4:Charm
  *
  * * 5:Fold
  *
  * * 6:Support
  */
  "CMCKNKKCNDK": z.array(_EPPOHFLMDBCDbSchema)
  });
export type BJPLLEBHAGODbSchema = z.infer<typeof _BJPLLEBHAGODbSchema>;
export const _HPBPIOPPDCBDbSchema = z.object({
  /**
  * AGNCAAFGLBE_MaxLevels - Maximum levels
  *
  * Maximum levels for the divas
  */
  "AGNCAAFGLBE": z.coerce.number(),
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_BJPLLEBHAGODbSchema)
  });
export type HPBPIOPPDCBDbSchema = z.infer<typeof _HPBPIOPPDCBDbSchema>;


export const _EPPOHFLMDBCDbSchemaPartial = z.object({
  /**
  * ANAJIAENLNB_lv - 
  *
  * 
  */
  "ANAJIAENLNB": z.coerce.number().optional(),
  /**
  * HFIDCMNFBJG_Life - 
  *
  * 
  */
  "HFIDCMNFBJG": z.coerce.number().optional(),
  /**
  * PFJCOCPKABN_Soul - 
  *
  * 
  */
  "PFJCOCPKABN": z.coerce.number().optional(),
  /**
  * JFJDLEMNKFE_Vocal - 
  *
  * 
  */
  "JFJDLEMNKFE": z.coerce.number().optional(),
  /**
  * GDOLPGBLMEA_Charm - 
  *
  * 
  */
  "GDOLPGBLMEA": z.coerce.number().optional(),
  /**
  * ONDFNOOICLE_Fold - 
  *
  * 
  */
  "ONDFNOOICLE": z.coerce.number().optional(),
  /**
  * HCFOMFDPGEC_Support - 
  *
  * 
  */
  "HCFOMFDPGEC": z.coerce.number().optional()
  });
export type EPPOHFLMDBCDbSchemaPartial = z.infer<typeof _EPPOHFLMDBCDbSchemaPartial>;
export const _BJPLLEBHAGODbSchemaPartial = z.object({
  /**
  * AIHCEGFANAM_SerieAttr - Attribute
  *
  * Refer to the series where the diva belongs.
  */
  "AIHCEGFANAM": z.coerce.number().optional(),
  /**
  * AHHJLDLAPAN_DivaId - Diva Id
  *
  * Id of the diva, used to reference it from other data.
  */
  "AHHJLDLAPAN": z.coerce.number().optional(),
  /**
  * IDDHKOEFJFB_BodyId - Body Id
  *
  * 
  */
  "IDDHKOEFJFB": z.coerce.number().optional(),
  /**
  * FPMGHDKACOF_PersonalityId - Personality Id
  *
  * 
  */
  "FPMGHDKACOF": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * LIOGKHIGJKN_FreeMusicId - Free Music Id
  *
  * 
  */
  "LIOGKHIGJKN": z.coerce.number().optional(),
  /**
  * CMBCBNEODPD_HomeBgId - Home Bg Id
  *
  * Default home background for the diva
  */
  "CMBCBNEODPD": z.coerce.number().optional(),
  /**
  * DOAJJALOKLI_Month - Birthday month
  *
  * 
  */
  "DOAJJALOKLI": z.coerce.number().optional(),
  /**
  * PKNONBBKCCP_Day - Birthday day
  *
  * 
  */
  "PKNONBBKCCP": z.coerce.number().optional(),
  /**
  * CMCKNKKCNDK_status - Stats by level
  *
  * Diva stat for each level.
  *
  * Level 0 has the base value, then for each level, add a stat.
  *
  * Additional values are stored in alternative type/value. Types are : 
  *
  * * 1:Life
  *
  * * 2:Sould
  *
  * * 3:Vocal
  *
  * * 4:Charm
  *
  * * 5:Fold
  *
  * * 6:Support
  */
  "CMCKNKKCNDK": z.array(_EPPOHFLMDBCDbSchemaPartial.optional()).optional()
  });
export type BJPLLEBHAGODbSchemaPartial = z.infer<typeof _BJPLLEBHAGODbSchemaPartial>;
export const _HPBPIOPPDCBDbSchemaPartial = z.object({
  /**
  * AGNCAAFGLBE_MaxLevels - Maximum levels
  *
  * Maximum levels for the divas
  */
  "AGNCAAFGLBE": z.coerce.number().optional(),
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_BJPLLEBHAGODbSchemaPartial.optional()).optional()
  });
export type HPBPIOPPDCBDbSchemaPartial = z.infer<typeof _HPBPIOPPDCBDbSchemaPartial>;


export const divaDbSchema = _HPBPIOPPDCBDbSchema;
export const divaDbSchemaPartial = _HPBPIOPPDCBDbSchemaPartial;

export type DivaDbSchema = z.infer<typeof divaDbSchema>;
export type DivaDbSchemaPartial = z.infer<typeof divaDbSchemaPartial>;