import { z } from "zod";

export const _GGCGMFLDFMAFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"IIDCFMHCPLJ": z.coerce.string(),
"IBDFJIDNDJH": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number()
      });
export type GGCGMFLDFMAFbSchema = z.infer<typeof _GGCGMFLDFMAFbSchema>;
export const _JHCHMCIFCNDFbSchema = z.object({
        "MFLNKKKEGJH": z.array(_GGCGMFLDFMAFbSchema)
      });
export type JHCHMCIFCNDFbSchema = z.infer<typeof _JHCHMCIFCNDFbSchema>;


export const _GGCGMFLDFMAFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"IIDCFMHCPLJ": z.coerce.string().optional(),
"IBDFJIDNDJH": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional()
      });
export type GGCGMFLDFMAFbSchemaPartial = z.infer<typeof _GGCGMFLDFMAFbSchemaPartial>;
export const _JHCHMCIFCNDFbSchemaPartial = z.object({
        "MFLNKKKEGJH": z.array(_GGCGMFLDFMAFbSchemaPartial.optional()).optional()
      });
export type JHCHMCIFCNDFbSchemaPartial = z.infer<typeof _JHCHMCIFCNDFbSchemaPartial>;


export const versionFbSchema = _JHCHMCIFCNDFbSchema;
export const versionFbSchemaPartial = _JHCHMCIFCNDFbSchemaPartial;

export type VersionFbSchema = z.infer<typeof versionFbSchema>;
export type VersionFbSchemaPartial = z.infer<typeof versionFbSchemaPartial>;