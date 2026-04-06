import { z } from "zod";

export const _FBKPFMKPMAFDbSchema = z.object({
  /**
  * INDDJNMPONH_type - 
  *
  * Unlock Type
  *
  * * 0 : None
  *
  * * 1 : Costume Effect. Value_0 = Costume Skill Level
  *
  * * 2 : Object. Value_0 = ItemId, Value_1 = Number get
  *
  * * 3 : Object?
  *
  * * 4 : Unlock Costume Color. Value_0 : Color Id
  *
  * * 5 : Diva Stat. Value_0 : Type ( 1 : Soul, 2 : Voice, 3 : Charm, 4 : Life, 5 : Support, 6 : Bio-Fold ), Value_1 : Value
  *
  * * 6 : Unlock support plate. Value_0 : Attribute ( 1 : Star, 2 : Love, 3 : Life ), Value_1 : Status ( 1 : Soul, 2 : Voice, 3 : Charm )
  */
  "INDDJNMPONH": z.coerce.number(),
  /**
  * PIBLLGLCJEO_Param - 
  *
  * Setting values depending of the Unlock Type
  */
  "PIBLLGLCJEO": z.array(z.coerce.number()),
  /**
  * KBOLNIBLIND_unlock - 
  *
  * Unlock condition Index [Database:Costume/FDNBEPCEHBH_UnlocksConditions]
  */
  "KBOLNIBLIND": z.coerce.number()
  });
export type FBKPFMKPMAFDbSchema = z.infer<typeof _FBKPFMKPMAFDbSchema>;
export const _ILODJKFJJDODbSchema = z.object({
  /**
  * JPIDIENBGKH_CostumeId - 
  *
  * Global costume id in the database
  */
  "JPIDIENBGKH": z.coerce.number(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * Diva id which own the costume. [Database:Diva]
  */
  "AHHJLDLAPAN": z.coerce.number(),
  /**
  * DAJGPBLEEOB_ModelId - 
  *
  * Costume id relative to the diva costume list
  */
  "DAJGPBLEEOB": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * HGHFFJKGNCO_SkillId - 
  *
  * Costume skill id. [Database:Skill/BIOEJKBCIKD_CenterSkillCostume]
  */
  "HGHFFJKGNCO": z.coerce.number(),
  /**
  * EODICFLJAKO - 
  *
  * True if reader > 0
  */
  "EODICFLJAKO": z.preprocess(c => c=="True", z.boolean()),
  /**
  * AGBPBDODKBK_UnlockPointIdx - 
  *
  * Index of the list of points by levels [Database:Costume/MBLNIECELNK_UnlockPoints]
  */
  "AGBPBDODKBK": z.coerce.number(),
  /**
  * HMCOGDICFNB_UcCostByPointIdx - 
  *
  * Index of the cost of points [Database:Costume/AKKDOIJNMBH_UcCostByPoint]
  */
  "HMCOGDICFNB": z.coerce.number(),
  /**
  * LLLCMHENKKN_LevelMax - 
  *
  * Forced to 0 if JILNNPKFKEK don't match version check
  */
  "LLLCMHENKKN": z.coerce.number(),
  /**
  * HGBJODBCJDA - 
  *
  * Could be upgrade level max
  */
  "HGBJODBCJDA": z.coerce.number(),
  /**
  * EGLDFPILJLG_SkillBuffEffect - 
  *
  * 
  */
  "EGLDFPILJLG": z.coerce.number(),
  /**
  * IPJMPBANBPP_Enabled - 
  *
  * Min version of the game which enable the costume deco part
  */
  "IPJMPBANBPP": z.preprocess(c => c=="True", z.boolean()),
  /**
  * BJGNGNPHCBA_LevelsInfo - 
  *
  * 
  */
  "BJGNGNPHCBA": z.array(_FBKPFMKPMAFDbSchema)
  });
export type ILODJKFJJDODbSchema = z.infer<typeof _ILODJKFJJDODbSchema>;
export const _PGGEBICEDGHDbSchema = z.object({
  /**
  * INDDJNMPONH_type - 
  *
  * Unlock Condition
  *
  * * 1 : Own {Value_1} costume of level {Value_0}+
  *
  * * 2 : Use {Value_0} costume item
  *
  * *3 : Have the owning diva an affection of {Value_0}+
  */
  "INDDJNMPONH": z.coerce.number(),
  /**
  * PIBLLGLCJEO_Param - 
  *
  * 
  */
  "PIBLLGLCJEO": z.array(z.coerce.number())
  });
export type PGGEBICEDGHDbSchema = z.infer<typeof _PGGEBICEDGHDbSchema>;
export const _JMEHNBGDEBDDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * NKNBKLHCAFD_UnlocksConditions - 
  *
  * List of unlock conditions
  */
  "NKNBKLHCAFD": z.array(_PGGEBICEDGHDbSchema)
  });
