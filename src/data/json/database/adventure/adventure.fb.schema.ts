import { z } from "zod";

export const _NGBNIMPLJEEFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"JCIIGMCDKAH": z.coerce.number()
      });
export type NGBNIMPLJEEFbSchema = z.infer<typeof _NGBNIMPLJEEFbSchema>;
export const _EADNHFHCKIAFbSchema = z.object({
        "EJNIGLEDAFJ": z.array(_NGBNIMPLJEEFbSchema)
      });
export type EADNHFHCKIAFbSchema = z.infer<typeof _EADNHFHCKIAFbSchema>;


export const _NGBNIMPLJEEFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"JCIIGMCDKAH": z.coerce.number().optional()
      });
export type NGBNIMPLJEEFbSchemaPartial = z.infer<typeof _NGBNIMPLJEEFbSchemaPartial>;
export const _EADNHFHCKIAFbSchemaPartial = z.object({
        "EJNIGLEDAFJ": z.array(_NGBNIMPLJEEFbSchemaPartial.optional()).optional()
      });
export type EADNHFHCKIAFbSchemaPartial = z.infer<typeof _EADNHFHCKIAFbSchemaPartial>;


export const adventureFbSchema = _EADNHFHCKIAFbSchema;
export const adventureFbSchemaPartial = _EADNHFHCKIAFbSchemaPartial;

export type AdventureFbSchema = z.infer<typeof adventureFbSchema>;
export type AdventureFbSchemaPartial = z.infer<typeof adventureFbSchemaPartial>;