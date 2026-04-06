import { z } from "zod";

export const _GLMHPNJHOIKFbSchema = z.object({
        "BBPHAPFBFHK": z.coerce.number(),
"ODBPKGJPLMD": z.coerce.number(),
"GJEJFAJHBME": z.coerce.number(),
"OPEDKFOOFMO": z.coerce.number(),
"DGPJIDBAOLO": z.coerce.number(),
"MHFDKEEEDEL": z.coerce.number(),
"FHLKEIBOFNN": z.coerce.number(),
"EGEFMJCLNDM": z.coerce.number(),
"KDPKPOBKKMJ": z.coerce.number(),
"GKLHNNBMGKH": z.coerce.number(),
"NAGPKLGDNDA": z.coerce.number(),
"DMOFFJMMAFH": z.coerce.number(),
"LDLOHEJKEKH": z.coerce.number(),
"BEDPEDGJEBE": z.coerce.number(),
"BNDEBMLCMNB": z.coerce.number(),
"IHACPFEKKHJ": z.coerce.number(),
"CFLMCGOJJJD": z.coerce.number(),
"DDMBKEJNPJK": z.coerce.number(),
"BJNPAEKAFND": z.coerce.number(),
"ONBMIJLCFBD": z.coerce.number(),
"BIKHPIFLIPL": z.coerce.number(),
"BIHCGDIPDHM": z.coerce.number(),
"DPLDPCPHPGK": z.coerce.number(),
"PEFIAHNGPDI": z.coerce.number(),
"PJLBCLAAJEA": z.coerce.number(),
"IJMEOOJHNCG": z.coerce.number(),
"NBECKADKFAL": z.coerce.number(),
"LDFCDBOALOL": z.coerce.number(),
"KKJFKKJHCAI": z.coerce.number(),
"HIIOMBJHLJO": z.coerce.number(),
"MDECMDGBNEE": z.coerce.number(),
"OFMGALJGDAO": z.coerce.number(),
"JMNNJABAGLE": z.coerce.number(),
"IPOAPJMECLN": z.coerce.number(),
"NACDNMJHPOI": z.coerce.number(),
"KOLACJIMMPA": z.coerce.number(),
"KPIGACCFPFE": z.coerce.number(),
"DACNLPDCJGB": z.coerce.number(),
"NLAHBMFCPMP": z.coerce.number()
      });
export type GLMHPNJHOIKFbSchema = z.infer<typeof _GLMHPNJHOIKFbSchema>;
export const _IGLOKFOAKDBFbSchema = z.object({
        "JEHCMIMHAKD": z.array(_GLMHPNJHOIKFbSchema)
      });
export type IGLOKFOAKDBFbSchema = z.infer<typeof _IGLOKFOAKDBFbSchema>;


export const _GLMHPNJHOIKFbSchemaPartial = z.object({
        "BBPHAPFBFHK": z.coerce.number().optional(),
"ODBPKGJPLMD": z.coerce.number().optional(),
"GJEJFAJHBME": z.coerce.number().optional(),
"OPEDKFOOFMO": z.coerce.number().optional(),
"DGPJIDBAOLO": z.coerce.number().optional(),
"MHFDKEEEDEL": z.coerce.number().optional(),
"FHLKEIBOFNN": z.coerce.number().optional(),
"EGEFMJCLNDM": z.coerce.number().optional(),
"KDPKPOBKKMJ": z.coerce.number().optional(),
"GKLHNNBMGKH": z.coerce.number().optional(),
"NAGPKLGDNDA": z.coerce.number().optional(),
"DMOFFJMMAFH": z.coerce.number().optional(),
"LDLOHEJKEKH": z.coerce.number().optional(),
"BEDPEDGJEBE": z.coerce.number().optional(),
"BNDEBMLCMNB": z.coerce.number().optional(),
"IHACPFEKKHJ": z.coerce.number().optional(),
"CFLMCGOJJJD": z.coerce.number().optional(),
"DDMBKEJNPJK": z.coerce.number().optional(),
"BJNPAEKAFND": z.coerce.number().optional(),
"ONBMIJLCFBD": z.coerce.number().optional(),
"BIKHPIFLIPL": z.coerce.number().optional(),
"BIHCGDIPDHM": z.coerce.number().optional(),
"DPLDPCPHPGK": z.coerce.number().optional(),
"PEFIAHNGPDI": z.coerce.number().optional(),
"PJLBCLAAJEA": z.coerce.number().optional(),
"IJMEOOJHNCG": z.coerce.number().optional(),
"NBECKADKFAL": z.coerce.number().optional(),
"LDFCDBOALOL": z.coerce.number().optional(),
"KKJFKKJHCAI": z.coerce.number().optional(),
"HIIOMBJHLJO": z.coerce.number().optional(),
"MDECMDGBNEE": z.coerce.number().optional(),
"OFMGALJGDAO": z.coerce.number().optional(),
"JMNNJABAGLE": z.coerce.number().optional(),
"IPOAPJMECLN": z.coerce.number().optional(),
"NACDNMJHPOI": z.coerce.number().optional(),
"KOLACJIMMPA": z.coerce.number().optional(),
"KPIGACCFPFE": z.coerce.number().optional(),
"DACNLPDCJGB": z.coerce.number().optional(),
"NLAHBMFCPMP": z.coerce.number().optional()
      });
export type GLMHPNJHOIKFbSchemaPartial = z.infer<typeof _GLMHPNJHOIKFbSchemaPartial>;
export const _IGLOKFOAKDBFbSchemaPartial = z.object({
        "JEHCMIMHAKD": z.array(_GLMHPNJHOIKFbSchemaPartial.optional()).optional()
      });
export type IGLOKFOAKDBFbSchemaPartial = z.infer<typeof _IGLOKFOAKDBFbSchemaPartial>;


export const sceneFbSchema = _IGLOKFOAKDBFbSchema;
export const sceneFbSchemaPartial = _IGLOKFOAKDBFbSchemaPartial;

export type SceneFbSchema = z.infer<typeof sceneFbSchema>;
export type SceneFbSchemaPartial = z.infer<typeof sceneFbSchemaPartial>;