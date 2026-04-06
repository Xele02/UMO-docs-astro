import { z } from "zod";

export const _ALLFFCNKFBGDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * NCGNCEOOBGP_EventType - 
  *
  * 
  */
  "NCGNCEOOBGP": z.coerce.number(),
  /**
  * HFLGGIBMEOL - 
  *
  * 
  */
  "HFLGGIBMEOL": z.array(z.coerce.number()),
  /**
  * KJBGCLPMLCG_OpenedAt - 
  *
  * 
  */
  "KJBGCLPMLCG": z.coerce.number(),
  /**
  * GJFPFFBAKGK_CloseAt - 
  *
  * 
  */
  "GJFPFFBAKGK": z.coerce.number(),
  /**
  * ADCMNODJBGJ_title - 
  *
  * 
  */
  "ADCMNODJBGJ": z.coerce.string(),
  /**
  * JONNCMDGMKA_Message - 
  *
  * 
  */
  "JONNCMDGMKA": z.coerce.string(),
  /**
  * EAHPLCJMPHD_PId - 
  *
  * 
  */
  "EAHPLCJMPHD": z.coerce.number(),
  /**
  * LKDJHPLBKAI_GraffitiId - 
  *
  * 
  */
  "LKDJHPLBKAI": z.coerce.number(),
  /**
  * MHPAFEEPBNJ - 
  *
  * 
  */
  "MHPAFEEPBNJ": z.coerce.number(),
  /**
  * GGHHHIIENAF_DivaLId - 
  *
  * 
  */
  "GGHHHIIENAF": z.coerce.number(),
  /**
  * NLPDDGADNFP_DivaRId - 
  *
  * 
  */
  "NLPDDGADNFP": z.coerce.number(),
  /**
  * ILPJHHKLOEN_Situation - 
  *
  * 
  */
  "ILPJHHKLOEN": z.coerce.number()
  });
export type ALLFFCNKFBGDbSchema = z.infer<typeof _ALLFFCNKFBGDbSchema>;
export const _BCKMELFCKKNDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_ALLFFCNKFBGDbSchema)
  });
export type BCKMELFCKKNDbSchema = z.infer<typeof _BCKMELFCKKNDbSchema>;


export const _ALLFFCNKFBGDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * 
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * NCGNCEOOBGP_EventType - 
  *
  * 
  */
  "NCGNCEOOBGP": z.coerce.number().optional(),
  /**
  * HFLGGIBMEOL - 
  *
  * 
  */
  "HFLGGIBMEOL": z.array(z.coerce.number().optional()).optional(),
  /**
  * KJBGCLPMLCG_OpenedAt - 
  *
  * 
  */
  "KJBGCLPMLCG": z.coerce.number().optional(),
  /**
  * GJFPFFBAKGK_CloseAt - 
  *
  * 
  */
  "GJFPFFBAKGK": z.coerce.number().optional(),
  /**
  * ADCMNODJBGJ_title - 
  *
  * 
  */
  "ADCMNODJBGJ": z.coerce.string().optional(),
  /**
  * JONNCMDGMKA_Message - 
  *
  * 
  */
  "JONNCMDGMKA": z.coerce.string().optional(),
  /**
  * EAHPLCJMPHD_PId - 
  *
  * 
  */
  "EAHPLCJMPHD": z.coerce.number().optional(),
  /**
  * LKDJHPLBKAI_GraffitiId - 
  *
  * 
  */
  "LKDJHPLBKAI": z.coerce.number().optional(),
  /**
  * MHPAFEEPBNJ - 
  *
  * 
  */
  "MHPAFEEPBNJ": z.coerce.number().optional(),
  /**
  * GGHHHIIENAF_DivaLId - 
  *
  * 
  */
  "GGHHHIIENAF": z.coerce.number().optional(),
  /**
  * NLPDDGADNFP_DivaRId - 
  *
  * 
  */
  "NLPDDGADNFP": z.coerce.number().optional(),
  /**
  * ILPJHHKLOEN_Situation - 
  *
  * 
  */
  "ILPJHHKLOEN": z.coerce.number().optional()
  });
export type ALLFFCNKFBGDbSchemaPartial = z.infer<typeof _ALLFFCNKFBGDbSchemaPartial>;
export const _BCKMELFCKKNDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_ALLFFCNKFBGDbSchemaPartial.optional()).optional()
  });
export type BCKMELFCKKNDbSchemaPartial = z.infer<typeof _BCKMELFCKKNDbSchemaPartial>;


export const tipsDbSchema = _BCKMELFCKKNDbSchema;
export const tipsDbSchemaPartial = _BCKMELFCKKNDbSchemaPartial;

export type TipsDbSchema = z.infer<typeof tipsDbSchema>;
export type TipsDbSchemaPartial = z.infer<typeof tipsDbSchemaPartial>;