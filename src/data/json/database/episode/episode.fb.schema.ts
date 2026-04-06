import { z } from "zod";

export const _ODDOBDBBJABFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"FAOBJKICMBB": z.array(z.coerce.number()),
"MJOCIHPPKNO": z.coerce.number(),
"AEAKMMJLLDK": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number()
      });
export type ODDOBDBBJABFbSchema = z.infer<typeof _ODDOBDBBJABFbSchema>;
export const _DNHKFIKECGDFbSchema = z.object({
        "MJOCIHPPKNO": z.coerce.number(),
"HFOJCEBNHCI": z.array(z.coerce.number())
      });
export type DNHKFIKECGDFbSchema = z.infer<typeof _DNHKFIKECGDFbSchema>;
export const _PCDBMJGPDFNFbSchema = z.object({
        "LNHODOPAJIL": z.coerce.number(),
"LHMHAFHMNFF": z.coerce.number(),
"CLEEFGNMCEL": z.coerce.number(),
"CIJLLHJEANC": z.coerce.number()
      });
export type PCDBMJGPDFNFbSchema = z.infer<typeof _PCDBMJGPDFNFbSchema>;
export const _KFHCGBOADLEFbSchema = z.object({
        "BHHFEPOGOIG": z.array(_ODDOBDBBJABFbSchema),
"CMAPNGGMDOI": z.array(_DNHKFIKECGDFbSchema),
"ILBKJACHOHM": z.array(_PCDBMJGPDFNFbSchema)
      });
export type KFHCGBOADLEFbSchema = z.infer<typeof _KFHCGBOADLEFbSchema>;


export const _ODDOBDBBJABFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"FAOBJKICMBB": z.array(z.coerce.number().optional()).optional(),
"MJOCIHPPKNO": z.coerce.number().optional(),
"AEAKMMJLLDK": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional()
      });
export type ODDOBDBBJABFbSchemaPartial = z.infer<typeof _ODDOBDBBJABFbSchemaPartial>;
export const _DNHKFIKECGDFbSchemaPartial = z.object({
        "MJOCIHPPKNO": z.coerce.number().optional(),
"HFOJCEBNHCI": z.array(z.coerce.number().optional()).optional()
      });
export type DNHKFIKECGDFbSchemaPartial = z.infer<typeof _DNHKFIKECGDFbSchemaPartial>;
export const _PCDBMJGPDFNFbSchemaPartial = z.object({
        "LNHODOPAJIL": z.coerce.number().optional(),
"LHMHAFHMNFF": z.coerce.number().optional(),
"CLEEFGNMCEL": z.coerce.number().optional(),
"CIJLLHJEANC": z.coerce.number().optional()
      });
export type PCDBMJGPDFNFbSchemaPartial = z.infer<typeof _PCDBMJGPDFNFbSchemaPartial>;
export const _KFHCGBOADLEFbSchemaPartial = z.object({
        "BHHFEPOGOIG": z.array(_ODDOBDBBJABFbSchemaPartial.optional()).optional(),
"CMAPNGGMDOI": z.array(_DNHKFIKECGDFbSchemaPartial.optional()).optional(),
"ILBKJACHOHM": z.array(_PCDBMJGPDFNFbSchemaPartial.optional()).optional()
      });
export type KFHCGBOADLEFbSchemaPartial = z.infer<typeof _KFHCGBOADLEFbSchemaPartial>;


export const episodeFbSchema = _KFHCGBOADLEFbSchema;
export const episodeFbSchemaPartial = _KFHCGBOADLEFbSchemaPartial;

export type EpisodeFbSchema = z.infer<typeof episodeFbSchema>;
export type EpisodeFbSchemaPartial = z.infer<typeof episodeFbSchemaPartial>;