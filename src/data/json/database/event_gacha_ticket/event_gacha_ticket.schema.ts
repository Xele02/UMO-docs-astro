import { z } from "zod";

export const _JDNAAGCHCOHDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * EJPKFBHNDGI_ev_no - 
  *
  * 
  */
  "EJPKFBHNDGI": z.coerce.number(),
  /**
  * GOBMACPDDCL_ev_id - 
  *
  * 
  */
  "GOBMACPDDCL": z.coerce.number(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number(),
  /**
  * EMIJNAFJFJO_expir - 
  *
  * 
  */
  "EMIJNAFJFJO": z.coerce.number(),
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
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number()
  });
export type JDNAAGCHCOHDbSchema = z.infer<typeof _JDNAAGCHCOHDbSchema>;
export const _JNGINLMOJKHDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JDNAAGCHCOHDbSchema)
  });
export type JNGINLMOJKHDbSchema = z.infer<typeof _JNGINLMOJKHDbSchema>;


export const _JDNAAGCHCOHDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * EJPKFBHNDGI_ev_no - 
  *
  * 
  */
  "EJPKFBHNDGI": z.coerce.number().optional(),
  /**
  * GOBMACPDDCL_ev_id - 
  *
  * 
  */
  "GOBMACPDDCL": z.coerce.number().optional(),
  /**
  * JBGEEPFKIGG_val - 
  *
  * 
  */
  "JBGEEPFKIGG": z.coerce.number().optional(),
  /**
  * EMIJNAFJFJO_expir - 
  *
  * 
  */
  "EMIJNAFJFJO": z.coerce.number().optional(),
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
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number().optional()
  });
export type JDNAAGCHCOHDbSchemaPartial = z.infer<typeof _JDNAAGCHCOHDbSchemaPartial>;
export const _JNGINLMOJKHDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_JDNAAGCHCOHDbSchemaPartial.optional()).optional()
  });
export type JNGINLMOJKHDbSchemaPartial = z.infer<typeof _JNGINLMOJKHDbSchemaPartial>;


export const event_gacha_ticketDbSchema = _JNGINLMOJKHDbSchema;
export const event_gacha_ticketDbSchemaPartial = _JNGINLMOJKHDbSchemaPartial;

export type Event_gacha_ticketDbSchema = z.infer<typeof event_gacha_ticketDbSchema>;
export type Event_gacha_ticketDbSchemaPartial = z.infer<typeof event_gacha_ticketDbSchemaPartial>;