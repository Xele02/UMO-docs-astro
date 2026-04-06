import { z } from "zod";

export const _EONOEHOKBEBDbSchema = z.object({
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number(),
  /**
  * JNCPEGJGHOG_JacketId - 
  *
  * 
  */
  "JNCPEGJGHOG": z.coerce.number(),
  /**
  * NNHOBFBCIIJ_Cd - 
  *
  * 
  */
  "NNHOBFBCIIJ": z.coerce.number(),
  /**
  * KNMGEEFGDNI_Name - 
  *
  * 
  */
  "KNMGEEFGDNI": z.coerce.number(),
  /**
  * NODKIFGGMGP_Div - 
  *
  * 
  */
  "NODKIFGGMGP": z.coerce.number(),
  /**
  * FKDCCLPGKDK_JacketAttr - 
  *
  * 
  */
  "FKDCCLPGKDK": z.coerce.number(),
  /**
  * AIHCEGFANAM_SerieAttr - 
  *
  * 
  */
  "AIHCEGFANAM": z.coerce.number(),
  /**
  * EMIKBGHIOMN_SerieLogoId - 
  *
  * 
  */
  "EMIKBGHIOMN": z.coerce.number(),
  /**
  * KKPAHLMJKIH_WavId - 
  *
  * 
  */
  "KKPAHLMJKIH": z.coerce.number(),
  /**
  * BKJGCEOEPFB_VariationId - 
  *
  * 
  */
  "BKJGCEOEPFB": z.coerce.number(),
  /**
  * GHICLBNHNGJ_Dsc - 
  *
  * 
  */
  "GHICLBNHNGJ": z.coerce.number(),
  /**
  * AABILPMIOFN_Strt - 
  *
  * 
  */
  "AABILPMIOFN": z.coerce.number(),
  /**
  * DMKCGNMOCCH_ValkyrieBattle - 
  *
  * 
  */
  "DMKCGNMOCCH": z.coerce.number(),
  /**
  * EECJONKNHNK_ValkyrieIntro - 
  *
  * 
  */
  "EECJONKNHNK": z.coerce.number(),
  /**
  * MNEFKDDCEHE_ValkyrieIntroSky - 
  *
  * 
  */
  "MNEFKDDCEHE": z.coerce.number(),
  /**
  * NJAOOMHCIHL_DivaSolo - 
  *
  * 
  */
  "NJAOOMHCIHL": z.coerce.number(),
  /**
  * PECMGDOMLAF_DivaMulti - 
  *
  * 
  */
  "PECMGDOMLAF": z.coerce.number(),
  /**
  * ACPKFNNONMH_Exp - 
  *
  * 
  */
  "ACPKFNNONMH": z.coerce.number()
  });
export type EONOEHOKBEBDbSchema = z.infer<typeof _EONOEHOKBEBDbSchema>;
export const _ADDHLABEFKHDbSchema = z.object({
  /**
  * DJEEFNHADDJ - 
  *
  * 
  */
  "DJEEFNHADDJ": z.coerce.number(),
  /**
  * KNIFCANOHOC_score - 
  *
  * 
  */
  "KNIFCANOHOC": z.array(z.coerce.number()),
  /**
  * NLKEBAOBJCM_combo - 
  *
  * 
  */
  "NLKEBAOBJCM": z.array(z.coerce.number())
  });
