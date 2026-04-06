import { z } from "zod";

export const _HGDLMDMAIHKFbSchema = z.object({
        "ODHNEFLOILP": z.coerce.number(),
"ECEFNALDNGJ": z.coerce.number(),
"DDCHBAJGIJL": z.coerce.number(),
"PCIIMOPFEMG": z.coerce.number(),
"GGKNGDGKMIJ": z.coerce.number(),
"ONCBLMJHMKB": z.coerce.number(),
"LGMELGKMCBL": z.array(z.coerce.number()),
"DGGPEONPMKA": z.coerce.number()
      });
export type HGDLMDMAIHKFbSchema = z.infer<typeof _HGDLMDMAIHKFbSchema>;
export const _BPAPHMKFBEFFbSchema = z.object({
        "BMBEAHIAGBH": z.coerce.string(),
"AGOIMGHMGOH": z.coerce.number()
      });
export type BPAPHMKFBEFFbSchema = z.infer<typeof _BPAPHMKFBEFFbSchema>;
export const _BOPCBNDDJHDFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"AGOIMGHMGOH": z.coerce.string(),
"JPLNJKHPFCI": z.coerce.number(),
"HFEOJGNPDHI": z.coerce.number(),
"EBONAKOCJCL": z.coerce.number(),
"PJKMNDDCKIJ": z.coerce.number(),
"EHIBOEAILLI": z.coerce.number(),
"HCMOJIDKHHA": z.coerce.number(),
"LFFMNLEJJMH": z.coerce.number()
      });
export type BOPCBNDDJHDFbSchema = z.infer<typeof _BOPCBNDDJHDFbSchema>;
export const _GFDPDCODNPAFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.string(),
"JEAFIKCAKGD": z.coerce.string()
      });
export type GFDPDCODNPAFbSchema = z.infer<typeof _GFDPDCODNPAFbSchema>;
export const _BKOCGOPJMPIFbSchema = z.object({
        "AGOIMGHMGOH": z.coerce.string(),
"KJFEBMBHKOC": z.coerce.number()
      });
export type BKOCGOPJMPIFbSchema = z.infer<typeof _BKOCGOPJMPIFbSchema>;
export const _EBMOMBAFGEBFbSchema = z.object({
        "AGOIMGHMGOH": z.coerce.string(),
"KJFEBMBHKOC": z.coerce.string()
      });
export type EBMOMBAFGEBFbSchema = z.infer<typeof _EBMOMBAFGEBFbSchema>;
export const _BKAHCKIDMFJFbSchema = z.object({
        "BPLBMCHILPG": z.coerce.string(),
"DNPMJEFJFCN": z.coerce.string(),
"NIBEHMBNEOM": z.coerce.number()
      });
export type BKAHCKIDMFJFbSchema = z.infer<typeof _BKAHCKIDMFJFbSchema>;
export const _DHFKAKFHFOLFbSchema = z.object({
        "EIOJCBPLGPB": _HGDLMDMAIHKFbSchema,
"ENOAIJNIMEC": z.array(_BPAPHMKFBEFFbSchema),
"EICOHLEBKLE": z.array(_BOPCBNDDJHDFbSchema),
"JDIKIHGCOLB": z.array(_GFDPDCODNPAFbSchema),
"NJJINHMIOHN": z.array(_BKOCGOPJMPIFbSchema),
"NPFBHGKLIOM": z.array(_EBMOMBAFGEBFbSchema),
"CBMKDHMLKGE": z.array(_BKAHCKIDMFJFbSchema)
      });
export type DHFKAKFHFOLFbSchema = z.infer<typeof _DHFKAKFHFOLFbSchema>;


export const _HGDLMDMAIHKFbSchemaPartial = z.object({
        "ODHNEFLOILP": z.coerce.number().optional(),
"ECEFNALDNGJ": z.coerce.number().optional(),
"DDCHBAJGIJL": z.coerce.number().optional(),
"PCIIMOPFEMG": z.coerce.number().optional(),
"GGKNGDGKMIJ": z.coerce.number().optional(),
"ONCBLMJHMKB": z.coerce.number().optional(),
"LGMELGKMCBL": z.array(z.coerce.number().optional()).optional(),
"DGGPEONPMKA": z.coerce.number().optional()
      });
