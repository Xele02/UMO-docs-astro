import { z } from "zod";

export const _EJAKHFONNGNDbSchema = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number(),
  /**
  * GJDNBENICPF_vcid - 
  *
  * 
  */
  "GJDNBENICPF": z.coerce.number(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number()
  });
export type EJAKHFONNGNDbSchema = z.infer<typeof _EJAKHFONNGNDbSchema>;
export const _PMDCIJMMNGKDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EJAKHFONNGNDbSchema),
  /**
  * DHIACJMOEBH_vcIdsList - 
  *
  * 
  */
  "DHIACJMOEBH": z.array(z.coerce.number())
  });
export type PMDCIJMMNGKDbSchema = z.infer<typeof _PMDCIJMMNGKDbSchema>;


export const _EJAKHFONNGNDbSchemaPartial = z.object({
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional(),
  /**
  * GJDNBENICPF_vcid - 
  *
  * 
  */
  "GJDNBENICPF": z.coerce.number().optional(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional(),
  /**
  * PLALNIIBLOF_en - 
  *
  * 
  */
  "PLALNIIBLOF": z.coerce.number().optional(),
  /**
  * DOOGFEGEKLG_max - 
  *
  * 
  */
  "DOOGFEGEKLG": z.coerce.number().optional()
  });
export type EJAKHFONNGNDbSchemaPartial = z.infer<typeof _EJAKHFONNGNDbSchemaPartial>;
export const _PMDCIJMMNGKDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EJAKHFONNGNDbSchemaPartial.optional()).optional(),
  /**
  * DHIACJMOEBH_vcIdsList - 
  *
  * 
  */
  "DHIACJMOEBH": z.array(z.coerce.number().optional()).optional()
  });
export type PMDCIJMMNGKDbSchemaPartial = z.infer<typeof _PMDCIJMMNGKDbSchemaPartial>;


export const gacha_ticketDbSchema = _PMDCIJMMNGKDbSchema;
export const gacha_ticketDbSchemaPartial = _PMDCIJMMNGKDbSchemaPartial;

export type Gacha_ticketDbSchema = z.infer<typeof gacha_ticketDbSchema>;
export type Gacha_ticketDbSchemaPartial = z.infer<typeof gacha_ticketDbSchemaPartial>;