export type ADDHLABEFKHDbSchema = z.infer<typeof _ADDHLABEFKHDbSchema>;
export const _KEODKEGFDLDDbSchema = z.object({
  /**
  * GHBPLHBNMBK_FreeMusicId - 
  *
  * 
  */
  "GHBPLHBNMBK": z.coerce.number(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number(),
  /**
  * DEPGBBJMFED_CategoryId - 
  *
  * 
  */
  "DEPGBBJMFED": z.coerce.number(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number(),
  /**
  * ELOGNMFPAHJ - 
  *
  * 
  */
  "ELOGNMFPAHJ": z.coerce.number(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number(),
  /**
  * EKANGPODCEP_EventId - 
  *
  * 
  */
  "EKANGPODCEP": z.coerce.number(),
  /**
  * KEFGPJBKAOD_BgId - 
  *
  * 
  */
  "KEFGPJBKAOD": z.coerce.number(),
  /**
  * EEFLOOBOAGF_ViewOrder - 
  *
  * 
  */
  "EEFLOOBOAGF": z.coerce.number(),
  /**
  * MGLDIOILOFF_NormalSetId - 
  *
  * 
  */
  "MGLDIOILOFF": z.coerce.number(),
  /**
  * JCDKMICANJO_RareSetId - 
  *
  * 
  */
  "JCDKMICANJO": z.coerce.number(),
  /**
  * CCLIOBOGFHC - 
  *
  * 
  */
  "CCLIOBOGFHC": z.coerce.number(),
  /**
  * EAEDODGPLEC_RewardBaseId - 
  *
  * 
  */
  "EAEDODGPLEC": z.coerce.number(),
  /**
  * LOKLNBLBBFD_Reward6LineBaseId - 
  *
  * 
  */
  "LOKLNBLBBFD": z.coerce.number(),
  /**
  * BLDDNEJDFON_ForcePrismId - 
  *
  * 
  */
  "BLDDNEJDFON": z.coerce.number(),
  /**
  * BHJNFBDNFEJ - 
  *
  * Value < Master version
  */
  "BHJNFBDNFEJ": z.preprocess(c => c=="True", z.boolean()),
  /**
  * GBNOALJPOBM_IsLine6 - 
  *
  * Value < Master version
  */
  "GBNOALJPOBM": z.preprocess(c => c=="True", z.boolean()),
  /**
  * OCOGIADDNDN_SpNotes - 
  *
  * 
  */
  "OCOGIADDNDN": z.array(z.coerce.number()),
  /**
  * LHICAKGHIGF_EnemyIdByDiff - 
  *
  * 
  */
  "LHICAKGHIGF": z.array(z.coerce.number()),
  /**
  * HLKHOFPAOMK_SubGoalByDiff - 
  *
  * 
  */
  "HLKHOFPAOMK": z.array(z.coerce.number()),
  /**
  * HLLJIICKNIP_GoalByDiff - 
  *
  * 
  */
  "HLLJIICKNIP": z.array(z.coerce.number()),
  /**
  * FENOHOEIJOE_MaxValue - 
  *
  * 
  */
  "FENOHOEIJOE": z.array(z.coerce.number()),
  /**
  * LJPKLMJPLAC_DIn - 
  *
  * 
  */
  "LJPKLMJPLAC": z.array(z.coerce.number()),
  /**
  * MALHPBKPIDE_SdIn - 
  *
  * 
  */
  "MALHPBKPIDE": z.array(z.coerce.number()),
  /**
  * DPJDHKIIJIJ_SpNotesByDiff6Line - 
  *
  * 
  */
  "DPJDHKIIJIJ": z.array(z.coerce.number()),
  /**
  * PJNFOCDANCE_EnemyIdByDiffL6 - 
  *
  * 
  */
  "PJNFOCDANCE": z.array(z.coerce.number()),
  /**
  * MAGILDGLOKD_SubGoalFreeModeL6ByDiff - 
  *
  * 
  */
  "MAGILDGLOKD": z.array(z.coerce.number()),
  /**
  * JEANDFEBLIG_GoalFreeModeL6ByDiff - 
  *
  * 
  */
  "JEANDFEBLIG": z.array(z.coerce.number()),
  /**
  * KFIDHFOGDPJ_MaxValueFreeModeL6ByDiff - 
  *
  * 
  */
  "KFIDHFOGDPJ": z.array(z.coerce.number()),
  /**
  * ILCJOOPIILK - 
  *
  * 
  */
  "ILCJOOPIILK": z.array(z.coerce.number()),
  /**
  * BGILEHEJHHA - 
  *
  * 
  */
  "BGILEHEJHHA": z.array(z.coerce.number()),
  /**
  * KCNHKNKNGNH_NormalRateId - 
  *
  * 
  */
  "KCNHKNKNGNH": z.coerce.number(),
  /**
  * CNEMDPMKCPA_NormalRateIdLine6 - 
  *
  * 
  */
  "CNEMDPMKCPA": z.coerce.number(),
  /**
  * LGNMFFMDIJP_RareRateId - 
  *
  * 
  */
  "LGNMFFMDIJP": z.coerce.number(),
  /**
  * AOKEOELIAMH_RareRateIdLine6 - 
  *
  * 
  */
  "AOKEOELIAMH": z.coerce.number(),
  /**
  * EFNKJFCJGBB - 
  *
  * 
  */
  "EFNKJFCJGBB": z.coerce.number(),
  /**
  * PNILIOGELFK - 
  *
  * 
  */
  "PNILIOGELFK": z.coerce.number(),
  /**
  * COGKJBAFBKN_ByDiff - 
  *
  * 
  */
  "COGKJBAFBKN": z.array(_ADDHLABEFKHDbSchema),
  /**
  * IPFHDCEFLDE_ByDiffLine6 - 
  *
  * 
  */
  "IPFHDCEFLDE": z.array(_ADDHLABEFKHDbSchema)
  });
export type KEODKEGFDLDDbSchema = z.infer<typeof _KEODKEGFDLDDbSchema>;
export const _DJNPIGEFPMFDbSchema = z.object({
  /**
  * KLCIIHKFPPO_StoryMusicId - 
  *
  * 
  */
  "KLCIIHKFPPO": z.coerce.number(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number(),
  /**
  * DEPGBBJMFED_CategoryId - 
  *
  * 
  */
  "DEPGBBJMFED": z.coerce.number(),
  /**
  * MHPAFEEPBNJ - 
  *
  * 
  */
  "MHPAFEEPBNJ": z.coerce.number(),
  /**
  * KEFGPJBKAOD_BgId - 
  *
  * 
  */
  "KEFGPJBKAOD": z.coerce.number(),
  /**
  * KCNHKNKNGNH_NormalRateId - 
  *
  * 
  */
  "KCNHKNKNGNH": z.coerce.number(),
  /**
  * MGLDIOILOFF_NormalSetId - 
  *
  * 
  */
  "MGLDIOILOFF": z.coerce.number(),
  /**
  * OCOGIADDNDN_SpNotes - 
  *
  * 
  */
  "OCOGIADDNDN": z.array(z.coerce.number()),
  /**
  * LHICAKGHIGF_EnemyIdByDiff - 
  *
  * 
  */
  "LHICAKGHIGF": z.array(z.coerce.number()),
  /**
  * HLKHOFPAOMK_SubGoalByDiff - 
  *
  * 
  */
  "HLKHOFPAOMK": z.array(z.coerce.number()),
  /**
  * HLLJIICKNIP_GoalByDiff - 
  *
  * 
  */
  "HLLJIICKNIP": z.array(z.coerce.number()),
  /**
  * FENOHOEIJOE_MaxValue - 
  *
  * 
  */
  "FENOHOEIJOE": z.array(z.coerce.number()),
  /**
  * LJPKLMJPLAC_DIn - 
  *
  * 
  */
  "LJPKLMJPLAC": z.array(z.coerce.number()),
  /**
  * MALHPBKPIDE_SdIn - 
  *
  * 
  */
  "MALHPBKPIDE": z.array(z.coerce.number()),
  /**
  * COGKJBAFBKN_ByDiff - 
  *
  * 
  */
  "COGKJBAFBKN": z.array(_ADDHLABEFKHDbSchema),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number()
  });
export type DJNPIGEFPMFDbSchema = z.infer<typeof _DJNPIGEFPMFDbSchema>;
export const _KLBKPANJCPLDbSchema = z.object({
  /**
  * GKNBCINLIJJ_Scid - 
  *
  * 
  */
  "GKNBCINLIJJ": z.coerce.number(),
  /**
  * ANAJIAENLNB_lv - 
  *
  * 
  */
  "ANAJIAENLNB": z.coerce.number(),
  /**
  * NLKEBAOBJCM_combo - 
  *
  * 
  */
  "NLKEBAOBJCM": z.coerce.number(),
  /**
  * KNIFCANOHOC_score - 
  *
  * 
  */
  "KNIFCANOHOC": z.coerce.number(),
  /**
  * CKDPPJAHAIP_Dn - 
  *
  * 
  */
  "CKDPPJAHAIP": z.coerce.number(),
  /**
  * NPKMKMBEOAG_Dnc - 
  *
  * 
  */
  "NPKMKMBEOAG": z.coerce.number(),
  /**
  * NPGCIDONKOP_Sp - 
  *
  * 
  */
  "NPGCIDONKOP": z.coerce.number(),
  /**
  * MCMIPODICAN_length - 
  *
  * 
  */
  "MCMIPODICAN": z.coerce.number(),
  /**
  * KIEHDJFCCNM - 
  *
  * 
  */
  "KIEHDJFCCNM": z.coerce.number(),
  /**
  * GEIDIHCKDNO - 
  *
  * 
  */
  "GEIDIHCKDNO": z.coerce.number(),
  /**
  * JJBOEMOJPEC_DivaNote - 
  *
  * 
  */
  "JJBOEMOJPEC": z.coerce.number(),
  /**
  * OABPNBLPHHP_ValkStartTime - 
  *
  * 
  */
  "OABPNBLPHHP": z.coerce.number(),
  /**
  * GIABDDFGHOK_DivaStartTime - 
  *
  * 
  */
  "GIABDDFGHOK": z.coerce.number()
  });
export type KLBKPANJCPLDbSchema = z.infer<typeof _KLBKPANJCPLDbSchema>;
export const _NONFIGBOJLNDbSchema = z.object({
  /**
  * PDGEMDFHFIB_ThId - 
  *
  * 
  */
  "PDGEMDFHFIB": z.coerce.number(),
  /**
  * MNKDEFJFKGN_Val - 
  *
  * 
  */
  "MNKDEFJFKGN": z.array(z.coerce.number())
  });
export type NONFIGBOJLNDbSchema = z.infer<typeof _NONFIGBOJLNDbSchema>;
export const _AIPEHINPIHCDbSchema = z.object({
  /**
  * NMNDNFFJHPJ_Id - 
  *
  * 
  */
  "NMNDNFFJHPJ": z.coerce.number(),
  /**
  * GPPEFLKGGGJ_ValkyrieId - 
  *
  * 
  */
  "GPPEFLKGGGJ": z.coerce.number(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * 
  */
  "AHHJLDLAPAN": z.array(z.coerce.number()),
  /**
  * JPIDIENBGKH_CostumeId - 
  *
  * 
  */
  "JPIDIENBGKH": z.array(z.coerce.number()),
  /**
  * IOPCBBNHJIP_ForcedMusicId - 
  *
  * 
  */
  "IOPCBBNHJIP": z.coerce.number(),
  /**
  * OOFEIPCLEKJ_DivaVoice - 
  *
  * 
  */
  "OOFEIPCLEKJ": z.coerce.number(),
  /**
  * EDDLJBLJJOE_PilotVoice - 
  *
  * 
  */
  "EDDLJBLJJOE": z.coerce.number(),
  /**
  * JIIOKINLOGM_NoteType - 
  *
  * 
  */
  "JIIOKINLOGM": z.coerce.number(),
  /**
  * MDKNFOIMCJB_NoteSe - 
  *
  * 
  */
  "MDKNFOIMCJB": z.coerce.number(),
  /**
  * OENPCNBFPDA_bg_id - 
  *
  * 
  */
  "OENPCNBFPDA": z.coerce.number(),
  /**
  * EGMIILFFHMI_DivaMode - 
  *
  * 
  */
  "EGMIILFFHMI": z.coerce.number(),
  /**
  * HFMFGFHPBNB_ValkyrieMode - 
  *
  * 
  */
  "HFMFGFHPBNB": z.coerce.number(),
  /**
  * ENAAKPKFBGN_EffectCutIn - 
  *
  * 
  */
  "ENAAKPKFBGN": z.coerce.number(),
  /**
  * IHLDBMMOCHF_ForceSLiveResultSerifWindow - 
  *
  * 
  */
  "IHLDBMMOCHF": z.coerce.number()
  });
export type AIPEHINPIHCDbSchema = z.infer<typeof _AIPEHINPIHCDbSchema>;
export const _AOJCMPIBFHDDbSchema = z.object({
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number(),
  /**
  * PLALNIIBLOF_en - 
  *
  * Availabe in game if value = 2
  */
  "PLALNIIBLOF": z.coerce.number(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * 
  */
  "AHHJLDLAPAN": z.array(z.coerce.number()),
  /**
  * OFGIOBGAJPA_NumDiva - 
  *
  * 
  */
  "OFGIOBGAJPA": z.coerce.number(),
  /**
  * OEJOOMPKAOO - 
  *
  * 
  */
  "OEJOOMPKAOO": z.coerce.number()
  });
export type AOJCMPIBFHDDbSchema = z.infer<typeof _AOJCMPIBFHDDbSchema>;
export const _HMJHLLPBCLDDbSchema = z.object({
  /**
  * LJNAKDMILMC_key - 
  *
  * 
  */
  "LJNAKDMILMC": z.coerce.number(),
  /**
  * LHBDCGFOKCA_DivaId - 
  *
  * 
  */
  "LHBDCGFOKCA": z.coerce.number(),
  /**
  * CEFHDLLAPDH_MusicId - 
  *
  * 
  */
  "CEFHDLLAPDH": z.coerce.number(),
  /**
  * KDGIHMCBLND_MusicLevel - 
  *
  * 
  */
  "KDGIHMCBLND": z.coerce.number()
  });
export type HMJHLLPBCLDDbSchema = z.infer<typeof _HMJHLLPBCLDDbSchema>;
export const _JPCKBFBCJKDDbSchema = z.object({
  /**
  * GHBPLHBNMBK_FreeMusicId - 
  *
  * 
  */
  "GHBPLHBNMBK": z.coerce.number(),
  /**
  * ADBHJCDINFL_OpenPlRank - 
  *
  * 
  */
  "ADBHJCDINFL": z.coerce.number()
  });
export type JPCKBFBCJKDDbSchema = z.infer<typeof _JPCKBFBCJKDDbSchema>;
export const _HDNKOFNBCEODbSchema = z.object({
  /**
  * EIHOBHDKCDB_RewardId - 
  *
  * 
  */
  "EIHOBHDKCDB": z.coerce.number(),
  /**
  * LLEILBEMEEJ_Itm - 
  *
  * 
  */
  "LLEILBEMEEJ": z.array(z.coerce.number())
  });
export type HDNKOFNBCEODbSchema = z.infer<typeof _HDNKOFNBCEODbSchema>;
export const _LPPGENBEECKDbSchema = z.object({
  /**
  * EPMMNEFADAP_Music - 
  *
  * 
  */
  "EPMMNEFADAP": z.array(_EONOEHOKBEBDbSchema),
  /**
  * GEAANLPDJBP_FreeMusicData - 
  *
  * 
  */
  "GEAANLPDJBP": z.array(_KEODKEGFDLDDbSchema),
  /**
  * CLHIABAKKJM_StoryMusicData - 
  *
  * 
  */
  "CLHIABAKKJM": z.array(_DJNPIGEFPMFDbSchema),
  /**
  * CMPPNEFNGMK_Scores - 
  *
  * 
  */
  "CMPPNEFNGMK": z.array(_KLBKPANJCPLDbSchema),
  /**
  * NEIBEDCGDEM - 
  *
  * 
  */
  "NEIBEDCGDEM": z.array(_NONFIGBOJLNDbSchema),
  /**
  * HBJDIFMCGAL_ForcedSettings - 
  *
  * 
  */
  "HBJDIFMCGAL": z.array(_AIPEHINPIHCDbSchema),
  /**
  * DBBLKLCCHFC - 
  *
  * 
  */
  "DBBLKLCCHFC": z.array(_AOJCMPIBFHDDbSchema),
  /**
  * OHLOHGGCCMD - 
  *
  * 
  */
  "OHLOHGGCCMD": z.array(_HMJHLLPBCLDDbSchema),
  /**
  * MGBKDJLEICI - 
  *
  * 
  */
  "MGBKDJLEICI": z.array(_JPCKBFBCJKDDbSchema),
  /**
  * MGDLFOAKGGF - 
  *
  * 
  */
  "MGDLFOAKGGF": z.array(_HDNKOFNBCEODbSchema)
  });
export type LPPGENBEECKDbSchema = z.infer<typeof _LPPGENBEECKDbSchema>;


export const _EONOEHOKBEBDbSchemaPartial = z.object({
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number().optional(),
  /**
  * JNCPEGJGHOG_JacketId - 
  *
  * 
  */
  "JNCPEGJGHOG": z.coerce.number().optional(),
  /**
  * NNHOBFBCIIJ_Cd - 
  *
  * 
  */
  "NNHOBFBCIIJ": z.coerce.number().optional(),
  /**
  * KNMGEEFGDNI_Name - 
  *
  * 
  */
  "KNMGEEFGDNI": z.coerce.number().optional(),
  /**
  * NODKIFGGMGP_Div - 
  *
  * 
  */
  "NODKIFGGMGP": z.coerce.number().optional(),
  /**
  * FKDCCLPGKDK_JacketAttr - 
  *
  * 
  */
  "FKDCCLPGKDK": z.coerce.number().optional(),
  /**
  * AIHCEGFANAM_SerieAttr - 
  *
  * 
  */
  "AIHCEGFANAM": z.coerce.number().optional(),
  /**
  * EMIKBGHIOMN_SerieLogoId - 
  *
  * 
  */
  "EMIKBGHIOMN": z.coerce.number().optional(),
  /**
  * KKPAHLMJKIH_WavId - 
  *
  * 
  */
  "KKPAHLMJKIH": z.coerce.number().optional(),
  /**
  * BKJGCEOEPFB_VariationId - 
  *
  * 
  */
  "BKJGCEOEPFB": z.coerce.number().optional(),
  /**
  * GHICLBNHNGJ_Dsc - 
  *
  * 
  */
  "GHICLBNHNGJ": z.coerce.number().optional(),
  /**
  * AABILPMIOFN_Strt - 
  *
  * 
  */
  "AABILPMIOFN": z.coerce.number().optional(),
  /**
  * DMKCGNMOCCH_ValkyrieBattle - 
  *
  * 
  */
  "DMKCGNMOCCH": z.coerce.number().optional(),
  /**
  * EECJONKNHNK_ValkyrieIntro - 
  *
  * 
  */
  "EECJONKNHNK": z.coerce.number().optional(),
  /**
  * MNEFKDDCEHE_ValkyrieIntroSky - 
  *
  * 
  */
  "MNEFKDDCEHE": z.coerce.number().optional(),
  /**
  * NJAOOMHCIHL_DivaSolo - 
  *
  * 
  */
  "NJAOOMHCIHL": z.coerce.number().optional(),
  /**
  * PECMGDOMLAF_DivaMulti - 
  *
  * 
  */
  "PECMGDOMLAF": z.coerce.number().optional(),
  /**
  * ACPKFNNONMH_Exp - 
  *
  * 
  */
  "ACPKFNNONMH": z.coerce.number().optional()
  });
export type EONOEHOKBEBDbSchemaPartial = z.infer<typeof _EONOEHOKBEBDbSchemaPartial>;
export const _ADDHLABEFKHDbSchemaPartial = z.object({
  /**
  * DJEEFNHADDJ - 
  *
  * 
  */
  "DJEEFNHADDJ": z.coerce.number().optional(),
  /**
  * KNIFCANOHOC_score - 
  *
  * 
  */
  "KNIFCANOHOC": z.array(z.coerce.number().optional()).optional(),
  /**
  * NLKEBAOBJCM_combo - 
  *
  * 
  */
  "NLKEBAOBJCM": z.array(z.coerce.number().optional()).optional()
  });
export type ADDHLABEFKHDbSchemaPartial = z.infer<typeof _ADDHLABEFKHDbSchemaPartial>;
export const _KEODKEGFDLDDbSchemaPartial = z.object({
  /**
  * GHBPLHBNMBK_FreeMusicId - 
  *
  * 
  */
  "GHBPLHBNMBK": z.coerce.number().optional(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number().optional(),
  /**
  * DEPGBBJMFED_CategoryId - 
  *
  * 
  */
  "DEPGBBJMFED": z.coerce.number().optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional(),
  /**
  * ELOGNMFPAHJ - 
  *
  * 
  */
  "ELOGNMFPAHJ": z.coerce.number().optional(),
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional(),
  /**
  * EKANGPODCEP_EventId - 
  *
  * 
  */
  "EKANGPODCEP": z.coerce.number().optional(),
  /**
  * KEFGPJBKAOD_BgId - 
  *
  * 
  */
  "KEFGPJBKAOD": z.coerce.number().optional(),
  /**
  * EEFLOOBOAGF_ViewOrder - 
  *
  * 
  */
  "EEFLOOBOAGF": z.coerce.number().optional(),
  /**
  * MGLDIOILOFF_NormalSetId - 
  *
  * 
  */
  "MGLDIOILOFF": z.coerce.number().optional(),
  /**
  * JCDKMICANJO_RareSetId - 
  *
  * 
  */
  "JCDKMICANJO": z.coerce.number().optional(),
  /**
  * CCLIOBOGFHC - 
  *
  * 
  */
  "CCLIOBOGFHC": z.coerce.number().optional(),
  /**
  * EAEDODGPLEC_RewardBaseId - 
  *
  * 
  */
  "EAEDODGPLEC": z.coerce.number().optional(),
  /**
  * LOKLNBLBBFD_Reward6LineBaseId - 
  *
  * 
  */
  "LOKLNBLBBFD": z.coerce.number().optional(),
  /**
  * BLDDNEJDFON_ForcePrismId - 
  *
  * 
  */
  "BLDDNEJDFON": z.coerce.number().optional(),
  /**
  * BHJNFBDNFEJ - 
  *
  * Value < Master version
  */
  "BHJNFBDNFEJ": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * GBNOALJPOBM_IsLine6 - 
  *
  * Value < Master version
  */
  "GBNOALJPOBM": z.preprocess(c => c=="True", z.boolean()).optional(),
  /**
  * OCOGIADDNDN_SpNotes - 
  *
  * 
  */
  "OCOGIADDNDN": z.array(z.coerce.number().optional()).optional(),
  /**
  * LHICAKGHIGF_EnemyIdByDiff - 
  *
  * 
  */
  "LHICAKGHIGF": z.array(z.coerce.number().optional()).optional(),
  /**
  * HLKHOFPAOMK_SubGoalByDiff - 
  *
  * 
  */
  "HLKHOFPAOMK": z.array(z.coerce.number().optional()).optional(),
  /**
  * HLLJIICKNIP_GoalByDiff - 
  *
  * 
  */
  "HLLJIICKNIP": z.array(z.coerce.number().optional()).optional(),
  /**
  * FENOHOEIJOE_MaxValue - 
  *
  * 
  */
  "FENOHOEIJOE": z.array(z.coerce.number().optional()).optional(),
  /**
  * LJPKLMJPLAC_DIn - 
  *
  * 
  */
  "LJPKLMJPLAC": z.array(z.coerce.number().optional()).optional(),
  /**
  * MALHPBKPIDE_SdIn - 
  *
  * 
  */
  "MALHPBKPIDE": z.array(z.coerce.number().optional()).optional(),
  /**
  * DPJDHKIIJIJ_SpNotesByDiff6Line - 
  *
  * 
  */
  "DPJDHKIIJIJ": z.array(z.coerce.number().optional()).optional(),
  /**
  * PJNFOCDANCE_EnemyIdByDiffL6 - 
  *
  * 
  */
  "PJNFOCDANCE": z.array(z.coerce.number().optional()).optional(),
  /**
  * MAGILDGLOKD_SubGoalFreeModeL6ByDiff - 
  *
  * 
  */
  "MAGILDGLOKD": z.array(z.coerce.number().optional()).optional(),
  /**
  * JEANDFEBLIG_GoalFreeModeL6ByDiff - 
  *
  * 
  */
  "JEANDFEBLIG": z.array(z.coerce.number().optional()).optional(),
  /**
  * KFIDHFOGDPJ_MaxValueFreeModeL6ByDiff - 
  *
  * 
  */
  "KFIDHFOGDPJ": z.array(z.coerce.number().optional()).optional(),
  /**
  * ILCJOOPIILK - 
  *
  * 
  */
  "ILCJOOPIILK": z.array(z.coerce.number().optional()).optional(),
  /**
  * BGILEHEJHHA - 
  *
  * 
  */
  "BGILEHEJHHA": z.array(z.coerce.number().optional()).optional(),
  /**
  * KCNHKNKNGNH_NormalRateId - 
  *
  * 
  */
  "KCNHKNKNGNH": z.coerce.number().optional(),
  /**
  * CNEMDPMKCPA_NormalRateIdLine6 - 
  *
  * 
  */
  "CNEMDPMKCPA": z.coerce.number().optional(),
  /**
  * LGNMFFMDIJP_RareRateId - 
  *
  * 
  */
  "LGNMFFMDIJP": z.coerce.number().optional(),
  /**
  * AOKEOELIAMH_RareRateIdLine6 - 
  *
  * 
  */
  "AOKEOELIAMH": z.coerce.number().optional(),
  /**
  * EFNKJFCJGBB - 
  *
  * 
  */
  "EFNKJFCJGBB": z.coerce.number().optional(),
  /**
  * PNILIOGELFK - 
  *
  * 
  */
  "PNILIOGELFK": z.coerce.number().optional(),
  /**
  * COGKJBAFBKN_ByDiff - 
  *
  * 
  */
  "COGKJBAFBKN": z.array(_ADDHLABEFKHDbSchemaPartial.optional()).optional(),
  /**
  * IPFHDCEFLDE_ByDiffLine6 - 
  *
  * 
  */
  "IPFHDCEFLDE": z.array(_ADDHLABEFKHDbSchemaPartial.optional()).optional()
  });
export type KEODKEGFDLDDbSchemaPartial = z.infer<typeof _KEODKEGFDLDDbSchemaPartial>;
export const _DJNPIGEFPMFDbSchemaPartial = z.object({
  /**
  * KLCIIHKFPPO_StoryMusicId - 
  *
  * 
  */
  "KLCIIHKFPPO": z.coerce.number().optional(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number().optional(),
  /**
  * DEPGBBJMFED_CategoryId - 
  *
  * 
  */
  "DEPGBBJMFED": z.coerce.number().optional(),
  /**
  * MHPAFEEPBNJ - 
  *
  * 
  */
  "MHPAFEEPBNJ": z.coerce.number().optional(),
  /**
  * KEFGPJBKAOD_BgId - 
  *
  * 
  */
  "KEFGPJBKAOD": z.coerce.number().optional(),
  /**
  * KCNHKNKNGNH_NormalRateId - 
  *
  * 
  */
  "KCNHKNKNGNH": z.coerce.number().optional(),
  /**
  * MGLDIOILOFF_NormalSetId - 
  *
  * 
  */
  "MGLDIOILOFF": z.coerce.number().optional(),
  /**
  * OCOGIADDNDN_SpNotes - 
  *
  * 
  */
  "OCOGIADDNDN": z.array(z.coerce.number().optional()).optional(),
  /**
  * LHICAKGHIGF_EnemyIdByDiff - 
  *
  * 
  */
  "LHICAKGHIGF": z.array(z.coerce.number().optional()).optional(),
  /**
  * HLKHOFPAOMK_SubGoalByDiff - 
  *
  * 
  */
  "HLKHOFPAOMK": z.array(z.coerce.number().optional()).optional(),
  /**
  * HLLJIICKNIP_GoalByDiff - 
  *
  * 
  */
  "HLLJIICKNIP": z.array(z.coerce.number().optional()).optional(),
  /**
  * FENOHOEIJOE_MaxValue - 
  *
  * 
  */
  "FENOHOEIJOE": z.array(z.coerce.number().optional()).optional(),
  /**
  * LJPKLMJPLAC_DIn - 
  *
  * 
  */
  "LJPKLMJPLAC": z.array(z.coerce.number().optional()).optional(),
  /**
  * MALHPBKPIDE_SdIn - 
  *
  * 
  */
  "MALHPBKPIDE": z.array(z.coerce.number().optional()).optional(),
  /**
  * COGKJBAFBKN_ByDiff - 
  *
  * 
  */
  "COGKJBAFBKN": z.array(_ADDHLABEFKHDbSchemaPartial.optional()).optional(),
  /**
  * PPEGAKEIEGM_Enabled - 
  *
  * Availabe in game if value = 2
  */
  "PPEGAKEIEGM": z.coerce.number().optional()
  });
export type DJNPIGEFPMFDbSchemaPartial = z.infer<typeof _DJNPIGEFPMFDbSchemaPartial>;
export const _KLBKPANJCPLDbSchemaPartial = z.object({
  /**
  * GKNBCINLIJJ_Scid - 
  *
  * 
  */
  "GKNBCINLIJJ": z.coerce.number().optional(),
  /**
  * ANAJIAENLNB_lv - 
  *
  * 
  */
  "ANAJIAENLNB": z.coerce.number().optional(),
  /**
  * NLKEBAOBJCM_combo - 
  *
  * 
  */
  "NLKEBAOBJCM": z.coerce.number().optional(),
  /**
  * KNIFCANOHOC_score - 
  *
  * 
  */
  "KNIFCANOHOC": z.coerce.number().optional(),
  /**
  * CKDPPJAHAIP_Dn - 
  *
  * 
  */
  "CKDPPJAHAIP": z.coerce.number().optional(),
  /**
  * NPKMKMBEOAG_Dnc - 
  *
  * 
  */
  "NPKMKMBEOAG": z.coerce.number().optional(),
  /**
  * NPGCIDONKOP_Sp - 
  *
  * 
  */
  "NPGCIDONKOP": z.coerce.number().optional(),
  /**
  * MCMIPODICAN_length - 
  *
  * 
  */
  "MCMIPODICAN": z.coerce.number().optional(),
  /**
  * KIEHDJFCCNM - 
  *
  * 
  */
  "KIEHDJFCCNM": z.coerce.number().optional(),
  /**
  * GEIDIHCKDNO - 
  *
  * 
  */
  "GEIDIHCKDNO": z.coerce.number().optional(),
  /**
  * JJBOEMOJPEC_DivaNote - 
  *
  * 
  */
  "JJBOEMOJPEC": z.coerce.number().optional(),
  /**
  * OABPNBLPHHP_ValkStartTime - 
  *
  * 
  */
  "OABPNBLPHHP": z.coerce.number().optional(),
  /**
  * GIABDDFGHOK_DivaStartTime - 
  *
  * 
  */
  "GIABDDFGHOK": z.coerce.number().optional()
  });
export type KLBKPANJCPLDbSchemaPartial = z.infer<typeof _KLBKPANJCPLDbSchemaPartial>;
export const _NONFIGBOJLNDbSchemaPartial = z.object({
  /**
  * PDGEMDFHFIB_ThId - 
  *
  * 
  */
  "PDGEMDFHFIB": z.coerce.number().optional(),
  /**
  * MNKDEFJFKGN_Val - 
  *
  * 
  */
  "MNKDEFJFKGN": z.array(z.coerce.number().optional()).optional()
  });
export type NONFIGBOJLNDbSchemaPartial = z.infer<typeof _NONFIGBOJLNDbSchemaPartial>;
export const _AIPEHINPIHCDbSchemaPartial = z.object({
  /**
  * NMNDNFFJHPJ_Id - 
  *
  * 
  */
  "NMNDNFFJHPJ": z.coerce.number().optional(),
  /**
  * GPPEFLKGGGJ_ValkyrieId - 
  *
  * 
  */
  "GPPEFLKGGGJ": z.coerce.number().optional(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * 
  */
  "AHHJLDLAPAN": z.array(z.coerce.number().optional()).optional(),
  /**
  * JPIDIENBGKH_CostumeId - 
  *
  * 
  */
  "JPIDIENBGKH": z.array(z.coerce.number().optional()).optional(),
  /**
  * IOPCBBNHJIP_ForcedMusicId - 
  *
  * 
  */
  "IOPCBBNHJIP": z.coerce.number().optional(),
  /**
  * OOFEIPCLEKJ_DivaVoice - 
  *
  * 
  */
  "OOFEIPCLEKJ": z.coerce.number().optional(),
  /**
  * EDDLJBLJJOE_PilotVoice - 
  *
  * 
  */
  "EDDLJBLJJOE": z.coerce.number().optional(),
  /**
  * JIIOKINLOGM_NoteType - 
  *
  * 
  */
  "JIIOKINLOGM": z.coerce.number().optional(),
  /**
  * MDKNFOIMCJB_NoteSe - 
  *
  * 
  */
  "MDKNFOIMCJB": z.coerce.number().optional(),
  /**
  * OENPCNBFPDA_bg_id - 
  *
  * 
  */
  "OENPCNBFPDA": z.coerce.number().optional(),
  /**
  * EGMIILFFHMI_DivaMode - 
  *
  * 
  */
  "EGMIILFFHMI": z.coerce.number().optional(),
  /**
  * HFMFGFHPBNB_ValkyrieMode - 
  *
  * 
  */
  "HFMFGFHPBNB": z.coerce.number().optional(),
  /**
  * ENAAKPKFBGN_EffectCutIn - 
  *
  * 
  */
  "ENAAKPKFBGN": z.coerce.number().optional(),
  /**
  * IHLDBMMOCHF_ForceSLiveResultSerifWindow - 
  *
  * 
  */
  "IHLDBMMOCHF": z.coerce.number().optional()
  });
export type AIPEHINPIHCDbSchemaPartial = z.infer<typeof _AIPEHINPIHCDbSchemaPartial>;
export const _AOJCMPIBFHDDbSchemaPartial = z.object({
  /**
  * IJEKNCDIIAE_mver - 
  *
  * 
  */
  "IJEKNCDIIAE": z.coerce.number().optional(),
  /**
  * PLALNIIBLOF_en - 
  *
  * Availabe in game if value = 2
  */
  "PLALNIIBLOF": z.coerce.number().optional(),
  /**
  * DLAEJOBELBH_MusicId - 
  *
  * 
  */
  "DLAEJOBELBH": z.coerce.number().optional(),
  /**
  * AHHJLDLAPAN_DivaId - 
  *
  * 
  */
  "AHHJLDLAPAN": z.array(z.coerce.number().optional()).optional(),
  /**
  * OFGIOBGAJPA_NumDiva - 
  *
  * 
  */
  "OFGIOBGAJPA": z.coerce.number().optional(),
  /**
  * OEJOOMPKAOO - 
  *
  * 
  */
  "OEJOOMPKAOO": z.coerce.number().optional()
  });
export type AOJCMPIBFHDDbSchemaPartial = z.infer<typeof _AOJCMPIBFHDDbSchemaPartial>;
export const _HMJHLLPBCLDDbSchemaPartial = z.object({
  /**
  * LJNAKDMILMC_key - 
  *
  * 
  */
  "LJNAKDMILMC": z.coerce.number().optional(),
  /**
  * LHBDCGFOKCA_DivaId - 
  *
  * 
  */
  "LHBDCGFOKCA": z.coerce.number().optional(),
  /**
  * CEFHDLLAPDH_MusicId - 
  *
  * 
  */
  "CEFHDLLAPDH": z.coerce.number().optional(),
  /**
  * KDGIHMCBLND_MusicLevel - 
  *
  * 
  */
  "KDGIHMCBLND": z.coerce.number().optional()
  });
export type HMJHLLPBCLDDbSchemaPartial = z.infer<typeof _HMJHLLPBCLDDbSchemaPartial>;
export const _JPCKBFBCJKDDbSchemaPartial = z.object({
  /**
  * GHBPLHBNMBK_FreeMusicId - 
  *
  * 
  */
  "GHBPLHBNMBK": z.coerce.number().optional(),
  /**
  * ADBHJCDINFL_OpenPlRank - 
  *
  * 
  */
  "ADBHJCDINFL": z.coerce.number().optional()
  });
export type JPCKBFBCJKDDbSchemaPartial = z.infer<typeof _JPCKBFBCJKDDbSchemaPartial>;
export const _HDNKOFNBCEODbSchemaPartial = z.object({
  /**
  * EIHOBHDKCDB_RewardId - 
  *
  * 
  */
  "EIHOBHDKCDB": z.coerce.number().optional(),
  /**
  * LLEILBEMEEJ_Itm - 
  *
  * 
  */
  "LLEILBEMEEJ": z.array(z.coerce.number().optional()).optional()
  });
export type HDNKOFNBCEODbSchemaPartial = z.infer<typeof _HDNKOFNBCEODbSchemaPartial>;
export const _LPPGENBEECKDbSchemaPartial = z.object({
  /**
  * EPMMNEFADAP_Music - 
  *
  * 
  */
  "EPMMNEFADAP": z.array(_EONOEHOKBEBDbSchemaPartial.optional()).optional(),
  /**
  * GEAANLPDJBP_FreeMusicData - 
  *
  * 
  */
  "GEAANLPDJBP": z.array(_KEODKEGFDLDDbSchemaPartial.optional()).optional(),
  /**
  * CLHIABAKKJM_StoryMusicData - 
  *
  * 
  */
  "CLHIABAKKJM": z.array(_DJNPIGEFPMFDbSchemaPartial.optional()).optional(),
  /**
  * CMPPNEFNGMK_Scores - 
  *
  * 
  */
  "CMPPNEFNGMK": z.array(_KLBKPANJCPLDbSchemaPartial.optional()).optional(),
  /**
  * NEIBEDCGDEM - 
  *
  * 
  */
  "NEIBEDCGDEM": z.array(_NONFIGBOJLNDbSchemaPartial.optional()).optional(),
  /**
  * HBJDIFMCGAL_ForcedSettings - 
  *
  * 
  */
  "HBJDIFMCGAL": z.array(_AIPEHINPIHCDbSchemaPartial.optional()).optional(),
  /**
  * DBBLKLCCHFC - 
  *
  * 
  */
  "DBBLKLCCHFC": z.array(_AOJCMPIBFHDDbSchemaPartial.optional()).optional(),
  /**
  * OHLOHGGCCMD - 
  *
  * 
  */
  "OHLOHGGCCMD": z.array(_HMJHLLPBCLDDbSchemaPartial.optional()).optional(),
  /**
  * MGBKDJLEICI - 
  *
  * 
  */
  "MGBKDJLEICI": z.array(_JPCKBFBCJKDDbSchemaPartial.optional()).optional(),
  /**
  * MGDLFOAKGGF - 
  *
  * 
  */
  "MGDLFOAKGGF": z.array(_HDNKOFNBCEODbSchemaPartial.optional()).optional()
  });
export type LPPGENBEECKDbSchemaPartial = z.infer<typeof _LPPGENBEECKDbSchemaPartial>;


export const musicDbSchema = _LPPGENBEECKDbSchema;
export const musicDbSchemaPartial = _LPPGENBEECKDbSchemaPartial;

export type MusicDbSchema = z.infer<typeof musicDbSchema>;
export type MusicDbSchemaPartial = z.infer<typeof musicDbSchemaPartial>;