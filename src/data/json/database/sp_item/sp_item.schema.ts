import { z } from "zod";

export const _JBBIPIAABOJDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * DMEDKJPOLCH_cat - 
  *
  * 
  */
  "DMEDKJPOLCH": z.coerce.number(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number(),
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
  "EKLIPGELKCL": z.coerce.number(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number()
  });
export type JBBIPIAABOJDbSchema = z.infer<typeof _JBBIPIAABOJDbSchema>;
export const _PPNFHHPJOKKDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JBBIPIAABOJDbSchema)
  });
export type PPNFHHPJOKKDbSchema = z.infer<typeof _PPNFHHPJOKKDbSchema>;


export const _JBBIPIAABOJDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * DMEDKJPOLCH_cat - 
  *
  * 
  */
  "DMEDKJPOLCH": z.coerce.number().optional(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number().optional(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number().optional(),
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
  "EKLIPGELKCL": z.coerce.number().optional(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number().optional()
  });
export type JBBIPIAABOJDbSchemaPartial = z.infer<typeof _JBBIPIAABOJDbSchemaPartial>;
export const _PPNFHHPJOKKDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JBBIPIAABOJDbSchemaPartial.optional()).optional()
  });
export type PPNFHHPJOKKDbSchemaPartial = z.infer<typeof _PPNFHHPJOKKDbSchemaPartial>;


export const sp_itemDbSchema = _PPNFHHPJOKKDbSchema;
export const sp_itemDbSchemaPartial = _PPNFHHPJOKKDbSchemaPartial;

export type Sp_itemDbSchema = z.infer<typeof sp_itemDbSchema>;
export type Sp_itemDbSchemaPartial = z.infer<typeof sp_itemDbSchemaPartial>;