export type JMEHNBGDEBDDbSchema = z.infer<typeof _JMEHNBGDEBDDbSchema>;
export const _LCLCCHLDNHJDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * List of all costumes
  */
  "CDENCMNHNGA": z.array(_ILODJKFJJDODbSchema),
  /**
  * MBLNIECELNK_UnlockPoints - 
  *
  * List of points needed by costume level
  */
  "MBLNIECELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), z.array(z.coerce.number()))),
  /**
  * AKKDOIJNMBH_UcCostByPoint - 
  *
  * List of Uc cost for each points
  */
  "AKKDOIJNMBH": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), z.array(z.coerce.number()))),
  /**
  * FDNBEPCEHBH_UnlocksConditions - 
  *
  * List of unlocks conditions
  */
  "FDNBEPCEHBH": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), _JMEHNBGDEBDDbSchema)),
  /**
  * OLNFADCCMIG_RateBySupportPlate - 
  *
  * Rate by number of support plate
  */
  "OLNFADCCMIG": z.array(z.coerce.number())
  });
export type LCLCCHLDNHJDbSchema = z.infer<typeof _LCLCCHLDNHJDbSchema>;


export const _FBKPFMKPMAFDbSchemaPartial = z.object({
  /**
  * INDDJNMPONH_type - 
  *
  * Unlock Type
  *
  * * 0 : None
  *
  * * 1 : Costume Effect. Value_0 = Costume Skill Level
  *
  * * 2 : Object. Value_0 = ItemId, Value_1 = Number get
  *
  * * 3 : Object?
  *
  * * 4 : Unlock Costume Color. Value_0 : Color Id
  *
  * * 5 : Diva Stat. Value_0 : Type ( 1 : Soul, 2 : Voice, 3 : Charm, 4 : Life, 5 : Support, 6 : Bio-Fold ), Value_1 : Value
  *
  * * 6 : Unlock support plate. Value_0 : Attribute ( 1 : Star, 2 : Love, 3 : Life ), Value_1 : Status ( 1 : Soul, 2 : Voice, 3 : Charm )
  */
  "INDDJNMPONH": z.coerce.number().optional(),
  /**
  * PIBLLGLCJEO_Param - 
  *
  * Setting values depending of the Unlock Type
  */
  "PIBLLGLCJEO": z.array(z.coerce.number().optional()).optional(),
  /**
  * KBOLNIBLIND_unlock - 
  *
  * Unlock condition Index [Database:Costume/FDNBEPCEHBH_UnlocksConditions]
  */
  "KBOLNIBLIND": z.coerce.number().optional()
  });
