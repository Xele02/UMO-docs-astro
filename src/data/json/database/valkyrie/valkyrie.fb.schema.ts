import { z } from "zod";

export const _ILOKJEKGMOBFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"GJEJFAJHBME": z.coerce.number(),
"KAOBJENOMHF": z.coerce.number(),
"DALJDMJEJGE": z.coerce.number(),
"JJPIKBCKLGF": z.coerce.number(),
"ENPKFDIPGPF": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"DLJEENDFNDB": z.array(z.coerce.number()),
"OFMGALJGDAO": z.coerce.number(),
"MPIHPCJAHGA": z.coerce.number(),
"GBJKMHDILHH": z.coerce.number()
      });
export type ILOKJEKGMOBFbSchema = z.infer<typeof _ILOKJEKGMOBFbSchema>;
export const _LDLCKBMOFJCFbSchema = z.object({
        "HLBFAIIOKBI": z.array(_ILOKJEKGMOBFbSchema)
      });
export type LDLCKBMOFJCFbSchema = z.infer<typeof _LDLCKBMOFJCFbSchema>;


export const _ILOKJEKGMOBFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"GJEJFAJHBME": z.coerce.number().optional(),
"KAOBJENOMHF": z.coerce.number().optional(),
"DALJDMJEJGE": z.coerce.number().optional(),
"JJPIKBCKLGF": z.coerce.number().optional(),
"ENPKFDIPGPF": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"DLJEENDFNDB": z.array(z.coerce.number().optional()).optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"MPIHPCJAHGA": z.coerce.number().optional(),
"GBJKMHDILHH": z.coerce.number().optional()
      });
export type ILOKJEKGMOBFbSchemaPartial = z.infer<typeof _ILOKJEKGMOBFbSchemaPartial>;
export const _LDLCKBMOFJCFbSchemaPartial = z.object({
        "HLBFAIIOKBI": z.array(_ILOKJEKGMOBFbSchemaPartial.optional()).optional()
      });
export type LDLCKBMOFJCFbSchemaPartial = z.infer<typeof _LDLCKBMOFJCFbSchemaPartial>;


export const valkyrieFbSchema = _LDLCKBMOFJCFbSchema;
export const valkyrieFbSchemaPartial = _LDLCKBMOFJCFbSchemaPartial;

export type ValkyrieFbSchema = z.infer<typeof valkyrieFbSchema>;
export type ValkyrieFbSchemaPartial = z.infer<typeof valkyrieFbSchemaPartial>;