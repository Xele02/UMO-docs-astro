import { z } from "zod";

export const _MLMDKHBFOJMDbSchema = z.object({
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
  * ItemIds - 
  *
  * 
  */
  "ItemIds": z.array(z.coerce.number()),
  /**
  * ItemCount - 
  *
  * 
  */
  "ItemCount": z.array(z.coerce.number())
  });
export type MLMDKHBFOJMDbSchema = z.infer<typeof _MLMDKHBFOJMDbSchema>;
export const _HHPEMHHCKBEDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MLMDKHBFOJMDbSchema)
  });
export type HHPEMHHCKBEDbSchema = z.infer<typeof _HHPEMHHCKBEDbSchema>;


export const _MLMDKHBFOJMDbSchemaPartial = z.object({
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
  * ItemIds - 
  *
  * 
  */
  "ItemIds": z.array(z.coerce.number().optional()).optional(),
  /**
  * ItemCount - 
  *
  * 
  */
  "ItemCount": z.array(z.coerce.number().optional()).optional()
  });
export type MLMDKHBFOJMDbSchemaPartial = z.infer<typeof _MLMDKHBFOJMDbSchemaPartial>;
export const _HHPEMHHCKBEDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MLMDKHBFOJMDbSchemaPartial.optional()).optional()
  });
export type HHPEMHHCKBEDbSchemaPartial = z.infer<typeof _HHPEMHHCKBEDbSchemaPartial>;


export const compoDbSchema = _HHPEMHHCKBEDbSchema;
export const compoDbSchemaPartial = _HHPEMHHCKBEDbSchemaPartial;

export type CompoDbSchema = z.infer<typeof compoDbSchema>;
export type CompoDbSchemaPartial = z.infer<typeof compoDbSchemaPartial>;