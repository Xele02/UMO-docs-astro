import { z } from "zod";

export const _MDFGLOIGAFEDbSchema = z.object({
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
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number()
  });
export type MDFGLOIGAFEDbSchema = z.infer<typeof _MDFGLOIGAFEDbSchema>;
export const _KEEKEFEPKFNDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MDFGLOIGAFEDbSchema)
  });
export type KEEKEFEPKFNDbSchema = z.infer<typeof _KEEKEFEPKFNDbSchema>;


export const _MDFGLOIGAFEDbSchemaPartial = z.object({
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
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional()
  });
export type MDFGLOIGAFEDbSchemaPartial = z.infer<typeof _MDFGLOIGAFEDbSchemaPartial>;
export const _KEEKEFEPKFNDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MDFGLOIGAFEDbSchemaPartial.optional()).optional()
  });
export type KEEKEFEPKFNDbSchemaPartial = z.infer<typeof _KEEKEFEPKFNDbSchemaPartial>;


export const grow_itemDbSchema = _KEEKEFEPKFNDbSchema;
export const grow_itemDbSchemaPartial = _KEEKEFEPKFNDbSchemaPartial;

export type Grow_itemDbSchema = z.infer<typeof grow_itemDbSchema>;
export type Grow_itemDbSchemaPartial = z.infer<typeof grow_itemDbSchemaPartial>;