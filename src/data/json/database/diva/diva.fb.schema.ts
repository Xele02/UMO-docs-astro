import { z } from "zod";

export const _HJJBMKIDKFGFbSchema = z.object({
        "KIJLMKMIBFL": z.array(z.coerce.number()),
"KDPKPOBKKMJ": z.coerce.number(),
"MHFDKEEEDEL": z.coerce.number(),
"FHLKEIBOFNN": z.coerce.number(),
"EGEFMJCLNDM": z.coerce.number(),
"IJMEOOJHNCG": z.coerce.number(),
"GKLHNNBMGKH": z.coerce.number()
      });
export type HJJBMKIDKFGFbSchema = z.infer<typeof _HJJBMKIDKFGFbSchema>;
export const _LPDFHGHGHPAFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"PKKHBFGMNGA": z.coerce.number(),
"IIDCFMHCPLJ": z.coerce.string(),
"CFLMCGOJJJD": z.coerce.number(),
"NNNDHIHBMFL": z.coerce.number(),
"GJEJFAJHBME": z.coerce.number(),
"OPDKCCDMPHA": z.coerce.number(),
"IALIGIAJJGP": z.coerce.number(),
"FKGLOPMFMCP": z.coerce.number(),
"FFBCKIHFJJJ": _HJJBMKIDKFGFbSchema,
"OFMGALJGDAO": z.coerce.number(),
"BEJCCAMIPNB": z.coerce.number(),
"LAIOEDGDIFO": z.coerce.number()
      });
export type LPDFHGHGHPAFbSchema = z.infer<typeof _LPDFHGHGHPAFbSchema>;
export const _OEMMCAHOCELFbSchema = z.object({
        "NCMGOKNHGNL": z.array(_LPDFHGHGHPAFbSchema)
      });
export type OEMMCAHOCELFbSchema = z.infer<typeof _OEMMCAHOCELFbSchema>;


export const _HJJBMKIDKFGFbSchemaPartial = z.object({
        "KIJLMKMIBFL": z.array(z.coerce.number().optional()).optional(),
"KDPKPOBKKMJ": z.coerce.number().optional(),
"MHFDKEEEDEL": z.coerce.number().optional(),
"FHLKEIBOFNN": z.coerce.number().optional(),
"EGEFMJCLNDM": z.coerce.number().optional(),
"IJMEOOJHNCG": z.coerce.number().optional(),
"GKLHNNBMGKH": z.coerce.number().optional()
      });
export type HJJBMKIDKFGFbSchemaPartial = z.infer<typeof _HJJBMKIDKFGFbSchemaPartial>;
export const _LPDFHGHGHPAFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"PKKHBFGMNGA": z.coerce.number().optional(),
"IIDCFMHCPLJ": z.coerce.string().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"NNNDHIHBMFL": z.coerce.number().optional(),
"GJEJFAJHBME": z.coerce.number().optional(),
"OPDKCCDMPHA": z.coerce.number().optional(),
"IALIGIAJJGP": z.coerce.number().optional(),
"FKGLOPMFMCP": z.coerce.number().optional(),
"FFBCKIHFJJJ": _HJJBMKIDKFGFbSchemaPartial.optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"BEJCCAMIPNB": z.coerce.number().optional(),
"LAIOEDGDIFO": z.coerce.number().optional()
      });
export type LPDFHGHGHPAFbSchemaPartial = z.infer<typeof _LPDFHGHGHPAFbSchemaPartial>;
export const _OEMMCAHOCELFbSchemaPartial = z.object({
        "NCMGOKNHGNL": z.array(_LPDFHGHGHPAFbSchemaPartial.optional()).optional()
      });
export type OEMMCAHOCELFbSchemaPartial = z.infer<typeof _OEMMCAHOCELFbSchemaPartial>;


export const divaFbSchema = _OEMMCAHOCELFbSchema;
export const divaFbSchemaPartial = _OEMMCAHOCELFbSchemaPartial;

export type DivaFbSchema = z.infer<typeof divaFbSchema>;
export type DivaFbSchemaPartial = z.infer<typeof divaFbSchemaPartial>;