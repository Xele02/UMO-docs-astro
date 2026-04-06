import { z } from "zod";

export const _CBDACMFFHJCDbSchema = z.object({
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
export type CBDACMFFHJCDbSchema = z.infer<typeof _CBDACMFFHJCDbSchema>;
export const _ABBOEIPOBLJDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_CBDACMFFHJCDbSchema)
  });
export type ABBOEIPOBLJDbSchema = z.infer<typeof _ABBOEIPOBLJDbSchema>;


export const _CBDACMFFHJCDbSchemaPartial = z.object({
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
export type CBDACMFFHJCDbSchemaPartial = z.infer<typeof _CBDACMFFHJCDbSchemaPartial>;
export const _ABBOEIPOBLJDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_CBDACMFFHJCDbSchemaPartial.optional()).optional()
  });
export type ABBOEIPOBLJDbSchemaPartial = z.infer<typeof _ABBOEIPOBLJDbSchemaPartial>;


export const event_ticketDbSchema = _ABBOEIPOBLJDbSchema;
export const event_ticketDbSchemaPartial = _ABBOEIPOBLJDbSchemaPartial;

export type Event_ticketDbSchema = z.infer<typeof event_ticketDbSchema>;
export type Event_ticketDbSchemaPartial = z.infer<typeof event_ticketDbSchemaPartial>;