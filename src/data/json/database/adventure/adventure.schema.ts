import { z } from "zod";

export const _NGDBKCKMDHEDbSchema = z.object({
  /**
  * BPNKGDGBBFG - 
  *
  * Adventure id
  */
  "BPNKGDGBBFG": z.coerce.number(),
  /**
  * KKPPFAHFOJI_FileId - 
  *
  * Id of the file to read for the adv setup (/adv/xxx.dat)
  */
  "KKPPFAHFOJI": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number()
  });
export type NGDBKCKMDHEDbSchema = z.infer<typeof _NGDBKCKMDHEDbSchema>;
export const _GPMHOAKFALEDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * List of the adventures
  */
  "CDENCMNHNGA": z.array(_NGDBKCKMDHEDbSchema)
  });
export type GPMHOAKFALEDbSchema = z.infer<typeof _GPMHOAKFALEDbSchema>;


export const _NGDBKCKMDHEDbSchemaPartial = z.object({
  /**
  * BPNKGDGBBFG - 
  *
  * Adventure id
  */
  "BPNKGDGBBFG": z.coerce.number().optional(),
  /**
  * KKPPFAHFOJI_FileId - 
  *
  * Id of the file to read for the adv setup (/adv/xxx.dat)
  */
  "KKPPFAHFOJI": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional()
  });
export type NGDBKCKMDHEDbSchemaPartial = z.infer<typeof _NGDBKCKMDHEDbSchemaPartial>;
export const _GPMHOAKFALEDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * List of the adventures
  */
  "CDENCMNHNGA": z.array(_NGDBKCKMDHEDbSchemaPartial.optional()).optional()
  });
export type GPMHOAKFALEDbSchemaPartial = z.infer<typeof _GPMHOAKFALEDbSchemaPartial>;


export const adventureDbSchema = _GPMHOAKFALEDbSchema;
export const adventureDbSchemaPartial = _GPMHOAKFALEDbSchemaPartial;

export type AdventureDbSchema = z.infer<typeof adventureDbSchema>;
export type AdventureDbSchemaPartial = z.infer<typeof adventureDbSchemaPartial>;