import { z } from "zod";

export const _NKGPGMOHAFMDbSchema = z.object({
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
export type NKGPGMOHAFMDbSchema = z.infer<typeof _NKGPGMOHAFMDbSchema>;
export const _KIICLPJJBNLDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_NKGPGMOHAFMDbSchema)
  });
export type KIICLPJJBNLDbSchema = z.infer<typeof _KIICLPJJBNLDbSchema>;


export const _NKGPGMOHAFMDbSchemaPartial = z.object({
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
export type NKGPGMOHAFMDbSchemaPartial = z.infer<typeof _NKGPGMOHAFMDbSchemaPartial>;
export const _KIICLPJJBNLDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_NKGPGMOHAFMDbSchemaPartial.optional()).optional()
  });
export type KIICLPJJBNLDbSchemaPartial = z.infer<typeof _KIICLPJJBNLDbSchemaPartial>;


export const epi_itemDbSchema = _KIICLPJJBNLDbSchema;
export const epi_itemDbSchemaPartial = _KIICLPJJBNLDbSchemaPartial;

export type Epi_itemDbSchema = z.infer<typeof epi_itemDbSchema>;
export type Epi_itemDbSchemaPartial = z.infer<typeof epi_itemDbSchemaPartial>;