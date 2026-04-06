import { z } from "zod";

export const _KEIGMAOCJHKDbSchema = z.object({
  /**
  * DPIBHFNDJII_UnlockCond1 - 
  *
  * 
  */
  "DPIBHFNDJII": z.coerce.number(),
  /**
  * EKPBOLNFGJB_UnlockCond2 - 
  *
  * 
  */
  "EKPBOLNFGJB": z.coerce.number(),
  /**
  * AIPLIEMLHGC_SnsId - 
  *
  * 
  */
  "AIPLIEMLHGC": z.coerce.number(),
  /**
  * MALFHCHNEFN_RoomId - 
  *
  * 
  */
  "MALFHCHNEFN": z.coerce.number(),
  /**
  * AJIDLAGFPGM_TalkId - 
  *
  * 
  */
  "AJIDLAGFPGM": z.coerce.number(),
  /**
  * JKNGNIMLDDJ_UnlockType - 
  *
  * 
  */
  "JKNGNIMLDDJ": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number()
  });
export type KEIGMAOCJHKDbSchema = z.infer<typeof _KEIGMAOCJHKDbSchema>;
export const _LEBAGJNJJNGDbSchema = z.object({
  /**
  * MALFHCHNEFN_RoomId - 
  *
  * 
  */
  "MALFHCHNEFN": z.coerce.number(),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string(),
  /**
  * EEECOMPDNEJ - 
  *
  * 
  */
  "EEECOMPDNEJ": z.coerce.number(),
  /**
  * EKANGPODCEP_EventId - 
  *
  * 
  */
  "EKANGPODCEP": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * PKOKDPHHLCG_Next - 
  *
  * 
  */
  "PKOKDPHHLCG": z.coerce.number()
  });
export type LEBAGJNJJNGDbSchema = z.infer<typeof _LEBAGJNJJNGDbSchema>;
export const _JFMDDEBLCAADbSchema = z.object({
  /**
  * IDELKEKDIFD_CharaId - 
  *
  * 
  */
  "IDELKEKDIFD": z.coerce.number(),
  /**
  * EAHPLCJMPHD_PId - 
  *
  * 
  */
  "EAHPLCJMPHD": z.coerce.number(),
  /**
  * HEHKNMCDBJJ_ColorId - 
  *
  * 
  */
  "HEHKNMCDBJJ": z.coerce.number(),
  /**
  * CPKMLLNADLJ_Serie - 
  *
  * 
  */
  "CPKMLLNADLJ": z.coerce.number(),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string(),
  /**
  * HAPAFECPFEK_AtName - 
  *
  * 
  */
  "HAPAFECPFEK": z.coerce.string(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2, Master version is 1
  */
  "PPEGAKEIEGM": z.coerce.number()
  });
export type JFMDDEBLCAADbSchema = z.infer<typeof _JFMDDEBLCAADbSchema>;
export const _EIJGEDBGBBIDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * DOKKMMFKLJI_Color - 
  *
  * 
  */
  "DOKKMMFKLJI": z.coerce.string()
  });
export type EIJGEDBGBBIDbSchema = z.infer<typeof _EIJGEDBGBBIDbSchema>;
export const _BOKMNHAFJHFDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_KEIGMAOCJHKDbSchema),
  /**
  * NPKPBDIDBBG_Room - 
  *
  * 
  */
  "NPKPBDIDBBG": z.array(_LEBAGJNJJNGDbSchema),
  /**
  * KHCACDIKJLG_Characters - 
  *
  * 
  */
  "KHCACDIKJLG": z.array(_JFMDDEBLCAADbSchema),
  /**
  * LOCEHOMKJEI_ColorConfigs - 
  *
  * 
  */
  "LOCEHOMKJEI": z.array(_EIJGEDBGBBIDbSchema)
  });
export type BOKMNHAFJHFDbSchema = z.infer<typeof _BOKMNHAFJHFDbSchema>;


