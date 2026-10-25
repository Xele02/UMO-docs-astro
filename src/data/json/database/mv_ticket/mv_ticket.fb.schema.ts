import { z } from "zod";

export const _KCMKJOCLIMDFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"KJFEBMBHKOC": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number()
      });
export type KCMKJOCLIMDFbSchema = z.infer<typeof _KCMKJOCLIMDFbSchema>;
export const _MHNDFPBJOGKFbSchema = z.object({
        "NPHHBNJPNIL": z.array(_KCMKJOCLIMDFbSchema)
      });
export type MHNDFPBJOGKFbSchema = z.infer<typeof _MHNDFPBJOGKFbSchema>;


export const _KCMKJOCLIMDFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"KJFEBMBHKOC": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional()
      });
export type KCMKJOCLIMDFbSchemaPartial = z.infer<typeof _KCMKJOCLIMDFbSchemaPartial>;
export const _MHNDFPBJOGKFbSchemaPartial = z.object({
        "NPHHBNJPNIL": z.array(_KCMKJOCLIMDFbSchemaPartial.optional()).optional()
      });
export type MHNDFPBJOGKFbSchemaPartial = z.infer<typeof _MHNDFPBJOGKFbSchemaPartial>;


export const mv_ticketFbSchema = _MHNDFPBJOGKFbSchema;
export const mv_ticketFbSchemaPartial = _MHNDFPBJOGKFbSchemaPartial;

export type Mv_ticketFbSchema = z.infer<typeof mv_ticketFbSchema>;
export type Mv_ticketFbSchemaPartial = z.infer<typeof mv_ticketFbSchemaPartial>;