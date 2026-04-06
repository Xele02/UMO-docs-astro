import { z } from "zod";

export const _CueSheetDataDbSchema = z.object({
  /**
  * no - 
  *
  * 
  */
  "no": z.coerce.number(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number(),
  /**
  * markerNo - 
  *
  * 
  */
  "markerNo": z.coerce.number(),
  /**
  * cueSheetId - 
  *
  * 
  */
  "cueSheetId": z.coerce.string(),
  /**
  * soundStart - 
  *
  * 
  */
  "soundStart": z.coerce.number(),
  /**
  * soundEnd - 
  *
  * 
  */
  "soundEnd": z.coerce.number()
  });
export type CueSheetDataDbSchema = z.infer<typeof _CueSheetDataDbSchema>;
export const _DataDbSchema = z.object({
  /**
  * no - 
  *
  * 
  */
  "no": z.coerce.number(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number(),
  /**
  * markerId - 
  *
  * 
  */
  "markerId": z.coerce.string(),
  /**
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string(),
  /**
  * pattern - 
  *
  * 
  */
  "pattern": z.coerce.string(),
  /**
  * divaId - 
  *
  * 
  */
  "divaId": z.coerce.number(),
  /**
  * costumeId - 
  *
  * 
  */
  "costumeId": z.coerce.number(),
  /**
  * position - 
  *
  * 
  */
  "position": z.coerce.string(),
  /**
  * rotation - 
  *
  * 
  */
  "rotation": z.coerce.string(),
  /**
  * imageWidth - 
  *
  * 
  */
  "imageWidth": z.coerce.number(),
  /**
  * divaHeight - 
  *
  * 
  */
  "divaHeight": z.coerce.number(),
  /**
  * stampId - 
  *
  * 
  */
  "stampId": z.coerce.number(),
  /**
  * angleLimit - 
  *
  * 
  */
  "angleLimit": z.coerce.number(),
  /**
  * markerStart - 
  *
  * 
  */
  "markerStart": z.coerce.number(),
  /**
  * markerEnd - 
  *
  * 
  */
  "markerEnd": z.coerce.number(),
  /**
  * emblemId - 
  *
  * 
  */
  "emblemId": z.coerce.number(),
  /**
  * trackingType - 
  *
  * 
  */
  "trackingType": z.coerce.number(),
  /**
  * motionId - 
  *
  * 
  */
  "motionId": z.coerce.string(),
  /**
  * cueSheetList - 
  *
  * 
  */
  "cueSheetList": z.array(_CueSheetDataDbSchema)
  });
export type DataDbSchema = z.infer<typeof _DataDbSchema>;
export const _ARMarkerMasterDataDbSchema = z.object({
  /**
  * m_markerList - 
  *
  * 
  */
  "m_markerList": z.array(_DataDbSchema)
  });
export type ARMarkerMasterDataDbSchema = z.infer<typeof _ARMarkerMasterDataDbSchema>;


export const _CueSheetDataDbSchemaPartial = z.object({
  /**
  * no - 
  *
  * 
  */
  "no": z.coerce.number().optional(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number().optional(),
  /**
  * markerNo - 
  *
  * 
  */
  "markerNo": z.coerce.number().optional(),
  /**
  * cueSheetId - 
  *
  * 
  */
  "cueSheetId": z.coerce.string().optional(),
  /**
  * soundStart - 
  *
  * 
  */
  "soundStart": z.coerce.number().optional(),
  /**
  * soundEnd - 
  *
  * 
  */
  "soundEnd": z.coerce.number().optional()
  });
export type CueSheetDataDbSchemaPartial = z.infer<typeof _CueSheetDataDbSchemaPartial>;
export const _DataDbSchemaPartial = z.object({
  /**
  * no - 
  *
  * 
  */
  "no": z.coerce.number().optional(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number().optional(),
  /**
  * markerId - 
  *
  * 
  */
  "markerId": z.coerce.string().optional(),
  /**
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string().optional(),
  /**
  * pattern - 
  *
  * 
  */
  "pattern": z.coerce.string().optional(),
  /**
  * divaId - 
  *
  * 
  */
  "divaId": z.coerce.number().optional(),
  /**
  * costumeId - 
  *
  * 
  */
  "costumeId": z.coerce.number().optional(),
  /**
  * position - 
  *
  * 
  */
  "position": z.coerce.string().optional(),
  /**
  * rotation - 
  *
  * 
  */
  "rotation": z.coerce.string().optional(),
  /**
  * imageWidth - 
  *
  * 
  */
  "imageWidth": z.coerce.number().optional(),
  /**
  * divaHeight - 
  *
  * 
  */
  "divaHeight": z.coerce.number().optional(),
  /**
  * stampId - 
  *
  * 
  */
  "stampId": z.coerce.number().optional(),
  /**
  * angleLimit - 
  *
  * 
  */
  "angleLimit": z.coerce.number().optional(),
  /**
  * markerStart - 
  *
  * 
  */
  "markerStart": z.coerce.number().optional(),
  /**
  * markerEnd - 
  *
  * 
  */
  "markerEnd": z.coerce.number().optional(),
  /**
  * emblemId - 
  *
  * 
  */
  "emblemId": z.coerce.number().optional(),
  /**
  * trackingType - 
  *
  * 
  */
  "trackingType": z.coerce.number().optional(),
  /**
  * motionId - 
  *
  * 
  */
  "motionId": z.coerce.string().optional(),
  /**
  * cueSheetList - 
  *
  * 
  */
  "cueSheetList": z.array(_CueSheetDataDbSchemaPartial.optional()).optional()
  });
export type DataDbSchemaPartial = z.infer<typeof _DataDbSchemaPartial>;
export const _ARMarkerMasterDataDbSchemaPartial = z.object({
  /**
  * m_markerList - 
  *
  * 
  */
  "m_markerList": z.array(_DataDbSchemaPartial.optional()).optional()
  });
export type ARMarkerMasterDataDbSchemaPartial = z.infer<typeof _ARMarkerMasterDataDbSchemaPartial>;


export const ar_markerDbSchema = _ARMarkerMasterDataDbSchema;
export const ar_markerDbSchemaPartial = _ARMarkerMasterDataDbSchemaPartial;

export type Ar_markerDbSchema = z.infer<typeof ar_markerDbSchema>;
export type Ar_markerDbSchemaPartial = z.infer<typeof ar_markerDbSchemaPartial>;