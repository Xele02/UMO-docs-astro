import { z } from "zod";

export const _HCFJGDFMHOJDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * GBJFNGCDKPM_typ - 
  *
  * 
  */
  "GBJFNGCDKPM": z.coerce.number(),
  /**
  * IBAKPKKEDJM_month - 
  *
  * 
  */
  "IBAKPKKEDJM": z.coerce.number(),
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
  * AHILKBKLFJM - 
  *
  * 
  */
  "AHILKBKLFJM": z.coerce.number(),
  /**
  * ODPMNBBBBIM - 
  *
  * 
  */
  "ODPMNBBBBIM": z.coerce.number(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number()
  });
export type HCFJGDFMHOJDbSchema = z.infer<typeof _HCFJGDFMHOJDbSchema>;
export const _HHFFOACILKGDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_HCFJGDFMHOJDbSchema)
  });
export type HHFFOACILKGDbSchema = z.infer<typeof _HHFFOACILKGDbSchema>;


export const _HCFJGDFMHOJDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * GBJFNGCDKPM_typ - 
  *
  * 
  */
  "GBJFNGCDKPM": z.coerce.number().optional(),
  /**
  * IBAKPKKEDJM_month - 
  *
  * 
  */
  "IBAKPKKEDJM": z.coerce.number().optional(),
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
  * AHILKBKLFJM - 
  *
  * 
  */
  "AHILKBKLFJM": z.coerce.number().optional(),
  /**
  * ODPMNBBBBIM - 
  *
  * 
  */
  "ODPMNBBBBIM": z.coerce.number().optional(),
  /**
  * EKLIPGELKCL_Rarity - 
  *
  * 
  */
  "EKLIPGELKCL": z.coerce.number().optional()
  });
export type HCFJGDFMHOJDbSchemaPartial = z.infer<typeof _HCFJGDFMHOJDbSchemaPartial>;
export const _HHFFOACILKGDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_HCFJGDFMHOJDbSchemaPartial.optional()).optional()
  });
export type HHFFOACILKGDbSchemaPartial = z.infer<typeof _HHFFOACILKGDbSchemaPartial>;


export const medalDbSchema = _HHFFOACILKGDbSchema;
export const medalDbSchemaPartial = _HHFFOACILKGDbSchemaPartial;

export type MedalDbSchema = z.infer<typeof medalDbSchema>;
export type MedalDbSchemaPartial = z.infer<typeof medalDbSchemaPartial>;