import { z } from "zod";

export const _HHBIKNLNLDFFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"AJBEKGHBAJO": z.coerce.number(),
"ALIHKGHHPMG": z.coerce.number(),
"FCEKAHGHJHF": z.coerce.number(),
"BLJLFEDLAME": z.coerce.number(),
"IAHNDJDBCAJ": z.coerce.string(),
"AFJJKGBHFJP": z.coerce.string(),
"LNCMMHCDOJE": z.coerce.number(),
"CNEMDDAGABM": z.coerce.number(),
"NOGLKHEHLFA": z.coerce.number(),
"CLKFDBKPOPL": z.array(z.coerce.number()),
"CPILHHGBKIH": z.coerce.number(),
"OPBFBAKKDCI": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number()
      });
export type HHBIKNLNLDFFbSchema = z.infer<typeof _HHBIKNLNLDFFbSchema>;
export const _BGECCLJCLIDFbSchema = z.object({
        "GLOAIMAJLCM": z.array(_HHBIKNLNLDFFbSchema)
      });
export type BGECCLJCLIDFbSchema = z.infer<typeof _BGECCLJCLIDFbSchema>;


export const _HHBIKNLNLDFFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"AJBEKGHBAJO": z.coerce.number().optional(),
"ALIHKGHHPMG": z.coerce.number().optional(),
"FCEKAHGHJHF": z.coerce.number().optional(),
"BLJLFEDLAME": z.coerce.number().optional(),
"IAHNDJDBCAJ": z.coerce.string().optional(),
"AFJJKGBHFJP": z.coerce.string().optional(),
"LNCMMHCDOJE": z.coerce.number().optional(),
"CNEMDDAGABM": z.coerce.number().optional(),
"NOGLKHEHLFA": z.coerce.number().optional(),
"CLKFDBKPOPL": z.array(z.coerce.number().optional()).optional(),
"CPILHHGBKIH": z.coerce.number().optional(),
"OPBFBAKKDCI": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional()
      });
export type HHBIKNLNLDFFbSchemaPartial = z.infer<typeof _HHBIKNLNLDFFbSchemaPartial>;
export const _BGECCLJCLIDFbSchemaPartial = z.object({
        "GLOAIMAJLCM": z.array(_HHBIKNLNLDFFbSchemaPartial.optional()).optional()
      });
export type BGECCLJCLIDFbSchemaPartial = z.infer<typeof _BGECCLJCLIDFbSchemaPartial>;


export const tipsFbSchema = _BGECCLJCLIDFbSchema;
export const tipsFbSchemaPartial = _BGECCLJCLIDFbSchemaPartial;

export type TipsFbSchema = z.infer<typeof tipsFbSchema>;
export type TipsFbSchemaPartial = z.infer<typeof tipsFbSchemaPartial>;