import { z } from "zod";

export const _PDPBHLDICEJDbSchema = z.object({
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
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number()
  });
export type PDPBHLDICEJDbSchema = z.infer<typeof _PDPBHLDICEJDbSchema>;
export const _NKBOMKGFGIODbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_PDPBHLDICEJDbSchema)
  });
export type NKBOMKGFGIODbSchema = z.infer<typeof _NKBOMKGFGIODbSchema>;


export const _PDPBHLDICEJDbSchemaPartial = z.object({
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
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number().optional(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number().optional()
  });
export type PDPBHLDICEJDbSchemaPartial = z.infer<typeof _PDPBHLDICEJDbSchemaPartial>;
export const _NKBOMKGFGIODbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_PDPBHLDICEJDbSchemaPartial.optional()).optional()
  });
export type NKBOMKGFGIODbSchemaPartial = z.infer<typeof _NKBOMKGFGIODbSchemaPartial>;


export const event_raid_itemDbSchema = _NKBOMKGFGIODbSchema;
export const event_raid_itemDbSchemaPartial = _NKBOMKGFGIODbSchemaPartial;

export type Event_raid_itemDbSchema = z.infer<typeof event_raid_itemDbSchema>;
export type Event_raid_itemDbSchemaPartial = z.infer<typeof event_raid_itemDbSchemaPartial>;