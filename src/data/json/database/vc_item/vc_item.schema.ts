import { z } from "zod";

export const _EBGPAPPHBAHDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * HMFFHLPNMPH_count - 
  *
  * 
  */
  "HMFFHLPNMPH": z.coerce.number(),
  /**
  * CPGFOBNKKBF_CurrencyId - 
  *
  * 
  */
  "CPGFOBNKKBF": z.coerce.number(),
  /**
  * GLHKICCPGKJ_platform_product_id - 
  *
  * 
  */
  "GLHKICCPGKJ": z.array(z.coerce.string()),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string(),
  /**
  * OriginalName - 
  *
  * 
  */
  "OriginalName": z.coerce.string(),
  /**
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number(),
  /**
  * HEOLEHDFLJO_ico - 
  *
  * 
  */
  "HEOLEHDFLJO": z.coerce.number(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number(),
  /**
  * HPGNBPIBAOM_IsBeginner - 
  *
  * 
  */
  "HPGNBPIBAOM": z.preprocess(c => c=="True", z.boolean()),
  /**
  * AFHPLBPHEGA - 
  *
  * 
  */
  "AFHPLBPHEGA": z.preprocess(c => c=="True", z.boolean()),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number(),
  /**
  * EGBOHDFBAPB_closed_at - 
  *
  * 
  */
  "EGBOHDFBAPB": z.coerce.number(),
  /**
  * KLMPFGOCBHC_description - 
  *
  * 
  */
  "KLMPFGOCBHC": z.coerce.string(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number(),
  /**
  * DLCGAMHADEN_Label - 
  *
  * 
  */
  "DLCGAMHADEN": z.coerce.number(),
  /**
  * KGOFMDMDFCJ_BonusId - 
  *
  * 
  */
  "KGOFMDMDFCJ": z.array(z.coerce.number()),
  /**
  * NNIIINKFDBG_BonusCount - 
  *
  * 
  */
  "NNIIINKFDBG": z.array(z.coerce.number()),
  /**
  * IHCLFMKAJND - 
  *
  * 
  */
  "IHCLFMKAJND": z.coerce.number()
  });
export type EBGPAPPHBAHDbSchema = z.infer<typeof _EBGPAPPHBAHDbSchema>;
export const _BCEMHEAKBCCDbSchema = z.object({
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * KAPMOPMDHJE_label - 
  *
  * 
  */
  "KAPMOPMDHJE": z.coerce.number(),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number(),
  /**
  * EGBOHDFBAPB_closed_at - 
  *
  * 
  */
  "EGBOHDFBAPB": z.coerce.number()
  });
export type BCEMHEAKBCCDbSchema = z.infer<typeof _BCEMHEAKBCCDbSchema>;
export const _DKJMDIFAKKDDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EBGPAPPHBAHDbSchema),
  /**
  * JOBKIDDLCPL_schedules - 
  *
  * 
  */
  "JOBKIDDLCPL": z.array(_BCEMHEAKBCCDbSchema)
  });
export type DKJMDIFAKKDDbSchema = z.infer<typeof _DKJMDIFAKKDDbSchema>;


export const _EBGPAPPHBAHDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * HMFFHLPNMPH_count - 
  *
  * 
  */
  "HMFFHLPNMPH": z.coerce.number().optional(),
  /**
  * CPGFOBNKKBF_CurrencyId - 
  *
  * 
  */
  "CPGFOBNKKBF": z.coerce.number().optional(),
  /**
  * GLHKICCPGKJ_platform_product_id - 
  *
  * 
  */
  "GLHKICCPGKJ": z.array(z.coerce.string().optional()).optional(),
  /**
  * OPFGFINHFCE_name - 
  *
  * 
  */
  "OPFGFINHFCE": z.coerce.string().optional(),
  /**
  * OriginalName - 
  *
  * 
  */
  "OriginalName": z.coerce.string().optional(),
  /**
  * INDDJNMPONH_type - 
  *
  * 
  */
  "INDDJNMPONH": z.coerce.number().optional(),
  /**
  * HEOLEHDFLJO_ico - 
  *
  * 
  */
  "HEOLEHDFLJO": z.coerce.number().optional(),
  /**
  * EILKGEADKGH_Order - 
  *
  * 
  */
  "EILKGEADKGH": z.coerce.number().optional(),
  /**
  * HPGNBPIBAOM_IsBeginner - 
  *
  * 
  */
  "HPGNBPIBAOM": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * AFHPLBPHEGA - 
  *
  * 
  */
  "AFHPLBPHEGA": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number().optional(),
  /**
  * EGBOHDFBAPB_closed_at - 
  *
  * 
  */
  "EGBOHDFBAPB": z.coerce.number().optional(),
  /**
  * KLMPFGOCBHC_description - 
  *
  * 
  */
  "KLMPFGOCBHC": z.coerce.string().optional(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional(),
  /**
  * DLCGAMHADEN_Label - 
  *
  * 
  */
  "DLCGAMHADEN": z.coerce.number().optional(),
  /**
  * KGOFMDMDFCJ_BonusId - 
  *
  * 
  */
  "KGOFMDMDFCJ": z.array(z.coerce.number().optional()).optional(),
  /**
  * NNIIINKFDBG_BonusCount - 
  *
  * 
  */
  "NNIIINKFDBG": z.array(z.coerce.number().optional()).optional(),
  /**
  * IHCLFMKAJND - 
  *
  * 
  */
  "IHCLFMKAJND": z.coerce.number().optional()
  });
export type EBGPAPPHBAHDbSchemaPartial = z.infer<typeof _EBGPAPPHBAHDbSchemaPartial>;
export const _BCEMHEAKBCCDbSchemaPartial = z.object({
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * KAPMOPMDHJE_label - 
  *
  * 
  */
  "KAPMOPMDHJE": z.coerce.number().optional(),
  /**
  * PDBPFJJCADD_open_at - 
  *
  * 
  */
  "PDBPFJJCADD": z.coerce.number().optional(),
  /**
  * EGBOHDFBAPB_closed_at - 
  *
  * 
  */
  "EGBOHDFBAPB": z.coerce.number().optional()
  });
export type BCEMHEAKBCCDbSchemaPartial = z.infer<typeof _BCEMHEAKBCCDbSchemaPartial>;
export const _DKJMDIFAKKDDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EBGPAPPHBAHDbSchemaPartial.optional()).optional(),
  /**
  * JOBKIDDLCPL_schedules - 
  *
  * 
  */
  "JOBKIDDLCPL": z.array(_BCEMHEAKBCCDbSchemaPartial.optional()).optional()
  });
export type DKJMDIFAKKDDbSchemaPartial = z.infer<typeof _DKJMDIFAKKDDbSchemaPartial>;


export const vc_itemDbSchema = _DKJMDIFAKKDDbSchema;
export const vc_itemDbSchemaPartial = _DKJMDIFAKKDDbSchemaPartial;

export type Vc_itemDbSchema = z.infer<typeof vc_itemDbSchema>;
export type Vc_itemDbSchemaPartial = z.infer<typeof vc_itemDbSchemaPartial>;