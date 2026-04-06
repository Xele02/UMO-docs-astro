import { z } from "zod";

export const _FCPCMPLGJNPDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number()
  });
export type FCPCMPLGJNPDbSchema = z.infer<typeof _FCPCMPLGJNPDbSchema>;
export const _DGDIEDDPNNGDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_FCPCMPLGJNPDbSchema)
  });
export type DGDIEDDPNNGDbSchema = z.infer<typeof _DGDIEDDPNNGDbSchema>;


export const _FCPCMPLGJNPDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number().optional(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number().optional()
  });
export type FCPCMPLGJNPDbSchemaPartial = z.infer<typeof _FCPCMPLGJNPDbSchemaPartial>;
export const _DGDIEDDPNNGDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_FCPCMPLGJNPDbSchemaPartial.optional()).optional()
  });
export type DGDIEDDPNNGDbSchemaPartial = z.infer<typeof _DGDIEDDPNNGDbSchemaPartial>;


export const uc_itemDbSchema = _DGDIEDDPNNGDbSchema;
export const uc_itemDbSchemaPartial = _DGDIEDDPNNGDbSchemaPartial;

export type Uc_itemDbSchema = z.infer<typeof uc_itemDbSchema>;
export type Uc_itemDbSchemaPartial = z.infer<typeof uc_itemDbSchemaPartial>;