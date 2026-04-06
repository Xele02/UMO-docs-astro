import { z } from "zod";

export const _CampaignDbSchema = z.object({
  /**
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string(),
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number(),
  /**
  * bannerId - 
  *
  * 
  */
  "bannerId": z.coerce.number(),
  /**
  * imageCount - 
  *
  * 
  */
  "imageCount": z.coerce.number()
  });
export type CampaignDbSchema = z.infer<typeof _CampaignDbSchema>;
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
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string(),
  /**
  * eventName - 
  *
  * 
  */
  "eventName": z.coerce.string(),
  /**
  * snsTemplateTable - 
  *
  * 
  */
  "snsTemplateTable": z.array(z.coerce.string()),
  /**
  * campaign - 
  *
  * 
  */
  "campaign": _CampaignDbSchema
  });
export type DataDbSchema = z.infer<typeof _DataDbSchema>;
export const _Chenge_bgDbSchema = z.object({
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number(),
  /**
  * bgId - 
  *
  * 
  */
  "bgId": z.coerce.number()
  });
export type Chenge_bgDbSchema = z.infer<typeof _Chenge_bgDbSchema>;
export const _EventTimeDbSchema = z.object({
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number()
  });
export type EventTimeDbSchema = z.infer<typeof _EventTimeDbSchema>;
export const _AREventMasterDataDbSchema = z.object({
  /**
  * m_stringParam - 
  *
  * 
  */
  "m_stringParam": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.string())),
  /**
  * m_intParam - 
  *
  * 
  */
  "m_intParam": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())),
  /**
  * m_eventList - 
  *
  * 
  */
  "m_eventList": z.array(_DataDbSchema),
  /**
  * m_chengeBg - 
  *
  * 
  */
  "m_chengeBg": z.array(_Chenge_bgDbSchema),
  /**
  * m_eventTime - 
  *
  * 
  */
  "m_eventTime": z.array(_EventTimeDbSchema)
  });
export type AREventMasterDataDbSchema = z.infer<typeof _AREventMasterDataDbSchema>;


export const _CampaignDbSchemaPartial = z.object({
  /**
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string().optional(),
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number().optional(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number().optional(),
  /**
  * bannerId - 
  *
  * 
  */
  "bannerId": z.coerce.number().optional(),
  /**
  * imageCount - 
  *
  * 
  */
  "imageCount": z.coerce.number().optional()
  });
export type CampaignDbSchemaPartial = z.infer<typeof _CampaignDbSchemaPartial>;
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
  * eventId - 
  *
  * 
  */
  "eventId": z.coerce.string().optional(),
  /**
  * eventName - 
  *
  * 
  */
  "eventName": z.coerce.string().optional(),
  /**
  * snsTemplateTable - 
  *
  * 
  */
  "snsTemplateTable": z.array(z.coerce.string().optional()).optional(),
  /**
  * campaign - 
  *
  * 
  */
  "campaign": _CampaignDbSchemaPartial.optional()
  });
export type DataDbSchemaPartial = z.infer<typeof _DataDbSchemaPartial>;
export const _Chenge_bgDbSchemaPartial = z.object({
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number().optional(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number().optional(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number().optional(),
  /**
  * bgId - 
  *
  * 
  */
  "bgId": z.coerce.number().optional()
  });
export type Chenge_bgDbSchemaPartial = z.infer<typeof _Chenge_bgDbSchemaPartial>;
export const _EventTimeDbSchemaPartial = z.object({
  /**
  * startTime - 
  *
  * 
  */
  "startTime": z.coerce.number().optional(),
  /**
  * endTime - 
  *
  * 
  */
  "endTime": z.coerce.number().optional(),
  /**
  * enable - 
  *
  * 
  */
  "enable": z.coerce.number().optional()
  });
export type EventTimeDbSchemaPartial = z.infer<typeof _EventTimeDbSchemaPartial>;
export const _AREventMasterDataDbSchemaPartial = z.object({
  /**
  * m_stringParam - 
  *
  * 
  */
  "m_stringParam": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.string())).optional(),
  /**
  * m_intParam - 
  *
  * 
  */
  "m_intParam": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())).optional(),
  /**
  * m_eventList - 
  *
  * 
  */
  "m_eventList": z.array(_DataDbSchemaPartial.optional()).optional(),
  /**
  * m_chengeBg - 
  *
  * 
  */
  "m_chengeBg": z.array(_Chenge_bgDbSchemaPartial.optional()).optional(),
  /**
  * m_eventTime - 
  *
  * 
  */
  "m_eventTime": z.array(_EventTimeDbSchemaPartial.optional()).optional()
  });
export type AREventMasterDataDbSchemaPartial = z.infer<typeof _AREventMasterDataDbSchemaPartial>;


export const ar_eventDbSchema = _AREventMasterDataDbSchema;
export const ar_eventDbSchemaPartial = _AREventMasterDataDbSchemaPartial;

export type Ar_eventDbSchema = z.infer<typeof ar_eventDbSchema>;
export type Ar_eventDbSchemaPartial = z.infer<typeof ar_eventDbSchemaPartial>;