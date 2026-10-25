import { z } from "zod";

export const _MBCLELGHPJFDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number()
  });
export type MBCLELGHPJFDbSchema = z.infer<typeof _MBCLELGHPJFDbSchema>;
export const _GJAEGCMKMEKDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MBCLELGHPJFDbSchema)
  });
export type GJAEGCMKMEKDbSchema = z.infer<typeof _GJAEGCMKMEKDbSchema>;


export const _MBCLELGHPJFDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number().optional(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number().optional(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number().optional()
  });
export type MBCLELGHPJFDbSchemaPartial = z.infer<typeof _MBCLELGHPJFDbSchemaPartial>;
export const _GJAEGCMKMEKDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_MBCLELGHPJFDbSchemaPartial.optional()).optional()
  });
export type GJAEGCMKMEKDbSchemaPartial = z.infer<typeof _GJAEGCMKMEKDbSchemaPartial>;


export const mv_ticketDbSchema = _GJAEGCMKMEKDbSchema;
export const mv_ticketDbSchemaPartial = _GJAEGCMKMEKDbSchemaPartial;

export type Mv_ticketDbSchema = z.infer<typeof mv_ticketDbSchema>;
export type Mv_ticketDbSchemaPartial = z.infer<typeof mv_ticketDbSchemaPartial>;