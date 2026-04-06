import { z } from "zod";

export const _EIICDPMENEHFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number(),
"LPJPOOHJKAE": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number()
      });
export type EIICDPMENEHFbSchema = z.infer<typeof _EIICDPMENEHFbSchema>;
export const _GAPIOFFIFKNFbSchema = z.object({
        "KHFMFOFIFGG": z.array(_EIICDPMENEHFbSchema)
      });
export type GAPIOFFIFKNFbSchema = z.infer<typeof _GAPIOFFIFKNFbSchema>;


export const _EIICDPMENEHFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional(),
"LPJPOOHJKAE": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional()
      });
export type EIICDPMENEHFbSchemaPartial = z.infer<typeof _EIICDPMENEHFbSchemaPartial>;
export const _GAPIOFFIFKNFbSchemaPartial = z.object({
        "KHFMFOFIFGG": z.array(_EIICDPMENEHFbSchemaPartial.optional()).optional()
      });
export type GAPIOFFIFKNFbSchemaPartial = z.infer<typeof _GAPIOFFIFKNFbSchemaPartial>;


export const grow_itemFbSchema = _GAPIOFFIFKNFbSchema;
export const grow_itemFbSchemaPartial = _GAPIOFFIFKNFbSchemaPartial;

export type Grow_itemFbSchema = z.infer<typeof grow_itemFbSchema>;
export type Grow_itemFbSchemaPartial = z.infer<typeof grow_itemFbSchemaPartial>;