export type FBKPFMKPMAFDbSchemaPartial = z.infer<typeof _FBKPFMKPMAFDbSchemaPartial>;
export const _ILODJKFJJDODbSchemaPartial = z.object({
  /**
  * JPIDIENBGKH_CostumeId - 
  *
  * Global costume id in the database
  */
  "JPIDIENBGKH": z.coerce.number().optional(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * Diva id which own the costume. [Database:Diva]
  */
  "AHHJLDLAPAN": z.coerce.number().optional(),
  /**
  * DAJGPBLEEOB_ModelId - 
  *
  * Costume id relative to the diva costume list
  */
  "DAJGPBLEEOB": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * HGHFFJKGNCO_SkillId - 
  *
  * Costume skill id. [Database:Skill/BIOEJKBCIKD_CenterSkillCostume]
  */
  "HGHFFJKGNCO": z.coerce.number().optional(),
  /**
  * EODICFLJAKO - 
  *
  * True if reader > 0
  */
  "EODICFLJAKO": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * AGBPBDODKBK_UnlockPointIdx - 
  *
  * Index of the list of points by levels [Database:Costume/MBLNIECELNK_UnlockPoints]
  */
  "AGBPBDODKBK": z.coerce.number().optional(),
  /**
  * HMCOGDICFNB_UcCostByPointIdx - 
  *
  * Index of the cost of points [Database:Costume/AKKDOIJNMBH_UcCostByPoint]
  */
  "HMCOGDICFNB": z.coerce.number().optional(),
  /**
  * LLLCMHENKKN_LevelMax - 
  *
  * Forced to 0 if JILNNPKFKEK don't match version check
  */
  "LLLCMHENKKN": z.coerce.number().optional(),
  /**
  * HGBJODBCJDA - 
  *
  * Could be upgrade level max
  */
  "HGBJODBCJDA": z.coerce.number().optional(),
  /**
  * EGLDFPILJLG_SkillBuffEffect - 
  *
  * 
  */
  "EGLDFPILJLG": z.coerce.number().optional(),
  /**
  * IPJMPBANBPP_Enabled - 
  *
  * Min version of the game which enable the costume deco part
  */
  "IPJMPBANBPP": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * BJGNGNPHCBA_LevelsInfo - 
  *
  * 
  */
  "BJGNGNPHCBA": z.array(_FBKPFMKPMAFDbSchemaPartial.optional()).optional()
  });
export type ILODJKFJJDODbSchemaPartial = z.infer<typeof _ILODJKFJJDODbSchemaPartial>;
export const _PGGEBICEDGHDbSchemaPartial = z.object({
  /**
  * INDDJNMPONH_type - 
  *
  * Unlock Condition
  *
  * * 1 : Own {Value_1} costume of level {Value_0}+
  *
  * * 2 : Use {Value_0} costume item
  *
  * *3 : Have the owning diva an affection of {Value_0}+
  */
  "INDDJNMPONH": z.coerce.number().optional(),
  /**
  * PIBLLGLCJEO_Param - 
  *
  * 
  */
  "PIBLLGLCJEO": z.array(z.coerce.number().optional()).optional()
  });
export type PGGEBICEDGHDbSchemaPartial = z.infer<typeof _PGGEBICEDGHDbSchemaPartial>;
export const _JMEHNBGDEBDDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * NKNBKLHCAFD_UnlocksConditions - 
  *
  * List of unlock conditions
  */
  "NKNBKLHCAFD": z.array(_PGGEBICEDGHDbSchemaPartial.optional()).optional()
  });
export type JMEHNBGDEBDDbSchemaPartial = z.infer<typeof _JMEHNBGDEBDDbSchemaPartial>;
export const _LCLCCHLDNHJDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * List of all costumes
  */
  "CDENCMNHNGA": z.array(_ILODJKFJJDODbSchemaPartial.optional()).optional(),
  /**
  * MBLNIECELNK_UnlockPoints - 
  *
  * List of points needed by costume level
  */
  "MBLNIECELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), z.array(z.coerce.number().optional()))).optional(),
  /**
  * AKKDOIJNMBH_UcCostByPoint - 
  *
  * List of Uc cost for each points
  */
  "AKKDOIJNMBH": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), z.array(z.coerce.number().optional()))).optional(),
  /**
  * FDNBEPCEHBH_UnlocksConditions - 
  *
  * List of unlocks conditions
  */
  "FDNBEPCEHBH": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.number(), _JMEHNBGDEBDDbSchemaPartial)).optional(),
  /**
  * OLNFADCCMIG_RateBySupportPlate - 
  *
  * Rate by number of support plate
  */
  "OLNFADCCMIG": z.array(z.coerce.number().optional()).optional()
  });
export type LCLCCHLDNHJDbSchemaPartial = z.infer<typeof _LCLCCHLDNHJDbSchemaPartial>;


export const costumeDbSchema = _LCLCCHLDNHJDbSchema;
export const costumeDbSchemaPartial = _LCLCCHLDNHJDbSchemaPartial;

export type CostumeDbSchema = z.infer<typeof costumeDbSchema>;
export type CostumeDbSchemaPartial = z.infer<typeof costumeDbSchemaPartial>;