import { z } from "zod";

export const _JMCDEDCMCJEDbSchema = z.object({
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
  "JBGEEPFKIGG": z.coerce.number(),
  /**
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number()
  });
export type JMCDEDCMCJEDbSchema = z.infer<typeof _JMCDEDCMCJEDbSchema>;
export const _HGLPLKKBBOLDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JMCDEDCMCJEDbSchema)
  });
export type HGLPLKKBBOLDbSchema = z.infer<typeof _HGLPLKKBBOLDbSchema>;


export const _JMCDEDCMCJEDbSchemaPartial = z.object({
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
  "JBGEEPFKIGG": z.coerce.number().optional(),
  /**
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number().optional()
  });
export type JMCDEDCMCJEDbSchemaPartial = z.infer<typeof _JMCDEDCMCJEDbSchemaPartial>;
export const _HGLPLKKBBOLDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JMCDEDCMCJEDbSchemaPartial.optional()).optional()
  });
export type HGLPLKKBBOLDbSchemaPartial = z.infer<typeof _HGLPLKKBBOLDbSchemaPartial>;


export const event_itemDbSchema = _HGLPLKKBBOLDbSchema;
export const event_itemDbSchemaPartial = _HGLPLKKBBOLDbSchemaPartial;

export type Event_itemDbSchema = z.infer<typeof event_itemDbSchema>;
export type Event_itemDbSchemaPartial = z.infer<typeof event_itemDbSchemaPartial>;