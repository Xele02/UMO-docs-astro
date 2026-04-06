import { z } from "zod";

export const _GIEHECAKIFCDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * OAFJONPIFGM_EventId - 
  *
  * 
  */
  "OAFJONPIFGM": z.coerce.number(),
  /**
  * MGBDCFIKBPM_Serie - 
  *
  * 
  */
  "MGBDCFIKBPM": z.coerce.number(),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number(),
  /**
  * FDBNFFNFOND_close_at - 
  *
  * 
  */
  "FDBNFFNFOND": z.coerce.number()
  });
export type GIEHECAKIFCDbSchema = z.infer<typeof _GIEHECAKIFCDbSchema>;
export const _ENDMMNNOAILDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * OAFJONPIFGM_EventId - 
  *
  * 
  */
  "OAFJONPIFGM": z.coerce.number(),
  /**
  * JDJNNJEJDAJ_Type - 
  *
  * 
  */
  "JDJNNJEJDAJ": z.coerce.string(),
  /**
  * LOHMKCPKBON_AdvId - 
  *
  * 
  */
  "LOHMKCPKBON": z.coerce.number(),
  /**
  * CHOFDPDFPDC_ConfigValue - 
  *
  * 
  */
  "CHOFDPDFPDC": z.coerce.number(),
  /**
  * PFGAKEDKOPD_UnlockCost - 
  *
  * 
  */
  "PFGAKEDKOPD": z.coerce.number()
  });
export type ENDMMNNOAILDbSchema = z.infer<typeof _ENDMMNNOAILDbSchema>;
export const _FBIOJHECAHBDbSchema = z.object({
  /**
  * ILEJEJKNOBN_StoryList - 
  *
  * 
  */
  "ILEJEJKNOBN": z.array(_GIEHECAKIFCDbSchema),
  /**
  * JPIGOBGOMON_StoryPartsList - 
  *
  * 
  */
  "JPIGOBGOMON": z.array(_ENDMMNNOAILDbSchema)
  });
export type FBIOJHECAHBDbSchema = z.infer<typeof _FBIOJHECAHBDbSchema>;


export const _GIEHECAKIFCDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * OAFJONPIFGM_EventId - 
  *
  * 
  */
  "OAFJONPIFGM": z.coerce.number().optional(),
  /**
  * MGBDCFIKBPM_Serie - 
  *
  * 
  */
  "MGBDCFIKBPM": z.coerce.number().optional(),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number().optional(),
  /**
  * FDBNFFNFOND_close_at - 
  *
  * 
  */
  "FDBNFFNFOND": z.coerce.number().optional()
  });
export type GIEHECAKIFCDbSchemaPartial = z.infer<typeof _GIEHECAKIFCDbSchemaPartial>;
export const _ENDMMNNOAILDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * OAFJONPIFGM_EventId - 
  *
  * 
  */
  "OAFJONPIFGM": z.coerce.number().optional(),
  /**
  * JDJNNJEJDAJ_Type - 
  *
  * 
  */
  "JDJNNJEJDAJ": z.coerce.string().optional(),
  /**
  * LOHMKCPKBON_AdvId - 
  *
  * 
  */
  "LOHMKCPKBON": z.coerce.number().optional(),
  /**
  * CHOFDPDFPDC_ConfigValue - 
  *
  * 
  */
  "CHOFDPDFPDC": z.coerce.number().optional(),
  /**
  * PFGAKEDKOPD_UnlockCost - 
  *
  * 
  */
  "PFGAKEDKOPD": z.coerce.number().optional()
  });
export type ENDMMNNOAILDbSchemaPartial = z.infer<typeof _ENDMMNNOAILDbSchemaPartial>;
export const _FBIOJHECAHBDbSchemaPartial = z.object({
  /**
  * ILEJEJKNOBN_StoryList - 
  *
  * 
  */
  "ILEJEJKNOBN": z.array(_GIEHECAKIFCDbSchemaPartial.optional()).optional(),
  /**
  * JPIGOBGOMON_StoryPartsList - 
  *
  * 
  */
  "JPIGOBGOMON": z.array(_ENDMMNNOAILDbSchemaPartial.optional()).optional()
  });
export type FBIOJHECAHBDbSchemaPartial = z.infer<typeof _FBIOJHECAHBDbSchemaPartial>;


export const event_storyDbSchema = _FBIOJHECAHBDbSchema;
export const event_storyDbSchemaPartial = _FBIOJHECAHBDbSchemaPartial;

export type Event_storyDbSchema = z.infer<typeof event_storyDbSchema>;
export type Event_storyDbSchemaPartial = z.infer<typeof event_storyDbSchemaPartial>;