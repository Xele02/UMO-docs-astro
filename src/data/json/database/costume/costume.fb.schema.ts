import { z } from "zod";

export const _BPDPIFOLPDMFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"DDMBKEJNPJK": z.coerce.number(),
"JLBMBKHBKBG": z.coerce.number(),
"EHIBOEAILLI": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"OILFLMOBFJM": z.coerce.number(),
"KBGHNCHBLHN": z.coerce.number(),
"DAEBPADJEOK": z.coerce.number(),
"JMADKJNCBCO": z.coerce.number(),
"DIGHIPFGPAP": z.coerce.number(),
"GNPNCHPOGNL": z.coerce.number(),
"CODDJJEBDNG": z.coerce.number(),
"PGEKHEFEBOC": z.array(z.coerce.number()),
"IIFJDHKAMED": z.array(z.coerce.number()),
"FCDHEJINFPH": z.array(z.coerce.number()),
"MFKMAPAOPLN": z.coerce.number()
      });
export type BPDPIFOLPDMFbSchema = z.infer<typeof _BPDPIFOLPDMFbSchema>;
export const _HJIPOJKELHBFbSchema = z.object({
        "COPFAKAHEMN": z.coerce.number(),
"CEPFOAEFOEA": z.array(z.coerce.number())
      });
export type HJIPOJKELHBFbSchema = z.infer<typeof _HJIPOJKELHBFbSchema>;
export const _GJNHKIDNFJOFbSchema = z.object({
        "LLJMKBDBIGN": z.coerce.number(),
"CLFGGLFAJKH": z.array(z.coerce.number())
      });
export type GJNHKIDNFJOFbSchema = z.infer<typeof _GJNHKIDNFJOFbSchema>;
export const _POLDFBLCDFNFbSchema = z.object({
        "DNIDLBOLLGH": z.coerce.number(),
"KMKKKKNNFGB": z.array(z.coerce.number()),
"NDOLMCLBIBF": z.array(z.coerce.number())
      });
export type POLDFBLCDFNFbSchema = z.infer<typeof _POLDFBLCDFNFbSchema>;
export const _JMGNAIJPDBFFbSchema = z.object({
        "HDAGLLICBAO": z.coerce.number(),
"AJAPPNMNKJH": z.coerce.number()
      });
export type JMGNAIJPDBFFbSchema = z.infer<typeof _JMGNAIJPDBFFbSchema>;
export const _OGCAPIHPNLCFbSchema = z.object({
        "AMNNIENGDHI": z.array(_BPDPIFOLPDMFbSchema),
"OAHKOBDODPG": z.array(_HJIPOJKELHBFbSchema),
"PMHBCDENHAI": z.array(_GJNHKIDNFJOFbSchema),
"DABMEKCEBEP": z.array(_POLDFBLCDFNFbSchema),
"EPPNEJBPKMF": z.array(_JMGNAIJPDBFFbSchema)
      });
export type OGCAPIHPNLCFbSchema = z.infer<typeof _OGCAPIHPNLCFbSchema>;


export const _BPDPIFOLPDMFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"DDMBKEJNPJK": z.coerce.number().optional(),
"JLBMBKHBKBG": z.coerce.number().optional(),
"EHIBOEAILLI": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"OILFLMOBFJM": z.coerce.number().optional(),
"KBGHNCHBLHN": z.coerce.number().optional(),
"DAEBPADJEOK": z.coerce.number().optional(),
"JMADKJNCBCO": z.coerce.number().optional(),
"DIGHIPFGPAP": z.coerce.number().optional(),
"GNPNCHPOGNL": z.coerce.number().optional(),
"CODDJJEBDNG": z.coerce.number().optional(),
"PGEKHEFEBOC": z.array(z.coerce.number().optional()).optional(),
"IIFJDHKAMED": z.array(z.coerce.number().optional()).optional(),
"FCDHEJINFPH": z.array(z.coerce.number().optional()).optional(),
"MFKMAPAOPLN": z.coerce.number().optional()
      });
export type BPDPIFOLPDMFbSchemaPartial = z.infer<typeof _BPDPIFOLPDMFbSchemaPartial>;
export const _HJIPOJKELHBFbSchemaPartial = z.object({
        "COPFAKAHEMN": z.coerce.number().optional(),
"CEPFOAEFOEA": z.array(z.coerce.number().optional()).optional()
      });
export type HJIPOJKELHBFbSchemaPartial = z.infer<typeof _HJIPOJKELHBFbSchemaPartial>;
export const _GJNHKIDNFJOFbSchemaPartial = z.object({
        "LLJMKBDBIGN": z.coerce.number().optional(),
"CLFGGLFAJKH": z.array(z.coerce.number().optional()).optional()
      });
export type GJNHKIDNFJOFbSchemaPartial = z.infer<typeof _GJNHKIDNFJOFbSchemaPartial>;
export const _POLDFBLCDFNFbSchemaPartial = z.object({
        "DNIDLBOLLGH": z.coerce.number().optional(),
"KMKKKKNNFGB": z.array(z.coerce.number().optional()).optional(),
"NDOLMCLBIBF": z.array(z.coerce.number().optional()).optional()
      });
export type POLDFBLCDFNFbSchemaPartial = z.infer<typeof _POLDFBLCDFNFbSchemaPartial>;
export const _JMGNAIJPDBFFbSchemaPartial = z.object({
        "HDAGLLICBAO": z.coerce.number().optional(),
"AJAPPNMNKJH": z.coerce.number().optional()
      });
export type JMGNAIJPDBFFbSchemaPartial = z.infer<typeof _JMGNAIJPDBFFbSchemaPartial>;
export const _OGCAPIHPNLCFbSchemaPartial = z.object({
        "AMNNIENGDHI": z.array(_BPDPIFOLPDMFbSchemaPartial.optional()).optional(),
"OAHKOBDODPG": z.array(_HJIPOJKELHBFbSchemaPartial.optional()).optional(),
"PMHBCDENHAI": z.array(_GJNHKIDNFJOFbSchemaPartial.optional()).optional(),
"DABMEKCEBEP": z.array(_POLDFBLCDFNFbSchemaPartial.optional()).optional(),
"EPPNEJBPKMF": z.array(_JMGNAIJPDBFFbSchemaPartial.optional()).optional()
      });
export type OGCAPIHPNLCFbSchemaPartial = z.infer<typeof _OGCAPIHPNLCFbSchemaPartial>;


export const costumeFbSchema = _OGCAPIHPNLCFbSchema;
export const costumeFbSchemaPartial = _OGCAPIHPNLCFbSchemaPartial;

export type CostumeFbSchema = z.infer<typeof costumeFbSchema>;
export type CostumeFbSchemaPartial = z.infer<typeof costumeFbSchemaPartial>;