export type HGDLMDMAIHKFbSchemaPartial = z.infer<typeof _HGDLMDMAIHKFbSchemaPartial>;
export const _BPAPHMKFBEFFbSchemaPartial = z.object({
        "BMBEAHIAGBH": z.coerce.string().optional(),
"AGOIMGHMGOH": z.coerce.number().optional()
      });
export type BPAPHMKFBEFFbSchemaPartial = z.infer<typeof _BPAPHMKFBEFFbSchemaPartial>;
export const _BOPCBNDDJHDFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"AGOIMGHMGOH": z.coerce.string().optional(),
"JPLNJKHPFCI": z.coerce.number().optional(),
"HFEOJGNPDHI": z.coerce.number().optional(),
"EBONAKOCJCL": z.coerce.number().optional(),
"PJKMNDDCKIJ": z.coerce.number().optional(),
"EHIBOEAILLI": z.coerce.number().optional(),
"HCMOJIDKHHA": z.coerce.number().optional(),
"LFFMNLEJJMH": z.coerce.number().optional()
      });
export type BOPCBNDDJHDFbSchemaPartial = z.infer<typeof _BOPCBNDDJHDFbSchemaPartial>;
export const _GFDPDCODNPAFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.string().optional(),
"JEAFIKCAKGD": z.coerce.string().optional()
      });
export type GFDPDCODNPAFbSchemaPartial = z.infer<typeof _GFDPDCODNPAFbSchemaPartial>;
export const _BKOCGOPJMPIFbSchemaPartial = z.object({
        "AGOIMGHMGOH": z.coerce.string().optional(),
"KJFEBMBHKOC": z.coerce.number().optional()
      });
export type BKOCGOPJMPIFbSchemaPartial = z.infer<typeof _BKOCGOPJMPIFbSchemaPartial>;
export const _EBMOMBAFGEBFbSchemaPartial = z.object({
        "AGOIMGHMGOH": z.coerce.string().optional(),
"KJFEBMBHKOC": z.coerce.string().optional()
      });
export type EBMOMBAFGEBFbSchemaPartial = z.infer<typeof _EBMOMBAFGEBFbSchemaPartial>;
export const _BKAHCKIDMFJFbSchemaPartial = z.object({
        "BPLBMCHILPG": z.coerce.string().optional(),
"DNPMJEFJFCN": z.coerce.string().optional(),
"NIBEHMBNEOM": z.coerce.number().optional()
      });
export type BKAHCKIDMFJFbSchemaPartial = z.infer<typeof _BKAHCKIDMFJFbSchemaPartial>;
export const _DHFKAKFHFOLFbSchemaPartial = z.object({
        "EIOJCBPLGPB": _HGDLMDMAIHKFbSchemaPartial.optional(),
"ENOAIJNIMEC": z.array(_BPAPHMKFBEFFbSchemaPartial.optional()).optional(),
"EICOHLEBKLE": z.array(_BOPCBNDDJHDFbSchemaPartial.optional()).optional(),
"JDIKIHGCOLB": z.array(_GFDPDCODNPAFbSchemaPartial.optional()).optional(),
"NJJINHMIOHN": z.array(_BKOCGOPJMPIFbSchemaPartial.optional()).optional(),
"NPFBHGKLIOM": z.array(_EBMOMBAFGEBFbSchemaPartial.optional()).optional(),
"CBMKDHMLKGE": z.array(_BKAHCKIDMFJFbSchemaPartial.optional()).optional()
      });
export type DHFKAKFHFOLFbSchemaPartial = z.infer<typeof _DHFKAKFHFOLFbSchemaPartial>;


export const systemFbSchema = _DHFKAKFHFOLFbSchema;
export const systemFbSchemaPartial = _DHFKAKFHFOLFbSchemaPartial;

export type SystemFbSchema = z.infer<typeof systemFbSchema>;
export type SystemFbSchemaPartial = z.infer<typeof systemFbSchemaPartial>;