import { z } from "zod";

export const _GFGCCICHBHKDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * HJAFPEBIBOP_Limit - 
  *
  * 
  */
  "HJAFPEBIBOP": z.coerce.number(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number(),
  /**
  * FPOMEEJFBIG_odr - 
  *
  * 
  */
  "FPOMEEJFBIG": z.coerce.number(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number()
  });
export type GFGCCICHBHKDbSchema = z.infer<typeof _GFGCCICHBHKDbSchema>;
export const _JKDKODAPGBJDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_GFGCCICHBHKDbSchema)
  });
export type JKDKODAPGBJDbSchema = z.infer<typeof _JKDKODAPGBJDbSchema>;


export const _GFGCCICHBHKDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * HJAFPEBIBOP_Limit - 
  *
  * 
  */
  "HJAFPEBIBOP": z.coerce.number().optional(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number().optional(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number().optional(),
  /**
  * FPOMEEJFBIG_odr - 
  *
  * 
  */
  "FPOMEEJFBIG": z.coerce.number().optional(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number().optional()
  });
export type GFGCCICHBHKDbSchemaPartial = z.infer<typeof _GFGCCICHBHKDbSchemaPartial>;
export const _JKDKODAPGBJDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_GFGCCICHBHKDbSchemaPartial.optional()).optional()
  });
export type JKDKODAPGBJDbSchemaPartial = z.infer<typeof _JKDKODAPGBJDbSchemaPartial>;


export const energy_itemDbSchema = _JKDKODAPGBJDbSchema;
export const energy_itemDbSchemaPartial = _JKDKODAPGBJDbSchemaPartial;

export type Energy_itemDbSchema = z.infer<typeof energy_itemDbSchema>;
export type Energy_itemDbSchemaPartial = z.infer<typeof energy_itemDbSchemaPartial>;