import { z } from "zod";

export const _OCJCBHOBGJJFbSchema = z.object({
        "OCCGFNHHECN": z.coerce.number(),
"IIDCFMHCPLJ": z.coerce.string(),
"LPJPOOHJKAE": z.coerce.number(),
"FKLNFLAFBDH": z.coerce.number(),
"BLJLFEDLAME": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"KKJFKKJHCAI": z.coerce.number()
      });
export type OCJCBHOBGJJFbSchema = z.infer<typeof _OCJCBHOBGJJFbSchema>;
export const _JCPFGFKDDJPFbSchema = z.object({
        "NCIKNCJLFBI": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"BBPHAPFBFHK": z.coerce.number(),
"OCCGFNHHECN": z.coerce.number(),
"JKAAFPNGHGN": z.coerce.number(),
"MCJNHPMBPIJ": z.coerce.number(),
"MGJKFKDICGC": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number()
      });
export type JCPFGFKDDJPFbSchema = z.infer<typeof _JCPFGFKDDJPFbSchema>;
export const _AHKFABMCFNGFbSchema = z.object({
        "HOENDPOGFIO": z.coerce.number(),
"IIDCFMHCPLJ": z.coerce.string(),
"JFJLBDICHHJ": z.coerce.string(),
"BLJLFEDLAME": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"BPOKEPDFBCO": z.coerce.number(),
"LMLNKHMPOIG": z.coerce.number()
      });
export type AHKFABMCFNGFbSchema = z.infer<typeof _AHKFABMCFNGFbSchema>;
export const _NCHJODAGBPKFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"DMJIIMKLBAL": z.coerce.number()
      });
export type NCHJODAGBPKFbSchema = z.infer<typeof _NCHJODAGBPKFbSchema>;
export const _DEMFEEEPCCOFbSchema = z.object({
        "ADNNNAFIBLD": z.array(_OCJCBHOBGJJFbSchema),
"NEPBOHLLOGM": z.array(_JCPFGFKDDJPFbSchema),
"MMKDCMGIEKM": z.array(_AHKFABMCFNGFbSchema),
"OANLFAKIJOF": z.array(_NCHJODAGBPKFbSchema)
      });
export type DEMFEEEPCCOFbSchema = z.infer<typeof _DEMFEEEPCCOFbSchema>;


export const _OCJCBHOBGJJFbSchemaPartial = z.object({
        "OCCGFNHHECN": z.coerce.number().optional(),
"IIDCFMHCPLJ": z.coerce.string().optional(),
"LPJPOOHJKAE": z.coerce.number().optional(),
"FKLNFLAFBDH": z.coerce.number().optional(),
"BLJLFEDLAME": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"KKJFKKJHCAI": z.coerce.number().optional()
      });
export type OCJCBHOBGJJFbSchemaPartial = z.infer<typeof _OCJCBHOBGJJFbSchemaPartial>;
export const _JCPFGFKDDJPFbSchemaPartial = z.object({
        "NCIKNCJLFBI": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"BBPHAPFBFHK": z.coerce.number().optional(),
"OCCGFNHHECN": z.coerce.number().optional(),
"JKAAFPNGHGN": z.coerce.number().optional(),
"MCJNHPMBPIJ": z.coerce.number().optional(),
"MGJKFKDICGC": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional()
      });
export type JCPFGFKDDJPFbSchemaPartial = z.infer<typeof _JCPFGFKDDJPFbSchemaPartial>;
export const _AHKFABMCFNGFbSchemaPartial = z.object({
        "HOENDPOGFIO": z.coerce.number().optional(),
"IIDCFMHCPLJ": z.coerce.string().optional(),
"JFJLBDICHHJ": z.coerce.string().optional(),
"BLJLFEDLAME": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"BPOKEPDFBCO": z.coerce.number().optional(),
"LMLNKHMPOIG": z.coerce.number().optional()
      });
export type AHKFABMCFNGFbSchemaPartial = z.infer<typeof _AHKFABMCFNGFbSchemaPartial>;
export const _NCHJODAGBPKFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"DMJIIMKLBAL": z.coerce.number().optional()
      });
export type NCHJODAGBPKFbSchemaPartial = z.infer<typeof _NCHJODAGBPKFbSchemaPartial>;
export const _DEMFEEEPCCOFbSchemaPartial = z.object({
        "ADNNNAFIBLD": z.array(_OCJCBHOBGJJFbSchemaPartial.optional()).optional(),
"NEPBOHLLOGM": z.array(_JCPFGFKDDJPFbSchemaPartial.optional()).optional(),
"MMKDCMGIEKM": z.array(_AHKFABMCFNGFbSchemaPartial.optional()).optional(),
"OANLFAKIJOF": z.array(_NCHJODAGBPKFbSchemaPartial.optional()).optional()
      });
export type DEMFEEEPCCOFbSchemaPartial = z.infer<typeof _DEMFEEEPCCOFbSchemaPartial>;


export const snsFbSchema = _DEMFEEEPCCOFbSchema;
export const snsFbSchemaPartial = _DEMFEEEPCCOFbSchemaPartial;

export type SnsFbSchema = z.infer<typeof snsFbSchema>;
export type SnsFbSchemaPartial = z.infer<typeof snsFbSchemaPartial>;