import { z } from "zod";

export const _JBAKGMLAGMJFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"KJFEBMBHKOC": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number()
      });
export type JBAKGMLAGMJFbSchema = z.infer<typeof _JBAKGMLAGMJFbSchema>;
export const _JPNGMOOGNIAFbSchema = z.object({
        "GHBONFLCMKC": z.array(_JBAKGMLAGMJFbSchema)
      });
export type JPNGMOOGNIAFbSchema = z.infer<typeof _JPNGMOOGNIAFbSchema>;


export const _JBAKGMLAGMJFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"KJFEBMBHKOC": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional()
      });
export type JBAKGMLAGMJFbSchemaPartial = z.infer<typeof _JBAKGMLAGMJFbSchemaPartial>;
export const _JPNGMOOGNIAFbSchemaPartial = z.object({
        "GHBONFLCMKC": z.array(_JBAKGMLAGMJFbSchemaPartial.optional()).optional()
      });
export type JPNGMOOGNIAFbSchemaPartial = z.infer<typeof _JPNGMOOGNIAFbSchemaPartial>;


export const present_itemFbSchema = _JPNGMOOGNIAFbSchema;
export const present_itemFbSchemaPartial = _JPNGMOOGNIAFbSchemaPartial;

export type Present_itemFbSchema = z.infer<typeof present_itemFbSchema>;
export type Present_itemFbSchemaPartial = z.infer<typeof present_itemFbSchemaPartial>;