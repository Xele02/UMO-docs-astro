import { z } from "zod";

export const _AKJPPHFGEFGDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * HANMDEBPBHG_pic - 
  *
  * 
  */
  "HANMDEBPBHG": z.coerce.number(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number(),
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
export type AKJPPHFGEFGDbSchema = z.infer<typeof _AKJPPHFGEFGDbSchema>;
export const _IHGBPAJMJFKDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_AKJPPHFGEFGDbSchema)
  });
export type IHGBPAJMJFKDbSchema = z.infer<typeof _IHGBPAJMJFKDbSchema>;


export const _AKJPPHFGEFGDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * HANMDEBPBHG_pic - 
  *
  * 
  */
  "HANMDEBPBHG": z.coerce.number().optional(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number().optional(),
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
export type AKJPPHFGEFGDbSchemaPartial = z.infer<typeof _AKJPPHFGEFGDbSchemaPartial>;
export const _IHGBPAJMJFKDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_AKJPPHFGEFGDbSchemaPartial.optional()).optional()
  });
export type IHGBPAJMJFKDbSchemaPartial = z.infer<typeof _IHGBPAJMJFKDbSchemaPartial>;


export const emblemDbSchema = _IHGBPAJMJFKDbSchema;
export const emblemDbSchemaPartial = _IHGBPAJMJFKDbSchemaPartial;

export type EmblemDbSchema = z.infer<typeof emblemDbSchema>;
export type EmblemDbSchemaPartial = z.infer<typeof emblemDbSchemaPartial>;