export const _KEIGMAOCJHKDbSchemaPartial = z.object({
  /**
  * DPIBHFNDJII_UnlockCond1 - 
  *
  * 
  */
  "DPIBHFNDJII": z.coerce.number().optional(),
  /**
  * EKPBOLNFGJB_UnlockCond2 - 
  *
  * 
  */
  "EKPBOLNFGJB": z.coerce.number().optional(),
  /**
  * AIPLIEMLHGC_SnsId - 
  *
  * 
  */
  "AIPLIEMLHGC": z.coerce.number().optional(),
  /**
  * MALFHCHNEFN_RoomId - 
  *
  * 
  */
  "MALFHCHNEFN": z.coerce.number().optional(),
  /**
  * AJIDLAGFPGM_TalkId - 
  *
  * 
  */
  "AJIDLAGFPGM": z.coerce.number().optional(),
  /**
  * JKNGNIMLDDJ_UnlockType - 
  *
  * 
  */
  "JKNGNIMLDDJ": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional()
  });
export type KEIGMAOCJHKDbSchemaPartial = z.infer<typeof _KEIGMAOCJHKDbSchemaPartial>;
export const _LEBAGJNJJNGDbSchemaPartial = z.object({
  /**
  * MALFHCHNEFN_RoomId - 
  *
  * 
  */
  "MALFHCHNEFN": z.coerce.number().optional(),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string().optional(),
  /**
  * EEECOMPDNEJ - 
  *
  * 
  */
  "EEECOMPDNEJ": z.coerce.number().optional(),
  /**
  * EKANGPODCEP_EventId - 
  *
  * 
  */
  "EKANGPODCEP": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * PKOKDPHHLCG_Next - 
  *
  * 
  */
  "PKOKDPHHLCG": z.coerce.number().optional()
  });
export type LEBAGJNJJNGDbSchemaPartial = z.infer<typeof _LEBAGJNJJNGDbSchemaPartial>;
export const _JFMDDEBLCAADbSchemaPartial = z.object({
  /**
  * IDELKEKDIFD_CharaId - 
  *
  * 
  */
  "IDELKEKDIFD": z.coerce.number().optional(),
  /**
  * EAHPLCJMPHD_PId - 
  *
  * 
  */
  "EAHPLCJMPHD": z.coerce.number().optional(),
  /**
  * HEHKNMCDBJJ_ColorId - 
  *
  * 
  */
  "HEHKNMCDBJJ": z.coerce.number().optional(),
  /**
  * CPKMLLNADLJ_Serie - 
  *
  * 
  */
  "CPKMLLNADLJ": z.coerce.number().optional(),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string().optional(),
  /**
  * HAPAFECPFEK_AtName - 
  *
  * 
  */
  "HAPAFECPFEK": z.coerce.string().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2, Master version is 1
  */
  "PPEGAKEIEGM": z.coerce.number().optional()
  });
export type JFMDDEBLCAADbSchemaPartial = z.infer<typeof _JFMDDEBLCAADbSchemaPartial>;
export const _EIJGEDBGBBIDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * DOKKMMFKLJI_Color - 
  *
  * 
  */
  "DOKKMMFKLJI": z.coerce.string().optional()
  });
export type EIJGEDBGBBIDbSchemaPartial = z.infer<typeof _EIJGEDBGBBIDbSchemaPartial>;
export const _BOKMNHAFJHFDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_KEIGMAOCJHKDbSchemaPartial.optional()).optional(),
  /**
  * NPKPBDIDBBG_Room - 
  *
  * 
  */
  "NPKPBDIDBBG": z.array(_LEBAGJNJJNGDbSchemaPartial.optional()).optional(),
  /**
  * KHCACDIKJLG_Characters - 
  *
  * 
  */
  "KHCACDIKJLG": z.array(_JFMDDEBLCAADbSchemaPartial.optional()).optional(),
  /**
  * LOCEHOMKJEI_ColorConfigs - 
  *
  * 
  */
  "LOCEHOMKJEI": z.array(_EIJGEDBGBBIDbSchemaPartial.optional()).optional()
  });
export type BOKMNHAFJHFDbSchemaPartial = z.infer<typeof _BOKMNHAFJHFDbSchemaPartial>;


export const snsDbSchema = _BOKMNHAFJHFDbSchema;
export const snsDbSchemaPartial = _BOKMNHAFJHFDbSchemaPartial;

export type SnsDbSchema = z.infer<typeof snsDbSchema>;
export type SnsDbSchemaPartial = z.infer<typeof snsDbSchemaPartial>;