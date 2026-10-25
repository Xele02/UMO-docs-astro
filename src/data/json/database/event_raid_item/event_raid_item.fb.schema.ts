import { z } from "zod";

export const _FKEPLHAEEBKFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number(),
"KJFEBMBHKOC": z.coerce.number(),
"AEAKMMJLLDK": z.coerce.number(),
"GEJGMBBCFEE": z.coerce.number()
      });
export type FKEPLHAEEBKFbSchema = z.infer<typeof _FKEPLHAEEBKFbSchema>;
export const _AGKBCKADDKJFbSchema = z.object({
        "AGCMBBANHPN": z.array(_FKEPLHAEEBKFbSchema)
      });
export type AGKBCKADDKJFbSchema = z.infer<typeof _AGKBCKADDKJFbSchema>;


export const _FKEPLHAEEBKFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional(),
"KJFEBMBHKOC": z.coerce.number().optional(),
"AEAKMMJLLDK": z.coerce.number().optional(),
"GEJGMBBCFEE": z.coerce.number().optional()
      });
export type FKEPLHAEEBKFbSchemaPartial = z.infer<typeof _FKEPLHAEEBKFbSchemaPartial>;
export const _AGKBCKADDKJFbSchemaPartial = z.object({
        "AGCMBBANHPN": z.array(_FKEPLHAEEBKFbSchemaPartial.optional()).optional()
      });
export type AGKBCKADDKJFbSchemaPartial = z.infer<typeof _AGKBCKADDKJFbSchemaPartial>;


export const event_raid_itemFbSchema = _AGKBCKADDKJFbSchema;
export const event_raid_itemFbSchemaPartial = _AGKBCKADDKJFbSchemaPartial;

export type Event_raid_itemFbSchema = z.infer<typeof event_raid_itemFbSchema>;
export type Event_raid_itemFbSchemaPartial = z.infer<typeof event_raid_itemFbSchemaPartial>;