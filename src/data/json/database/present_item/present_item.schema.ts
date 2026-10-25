import { z } from "zod";

export const _GPFDNMMCPHBDbSchema = z.object({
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
export type GPFDNMMCPHBDbSchema = z.infer<typeof _GPFDNMMCPHBDbSchema>;
export const _MDACFBPPIHDDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_GPFDNMMCPHBDbSchema)
  });
export type MDACFBPPIHDDbSchema = z.infer<typeof _MDACFBPPIHDDbSchema>;


export const _GPFDNMMCPHBDbSchemaPartial = z.object({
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
export type GPFDNMMCPHBDbSchemaPartial = z.infer<typeof _GPFDNMMCPHBDbSchemaPartial>;
export const _MDACFBPPIHDDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_GPFDNMMCPHBDbSchemaPartial.optional()).optional()
  });
export type MDACFBPPIHDDbSchemaPartial = z.infer<typeof _MDACFBPPIHDDbSchemaPartial>;


export const present_itemDbSchema = _MDACFBPPIHDDbSchema;
export const present_itemDbSchemaPartial = _MDACFBPPIHDDbSchemaPartial;

export type Present_itemDbSchema = z.infer<typeof present_itemDbSchema>;
export type Present_itemDbSchemaPartial = z.infer<typeof present_itemDbSchemaPartial>;