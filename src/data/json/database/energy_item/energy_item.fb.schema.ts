import { z } from "zod";

export const _EFOIDPJOBDMFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"HBHEHJDPEBI": z.coerce.number(),
"KJFEBMBHKOC": z.coerce.number(),
"GEJGMBBCFEE": z.coerce.number(),
"AEAKMMJLLDK": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number()
      });
export type EFOIDPJOBDMFbSchema = z.infer<typeof _EFOIDPJOBDMFbSchema>;
export const _AMMFBOPDMFIFbSchema = z.object({
        "JIHMDOCLAPK": z.array(_EFOIDPJOBDMFbSchema)
      });
export type AMMFBOPDMFIFbSchema = z.infer<typeof _AMMFBOPDMFIFbSchema>;


export const _EFOIDPJOBDMFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"HBHEHJDPEBI": z.coerce.number().optional(),
"KJFEBMBHKOC": z.coerce.number().optional(),
"GEJGMBBCFEE": z.coerce.number().optional(),
"AEAKMMJLLDK": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional()
      });
export type EFOIDPJOBDMFbSchemaPartial = z.infer<typeof _EFOIDPJOBDMFbSchemaPartial>;
export const _AMMFBOPDMFIFbSchemaPartial = z.object({
        "JIHMDOCLAPK": z.array(_EFOIDPJOBDMFbSchemaPartial.optional()).optional()
      });
export type AMMFBOPDMFIFbSchemaPartial = z.infer<typeof _AMMFBOPDMFIFbSchemaPartial>;


export const energy_itemFbSchema = _AMMFBOPDMFIFbSchema;
export const energy_itemFbSchemaPartial = _AMMFBOPDMFIFbSchemaPartial;

export type Energy_itemFbSchema = z.infer<typeof energy_itemFbSchema>;
export type Energy_itemFbSchemaPartial = z.infer<typeof energy_itemFbSchemaPartial>;