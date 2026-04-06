import { z } from "zod";

export const _JFFPEKOEINEDbSchema = z.object({
  /**
  * ELEPHBOKIGK_Limit - 
  *
  * 
  */
  "ELEPHBOKIGK": z.coerce.number(),
  /**
  * AEHCKNNGAKF_BonusMaxCount - 
  *
  * 
  */
  "AEHCKNNGAKF": z.coerce.number(),
  /**
  * KINJOEIAHFK_StartTime - 
  *
  * 
  */
  "KINJOEIAHFK": z.coerce.number(),
  /**
  * PCCFAKEOBIC_EndTime - 
  *
  * 
  */
  "PCCFAKEOBIC": z.coerce.number(),
  /**
  * JCADAMLIOKK_Id - 
  *
  * 
  */
  "JCADAMLIOKK": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * CIOJJBOHEEJ - 
  *
  * 
  */
  "CIOJJBOHEEJ": z.coerce.string(),
  /**
  * BEPAMEEBPGI_SongIdByWeekday - 
  *
  * 
  */
  "BEPAMEEBPGI": z.array(z.array(z.coerce.number()))
  });
export type JFFPEKOEINEDbSchema = z.infer<typeof _JFFPEKOEINEDbSchema>;
export const _DKCJADHKGANDbSchema = z.object({
  /**
  * MPCJGPEBCCD - 
  *
  * 
  */
  "MPCJGPEBCCD": z.array(_JFFPEKOEINEDbSchema)
  });
export type DKCJADHKGANDbSchema = z.infer<typeof _DKCJADHKGANDbSchema>;


export const _JFFPEKOEINEDbSchemaPartial = z.object({
  /**
  * ELEPHBOKIGK_Limit - 
  *
  * 
  */
  "ELEPHBOKIGK": z.coerce.number().optional(),
  /**
  * AEHCKNNGAKF_BonusMaxCount - 
  *
  * 
  */
  "AEHCKNNGAKF": z.coerce.number().optional(),
  /**
  * KINJOEIAHFK_StartTime - 
  *
  * 
  */
  "KINJOEIAHFK": z.coerce.number().optional(),
  /**
  * PCCFAKEOBIC_EndTime - 
  *
  * 
  */
  "PCCFAKEOBIC": z.coerce.number().optional(),
  /**
  * JCADAMLIOKK_Id - 
  *
  * 
  */
  "JCADAMLIOKK": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * CIOJJBOHEEJ - 
  *
  * 
  */
  "CIOJJBOHEEJ": z.coerce.string().optional(),
  /**
  * BEPAMEEBPGI_SongIdByWeekday - 
  *
  * 
  */
  "BEPAMEEBPGI": z.array(z.array(z.coerce.number().optional()).optional()).optional()
  });
export type JFFPEKOEINEDbSchemaPartial = z.infer<typeof _JFFPEKOEINEDbSchemaPartial>;
export const _DKCJADHKGANDbSchemaPartial = z.object({
  /**
  * MPCJGPEBCCD - 
  *
  * 
  */
  "MPCJGPEBCCD": z.array(_JFFPEKOEINEDbSchemaPartial.optional()).optional()
  });
export type DKCJADHKGANDbSchemaPartial = z.infer<typeof _DKCJADHKGANDbSchemaPartial>;


export const event_weekdayDbSchema = _DKCJADHKGANDbSchema;
export const event_weekdayDbSchemaPartial = _DKCJADHKGANDbSchemaPartial;

export type Event_weekdayDbSchema = z.infer<typeof event_weekdayDbSchema>;
export type Event_weekdayDbSchemaPartial = z.infer<typeof event_weekdayDbSchemaPartial>;