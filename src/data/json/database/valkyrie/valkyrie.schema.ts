import { z } from "zod";

export const _KJPIDJOMODADbSchema = z.object({
  /**
  * GPPEFLKGGGJ_ValkyrieId - 
  *
  * Valkyrie id
  */
  "GPPEFLKGGGJ": z.coerce.number(),
  /**
  * PFGJJLGLPAC_PilotId - 
  *
  * Pilot id
  */
  "PFGJJLGLPAC": z.coerce.number(),
  /**
  * DAJGPBLEEOB_ModelId - 
  *
  * Model id
  */
  "DAJGPBLEEOB": z.coerce.number(),
  /**
  * KINFGHHNFCF_Atk - 
  *
  * Battle attack stat
  */
  "KINFGHHNFCF": z.coerce.number(),
  /**
  * NONBCCLGBAO_hit - 
  *
  * Battle hit stat
  */
  "NONBCCLGBAO": z.coerce.number(),
  /**
  * BMIJDLBGFNP_skill - 
  *
  * Battle skill id
  */
  "BMIJDLBGFNP": z.coerce.number(),
  /**
  * MIHAHCEANII - 
  *
  * Version when enabled in deco room
  */
  "MIHAHCEANII": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * AIHCEGFANAM_SerieAttr - 
  *
  * Serie
  */
  "AIHCEGFANAM": z.coerce.number(),
  /**
  * CMAJHIMEIAC - 
  *
  * Bitfield for each enabled form
  */
  "CMAJHIMEIAC": z.coerce.number()
  });
export type KJPIDJOMODADbSchema = z.infer<typeof _KJPIDJOMODADbSchema>;
export const _JPIANKEOOMBDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_KJPIDJOMODADbSchema)
  });
export type JPIANKEOOMBDbSchema = z.infer<typeof _JPIANKEOOMBDbSchema>;


export const _KJPIDJOMODADbSchemaPartial = z.object({
  /**
  * GPPEFLKGGGJ_ValkyrieId - 
  *
  * Valkyrie id
  */
  "GPPEFLKGGGJ": z.coerce.number().optional(),
  /**
  * PFGJJLGLPAC_PilotId - 
  *
  * Pilot id
  */
  "PFGJJLGLPAC": z.coerce.number().optional(),
  /**
  * DAJGPBLEEOB_ModelId - 
  *
  * Model id
  */
  "DAJGPBLEEOB": z.coerce.number().optional(),
  /**
  * KINFGHHNFCF_Atk - 
  *
  * Battle attack stat
  */
  "KINFGHHNFCF": z.coerce.number().optional(),
  /**
  * NONBCCLGBAO_hit - 
  *
  * Battle hit stat
  */
  "NONBCCLGBAO": z.coerce.number().optional(),
  /**
  * BMIJDLBGFNP_skill - 
  *
  * Battle skill id
  */
  "BMIJDLBGFNP": z.coerce.number().optional(),
  /**
  * MIHAHCEANII - 
  *
  * Version when enabled in deco room
  */
  "MIHAHCEANII": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * AIHCEGFANAM_SerieAttr - 
  *
  * Serie
  */
  "AIHCEGFANAM": z.coerce.number().optional(),
  /**
  * CMAJHIMEIAC - 
  *
  * Bitfield for each enabled form
  */
  "CMAJHIMEIAC": z.coerce.number().optional()
  });
export type KJPIDJOMODADbSchemaPartial = z.infer<typeof _KJPIDJOMODADbSchemaPartial>;
export const _JPIANKEOOMBDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_KJPIDJOMODADbSchemaPartial.optional()).optional()
  });
export type JPIANKEOOMBDbSchemaPartial = z.infer<typeof _JPIANKEOOMBDbSchemaPartial>;


export const valkyrieDbSchema = _JPIANKEOOMBDbSchema;
export const valkyrieDbSchemaPartial = _JPIANKEOOMBDbSchemaPartial;

export type ValkyrieDbSchema = z.infer<typeof valkyrieDbSchema>;
export type ValkyrieDbSchemaPartial = z.infer<typeof valkyrieDbSchemaPartial>;