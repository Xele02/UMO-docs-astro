import { z } from "zod";

export const _PEBFNABDJDIDbSchema = z.object({
  /**
  * OHJFBLFELNK_m_intParam - 
  *
  * List of integer settings of the game
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number()))
  });
export type PEBFNABDJDIDbSchema = z.infer<typeof _PEBFNABDJDIDbSchema>;


export const _PEBFNABDJDIDbSchemaPartial = z.object({
  /**
  * OHJFBLFELNK_m_intParam - 
  *
  * List of integer settings of the game
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())).optional()
  });
export type PEBFNABDJDIDbSchemaPartial = z.infer<typeof _PEBFNABDJDIDbSchemaPartial>;


export const systemDbSchema = _PEBFNABDJDIDbSchema;
export const systemDbSchemaPartial = _PEBFNABDJDIDbSchemaPartial;

export type SystemDbSchema = z.infer<typeof systemDbSchema>;
export type SystemDbSchemaPartial = z.infer<typeof systemDbSchemaPartial>;