import { z } from "zod";

export const _JJEDGMMFLNAFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"GKNBEHEMMFH": z.coerce.number(),
"MJOCIHPPKNO": z.coerce.number(),
"NJLJEKDBPCH": z.coerce.number(),
"MAOAGDBDBIB": z.coerce.number()
      });
export type JJEDGMMFLNAFbSchema = z.infer<typeof _JJEDGMMFLNAFbSchema>;
export const _CBMILEEGEPNFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"GKNBEHEMMFH": z.coerce.number(),
"DNMMADEPEKH": z.coerce.number(),
"CEPBOFBJBKB": z.coerce.number(),
"IHPEJOJEPFM": z.coerce.number(),
"BBDGLCFCBFL": z.coerce.number()
      });
export type CBMILEEGEPNFbSchema = z.infer<typeof _CBMILEEGEPNFbSchema>;
export const _HKILNANKLLBFbSchema = z.object({
        "JCEDIBCEFOJ": z.array(_JJEDGMMFLNAFbSchema),
"GFOJACKHEDC": z.array(_CBMILEEGEPNFbSchema)
      });
export type HKILNANKLLBFbSchema = z.infer<typeof _HKILNANKLLBFbSchema>;


export const _JJEDGMMFLNAFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"GKNBEHEMMFH": z.coerce.number().optional(),
"MJOCIHPPKNO": z.coerce.number().optional(),
"NJLJEKDBPCH": z.coerce.number().optional(),
"MAOAGDBDBIB": z.coerce.number().optional()
      });
export type JJEDGMMFLNAFbSchemaPartial = z.infer<typeof _JJEDGMMFLNAFbSchemaPartial>;
export const _CBMILEEGEPNFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"GKNBEHEMMFH": z.coerce.number().optional(),
"DNMMADEPEKH": z.coerce.number().optional(),
"CEPBOFBJBKB": z.coerce.number().optional(),
"IHPEJOJEPFM": z.coerce.number().optional(),
"BBDGLCFCBFL": z.coerce.number().optional()
      });
export type CBMILEEGEPNFbSchemaPartial = z.infer<typeof _CBMILEEGEPNFbSchemaPartial>;
export const _HKILNANKLLBFbSchemaPartial = z.object({
        "JCEDIBCEFOJ": z.array(_JJEDGMMFLNAFbSchemaPartial.optional()).optional(),
"GFOJACKHEDC": z.array(_CBMILEEGEPNFbSchemaPartial.optional()).optional()
      });
export type HKILNANKLLBFbSchemaPartial = z.infer<typeof _HKILNANKLLBFbSchemaPartial>;


export const event_storyFbSchema = _HKILNANKLLBFbSchema;
export const event_storyFbSchemaPartial = _HKILNANKLLBFbSchemaPartial;

export type Event_storyFbSchema = z.infer<typeof event_storyFbSchema>;
export type Event_storyFbSchemaPartial = z.infer<typeof event_storyFbSchemaPartial>;