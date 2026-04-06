import { z } from "zod";

export const _JANMKFAKHICDbSchema = z.object({
  /**
  * ADKDHKMPMHP_rate - 
  *
  * 
  */
  "ADKDHKMPMHP": z.coerce.number(),
  /**
  * DHIPGHBJLIL_coef - 
  *
  * 
  */
  "DHIPGHBJLIL": z.coerce.number()
  });
export type JANMKFAKHICDbSchema = z.infer<typeof _JANMKFAKHICDbSchema>;
export const _EGLJKICMCPGDbSchema = z.object({
  /**
  * PHGLKBPLFDH_rmax - 
  *
  * 
  */
  "PHGLKBPLFDH": z.coerce.number(),
  /**
  * GKPPCFMBANO_NMax - 
  *
  * 
  */
  "GKPPCFMBANO": z.coerce.number(),
  /**
  * MPPANPOOIIB_NMin - 
  *
  * 
  */
  "MPPANPOOIIB": z.coerce.number(),
  /**
  * DAPGDCPDCNA_Prio - 
  *
  * 
  */
  "DAPGDCPDCNA": z.coerce.number(),
  /**
  * MDDMKHJNCBO_RMin - 
  *
  * 
  */
  "MDDMKHJNCBO": z.array(z.coerce.number())
  });
export type EGLJKICMCPGDbSchema = z.infer<typeof _EGLJKICMCPGDbSchema>;
export const _KLJCBKMHKNKDbSchema = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EGLJKICMCPGDbSchema),
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number()
  });
export type KLJCBKMHKNKDbSchema = z.infer<typeof _KLJCBKMHKNKDbSchema>;
export const _LDDDBPNGGINDbSchema = z.object({
  /**
  * KGHLOJNCFDO_ComboBonus - 
  *
  * 
  */
  "KGHLOJNCFDO": z.array(_JANMKFAKHICDbSchema),
  /**
  * PDNEMDIEGFB_JudgeCoef - 
  *
  * 
  */
  "PDNEMDIEGFB": z.array(z.coerce.number()),
  /**
  * EKONPEGLAND_PrsSt - 
  *
  * 
  */
  "EKONPEGLAND": z.array(z.coerce.number()),
  /**
  * ILIEHCECHOA_PrsEd - 
  *
  * 
  */
  "ILIEHCECHOA": z.array(z.coerce.number()),
  /**
  * NPNCNFKCIAE_RelSt - 
  *
  * 
  */
  "NPNCNFKCIAE": z.array(z.coerce.number()),
  /**
  * HODKHINFHGH_RelEd - 
  *
  * 
  */
  "HODKHINFHGH": z.array(z.coerce.number()),
  /**
  * BFDLLHNGICE_TapSt - 
  *
  * 
  */
  "BFDLLHNGICE": z.array(z.coerce.number()),
  /**
  * ICNFEDCCODF_TapEd - 
  *
  * 
  */
  "ICNFEDCCODF": z.array(z.coerce.number()),
  /**
  * AOFKIBFPAOD_SFlkSt - 
  *
  * 
  */
  "AOFKIBFPAOD": z.array(z.coerce.number()),
  /**
  * FDLBHEMAOLC_SFlkEd - 
  *
  * 
  */
  "FDLBHEMAOLC": z.array(z.coerce.number()),
  /**
  * MNGGGOOCJBM_SFlkSt - 
  *
  * 
  */
  "MNGGGOOCJBM": z.array(z.coerce.number()),
  /**
  * BLEDLGDGBHI_SFlkEd - 
  *
  * 
  */
  "BLEDLGDGBHI": z.array(z.coerce.number()),
  /**
  * PLGLPDGAADE_LFlkSt - 
  *
  * 
  */
  "PLGLPDGAADE": z.array(z.coerce.number()),
  /**
  * IFHAPIJOCOJ_LFlkEd - 
  *
  * 
  */
  "IFHAPIJOCOJ": z.array(z.coerce.number()),
  /**
  * DDLNCIOPBBB_SlRelSt - 
  *
  * 
  */
  "DDLNCIOPBBB": z.array(z.coerce.number()),
  /**
  * DDGNKEJKJCK_SlRelEd - 
  *
  * 
  */
  "DDGNKEJKJCK": z.array(z.coerce.number()),
  /**
  * KDGGKFOAGAE_SlFlkSt - 
  *
  * 
  */
  "KDGGKFOAGAE": z.array(z.coerce.number()),
  /**
  * FBKOFEHDENI_SlFlkEd - 
  *
  * 
  */
  "FBKOFEHDENI": z.array(z.coerce.number()),
  /**
  * KBOIDPDGCLA_PasSt - 
  *
  * 
  */
  "KBOIDPDGCLA": z.array(z.coerce.number()),
  /**
  * GGAMKBLHGGI_PasEd - 
  *
  * 
  */
  "GGAMKBLHGGI": z.array(z.coerce.number()),
  /**
  * CPNJJKDKNOO_FPt - 
  *
  * 
  */
  "CPNJJKDKNOO": z.array(z.coerce.number()),
  /**
  * EONACOOGKCA_BPt - 
  *
  * 
  */
  "EONACOOGKCA": z.array(z.coerce.number()),
  /**
  * LLDJIAKLOGC_RarMltMax - 
  *
  * 
  */
  "LLDJIAKLOGC": z.array(z.coerce.number()),
  /**
  * FKLCEJNHKMN_RarLvMax - 
  *
  * 
  */
  "FKLCEJNHKMN": z.array(z.coerce.number()),
  /**
  * ODEBNEPEDLN - 
  *
  * 
  */
  "ODEBNEPEDLN": z.array(z.array(z.coerce.number())),
  /**
  * ALPMOLDJJKL_RarFeedMltMax - 
  *
  * 
  */
  "ALPMOLDJJKL": z.array(z.coerce.number()),
  /**
  * PNDCOGFIGJO_RarFeedLvMax - 
  *
  * 
  */
  "PNDCOGFIGJO": z.array(z.coerce.number()),
  /**
  * HFHMMOMMFON - 
  *
  * 
  */
  "HFHMMOMMFON": z.array(z.array(z.coerce.number())),
  /**
  * KDIJDAKMODE - 
  *
  * 
  */
  "KDIJDAKMODE": z.array(z.coerce.number()),
  /**
  * AJBKGOPDGFI - 
  *
  * 
  */
  "AJBKGOPDGFI": z.array(z.coerce.number()),
  /**
  * JJIBDCAIBIO_LuckCoef0 - 
  *
  * 
  */
  "JJIBDCAIBIO": z.coerce.number(),
  /**
  * AMNBEMCJCHF_LuckCoef1 - 
  *
  * 
  */
  "AMNBEMCJCHF": z.coerce.number(),
  /**
  * OHJFBLFELNK_m_intParam - 
  *
  * 
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())),
  /**
  * LECAOCJCEKF_FCoeff0 - 
  *
  * 
  */
  "LECAOCJCEKF": z.coerce.number(),
  /**
  * IHIONKFAAED_FCoeff1 - 
  *
  * 
  */
  "IHIONKFAAED": z.coerce.number(),
  /**
  * HHPJIALEPEE_FCoeff2 - 
  *
  * 
  */
  "HHPJIALEPEE": z.coerce.number(),
  /**
  * BCCKJLPNJJM_FCoeff3 - 
  *
  * 
  */
  "BCCKJLPNJJM": z.coerce.number(),
  /**
  * CIFKMCKFMOA_FCoeff4 - 
  *
  * 
  */
  "CIFKMCKFMOA": z.coerce.number(),
  /**
  * FLPKPBECPOD_BCoeff0 - 
  *
  * 
  */
  "FLPKPBECPOD": z.coerce.number(),
  /**
  * NELJPDJEKNM_BCoeff1 - 
  *
  * 
  */
  "NELJPDJEKNM": z.coerce.number(),
  /**
  * MPAMBMKFCKK_BCoeff2 - 
  *
  * 
  */
  "MPAMBMKFCKK": z.coerce.number(),
  /**
  * IJDBNKCLGIC_BCoeff3 - 
  *
  * 
  */
  "IJDBNKCLGIC": z.coerce.number(),
  /**
  * GLMKBFEHPLA_BCoeff4 - 
  *
  * 
  */
  "GLMKBFEHPLA": z.coerce.number(),
  /**
  * LPDACKNMGNK_BCoeff5 - 
  *
  * 
  */
  "LPDACKNMGNK": z.coerce.number(),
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
  * GEFODCKCCBK - 
  *
  * 
  */
  "GEFODCKCCBK": z.array(z.coerce.number()),
  /**
  * ELLLGOHHICG - 
  *
  * 
  */
  "ELLLGOHHICG": z.array(z.coerce.number()),
  /**
  * IHMOHBMPMLO - 
  *
  * 
  */
  "IHMOHBMPMLO": z.array(z.coerce.number()),
  /**
  * GJDCMCFCIKD - 
  *
  * 
  */
  "GJDCMCFCIKD": z.array(z.coerce.number()),
  /**
  * IIDJCNEOLAL - 
  *
  * 
  */
  "IIDJCNEOLAL": z.array(z.coerce.number()),
  /**
  * JJBJKENKAJP_ClrRarCoef - 
  *
  * 
  */
  "JJBJKENKAJP": z.array(z.coerce.number()),
  /**
  * JHPPLIGJFPI - 
  *
  * 
  */
  "JHPPLIGJFPI": z.array(z.coerce.number()),
  /**
  * JKPKJKFJDGL_Progress - 
  *
  * 
  */
  "JKPKJKFJDGL": z.array(z.coerce.number()),
  /**
  * OBLDNPMODOM_StoryStamina - 
  *
  * 
  */
  "OBLDNPMODOM": z.array(z.coerce.number()),
  /**
  * COKBDFIMOPM_Stamina - 
  *
  * 
  */
  "COKBDFIMOPM": z.array(z.coerce.number()),
  /**
  * OHNJBOFLCOL_DMis - 
  *
  * 
  */
  "OHNJBOFLCOL": z.array(z.coerce.number()),
  /**
  * HHCDCEOJCIH_DBad - 
  *
  * 
  */
  "HHCDCEOJCIH": z.array(z.coerce.number()),
  /**
  * IMIMFIKCFMK_Heal - 
  *
  * 
  */
  "IMIMFIKCFMK": z.array(z.coerce.number()),
  /**
  * PIBHLAMOJNH_Progress6Line - 
  *
  * 
  */
  "PIBHLAMOJNH": z.array(z.coerce.number()),
  /**
  * CAIAODFECPC_Stamine6L - 
  *
  * 
  */
  "CAIAODFECPC": z.array(z.coerce.number()),
  /**
  * KGJDEFCEEAB - 
  *
  * 
  */
  "KGJDEFCEEAB": z.array(z.coerce.number()),
  /**
  * PLMFEFIIBFL - 
  *
  * 
  */
  "PLMFEFIIBFL": z.array(z.coerce.number()),
  /**
  * BGKMMAGPAMJ - 
  *
  * 
  */
  "BGKMMAGPAMJ": z.array(z.coerce.number()),
  /**
  * FIDHHBBINNB_Uc - 
  *
  * 
  */
  "FIDHHBBINNB": z.array(z.coerce.number()),
  /**
  * MPADAMHJBKK_UcLine6 - 
  *
  * 
  */
  "MPADAMHJBKK": z.array(z.coerce.number()),
  /**
  * EDCJLGMBGCH_BCb - 
  *
  * 
  */
  "EDCJLGMBGCH": z.array(z.coerce.number()),
  /**
  * DFEAPKGAGMN_BHit - 
  *
  * 
  */
  "DFEAPKGAGMN": z.array(z.coerce.number()),
  /**
  * HPEFFMGGIBC_Spn - 
  *
  * 
  */
  "HPEFFMGGIBC": z.array(_KLJCBKMHKNKDbSchema),
  /**
  * DOAAGIMJOMM - 
  *
  * 
  */
  "DOAAGIMJOMM": z.array(z.coerce.number()),
  /**
  * KMJNLIMMCED - 
  *
  * 
  */
  "KMJNLIMMCED": z.array(z.coerce.number())
  });
export type LDDDBPNGGINDbSchema = z.infer<typeof _LDDDBPNGGINDbSchema>;


export const _JANMKFAKHICDbSchemaPartial = z.object({
  /**
  * ADKDHKMPMHP_rate - 
  *
  * 
  */
  "ADKDHKMPMHP": z.coerce.number().optional(),
  /**
  * DHIPGHBJLIL_coef - 
  *
  * 
  */
  "DHIPGHBJLIL": z.coerce.number().optional()
  });
export type JANMKFAKHICDbSchemaPartial = z.infer<typeof _JANMKFAKHICDbSchemaPartial>;
export const _EGLJKICMCPGDbSchemaPartial = z.object({
  /**
  * PHGLKBPLFDH_rmax - 
  *
  * 
  */
  "PHGLKBPLFDH": z.coerce.number().optional(),
  /**
  * GKPPCFMBANO_NMax - 
  *
  * 
  */
  "GKPPCFMBANO": z.coerce.number().optional(),
  /**
  * MPPANPOOIIB_NMin - 
  *
  * 
  */
  "MPPANPOOIIB": z.coerce.number().optional(),
  /**
  * DAPGDCPDCNA_Prio - 
  *
  * 
  */
  "DAPGDCPDCNA": z.coerce.number().optional(),
  /**
  * MDDMKHJNCBO_RMin - 
  *
  * 
  */
  "MDDMKHJNCBO": z.array(z.coerce.number().optional()).optional()
  });
export type EGLJKICMCPGDbSchemaPartial = z.infer<typeof _EGLJKICMCPGDbSchemaPartial>;
export const _KLJCBKMHKNKDbSchemaPartial = z.object({
  /**
  * CDENCMNHNGA_table - 
  *
  * 
  */
  "CDENCMNHNGA": z.array(_EGLJKICMCPGDbSchemaPartial.optional()).optional(),
  /**
  * PPFNGGCBJKC_id - 
  *
  * 
  */
  "PPFNGGCBJKC": z.coerce.number().optional()
  });
export type KLJCBKMHKNKDbSchemaPartial = z.infer<typeof _KLJCBKMHKNKDbSchemaPartial>;
export const _LDDDBPNGGINDbSchemaPartial = z.object({
  /**
  * KGHLOJNCFDO_ComboBonus - 
  *
  * 
  */
  "KGHLOJNCFDO": z.array(_JANMKFAKHICDbSchemaPartial.optional()).optional(),
  /**
  * PDNEMDIEGFB_JudgeCoef - 
  *
  * 
  */
  "PDNEMDIEGFB": z.array(z.coerce.number().optional()).optional(),
  /**
  * EKONPEGLAND_PrsSt - 
  *
  * 
  */
  "EKONPEGLAND": z.array(z.coerce.number().optional()).optional(),
  /**
  * ILIEHCECHOA_PrsEd - 
  *
  * 
  */
  "ILIEHCECHOA": z.array(z.coerce.number().optional()).optional(),
  /**
  * NPNCNFKCIAE_RelSt - 
  *
  * 
  */
  "NPNCNFKCIAE": z.array(z.coerce.number().optional()).optional(),
  /**
  * HODKHINFHGH_RelEd - 
  *
  * 
  */
  "HODKHINFHGH": z.array(z.coerce.number().optional()).optional(),
  /**
  * BFDLLHNGICE_TapSt - 
  *
  * 
  */
  "BFDLLHNGICE": z.array(z.coerce.number().optional()).optional(),
  /**
  * ICNFEDCCODF_TapEd - 
  *
  * 
  */
  "ICNFEDCCODF": z.array(z.coerce.number().optional()).optional(),
  /**
  * AOFKIBFPAOD_SFlkSt - 
  *
  * 
  */
  "AOFKIBFPAOD": z.array(z.coerce.number().optional()).optional(),
  /**
  * FDLBHEMAOLC_SFlkEd - 
  *
  * 
  */
  "FDLBHEMAOLC": z.array(z.coerce.number().optional()).optional(),
  /**
  * MNGGGOOCJBM_SFlkSt - 
  *
  * 
  */
  "MNGGGOOCJBM": z.array(z.coerce.number().optional()).optional(),
  /**
  * BLEDLGDGBHI_SFlkEd - 
  *
  * 
  */
  "BLEDLGDGBHI": z.array(z.coerce.number().optional()).optional(),
  /**
  * PLGLPDGAADE_LFlkSt - 
  *
  * 
  */
  "PLGLPDGAADE": z.array(z.coerce.number().optional()).optional(),
  /**
  * IFHAPIJOCOJ_LFlkEd - 
  *
  * 
  */
  "IFHAPIJOCOJ": z.array(z.coerce.number().optional()).optional(),
  /**
  * DDLNCIOPBBB_SlRelSt - 
  *
  * 
  */
  "DDLNCIOPBBB": z.array(z.coerce.number().optional()).optional(),
  /**
  * DDGNKEJKJCK_SlRelEd - 
  *
  * 
  */
  "DDGNKEJKJCK": z.array(z.coerce.number().optional()).optional(),
  /**
  * KDGGKFOAGAE_SlFlkSt - 
  *
  * 
  */
  "KDGGKFOAGAE": z.array(z.coerce.number().optional()).optional(),
  /**
  * FBKOFEHDENI_SlFlkEd - 
  *
  * 
  */
  "FBKOFEHDENI": z.array(z.coerce.number().optional()).optional(),
  /**
  * KBOIDPDGCLA_PasSt - 
  *
  * 
  */
  "KBOIDPDGCLA": z.array(z.coerce.number().optional()).optional(),
  /**
  * GGAMKBLHGGI_PasEd - 
  *
  * 
  */
  "GGAMKBLHGGI": z.array(z.coerce.number().optional()).optional(),
  /**
  * CPNJJKDKNOO_FPt - 
  *
  * 
  */
  "CPNJJKDKNOO": z.array(z.coerce.number().optional()).optional(),
  /**
  * EONACOOGKCA_BPt - 
  *
  * 
  */
  "EONACOOGKCA": z.array(z.coerce.number().optional()).optional(),
  /**
  * LLDJIAKLOGC_RarMltMax - 
  *
  * 
  */
  "LLDJIAKLOGC": z.array(z.coerce.number().optional()).optional(),
  /**
  * FKLCEJNHKMN_RarLvMax - 
  *
  * 
  */
  "FKLCEJNHKMN": z.array(z.coerce.number().optional()).optional(),
  /**
  * ODEBNEPEDLN - 
  *
  * 
  */
  "ODEBNEPEDLN": z.array(z.array(z.coerce.number().optional()).optional()).optional(),
  /**
  * ALPMOLDJJKL_RarFeedMltMax - 
  *
  * 
  */
  "ALPMOLDJJKL": z.array(z.coerce.number().optional()).optional(),
  /**
  * PNDCOGFIGJO_RarFeedLvMax - 
  *
  * 
  */
  "PNDCOGFIGJO": z.array(z.coerce.number().optional()).optional(),
  /**
  * HFHMMOMMFON - 
  *
  * 
  */
  "HFHMMOMMFON": z.array(z.array(z.coerce.number().optional()).optional()).optional(),
  /**
  * KDIJDAKMODE - 
  *
  * 
  */
  "KDIJDAKMODE": z.array(z.coerce.number().optional()).optional(),
  /**
  * AJBKGOPDGFI - 
  *
  * 
  */
  "AJBKGOPDGFI": z.array(z.coerce.number().optional()).optional(),
  /**
  * JJIBDCAIBIO_LuckCoef0 - 
  *
  * 
  */
  "JJIBDCAIBIO": z.coerce.number().optional(),
  /**
  * AMNBEMCJCHF_LuckCoef1 - 
  *
  * 
  */
  "AMNBEMCJCHF": z.coerce.number().optional(),
  /**
  * OHJFBLFELNK_m_intParam - 
  *
  * 
  */
  "OHJFBLFELNK": z.preprocess((t:any) =>
     {
       var res = new Map()
       t.forEach((c:any) => {
       res.set(c.key, c.value)
     })
    return res;
    }, z.map(z.coerce.string(), z.coerce.number())).optional(),
  /**
  * LECAOCJCEKF_FCoeff0 - 
  *
  * 
  */
  "LECAOCJCEKF": z.coerce.number().optional(),
  /**
  * IHIONKFAAED_FCoeff1 - 
  *
  * 
  */
  "IHIONKFAAED": z.coerce.number().optional(),
  /**
  * HHPJIALEPEE_FCoeff2 - 
  *
  * 
  */
  "HHPJIALEPEE": z.coerce.number().optional(),
  /**
  * BCCKJLPNJJM_FCoeff3 - 
  *
  * 
  */
  "BCCKJLPNJJM": z.coerce.number().optional(),
  /**
  * CIFKMCKFMOA_FCoeff4 - 
  *
  * 
  */
  "CIFKMCKFMOA": z.coerce.number().optional(),
  /**
  * FLPKPBECPOD_BCoeff0 - 
  *
  * 
  */
  "FLPKPBECPOD": z.coerce.number().optional(),
  /**
  * NELJPDJEKNM_BCoeff1 - 
  *
  * 
  */
  "NELJPDJEKNM": z.coerce.number().optional(),
  /**
  * MPAMBMKFCKK_BCoeff2 - 
  *
  * 
  */
  "MPAMBMKFCKK": z.coerce.number().optional(),
  /**
  * IJDBNKCLGIC_BCoeff3 - 
  *
  * 
  */
  "IJDBNKCLGIC": z.coerce.number().optional(),
  /**
  * GLMKBFEHPLA_BCoeff4 - 
  *
  * 
  */
  "GLMKBFEHPLA": z.coerce.number().optional(),
  /**
  * LPDACKNMGNK_BCoeff5 - 
  *
  * 
  */
  "LPDACKNMGNK": z.coerce.number().optional(),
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
  * GEFODCKCCBK - 
  *
  * 
  */
  "GEFODCKCCBK": z.array(z.coerce.number().optional()).optional(),
  /**
  * ELLLGOHHICG - 
  *
  * 
  */
  "ELLLGOHHICG": z.array(z.coerce.number().optional()).optional(),
  /**
  * IHMOHBMPMLO - 
  *
  * 
  */
  "IHMOHBMPMLO": z.array(z.coerce.number().optional()).optional(),
  /**
  * GJDCMCFCIKD - 
  *
  * 
  */
  "GJDCMCFCIKD": z.array(z.coerce.number().optional()).optional(),
  /**
  * IIDJCNEOLAL - 
  *
  * 
  */
  "IIDJCNEOLAL": z.array(z.coerce.number().optional()).optional(),
  /**
  * JJBJKENKAJP_ClrRarCoef - 
  *
  * 
  */
  "JJBJKENKAJP": z.array(z.coerce.number().optional()).optional(),
  /**
  * JHPPLIGJFPI - 
  *
  * 
  */
  "JHPPLIGJFPI": z.array(z.coerce.number().optional()).optional(),
  /**
  * JKPKJKFJDGL_Progress - 
  *
  * 
  */
  "JKPKJKFJDGL": z.array(z.coerce.number().optional()).optional(),
  /**
  * OBLDNPMODOM_StoryStamina - 
  *
  * 
  */
  "OBLDNPMODOM": z.array(z.coerce.number().optional()).optional(),
  /**
  * COKBDFIMOPM_Stamina - 
  *
  * 
  */
  "COKBDFIMOPM": z.array(z.coerce.number().optional()).optional(),
  /**
  * OHNJBOFLCOL_DMis - 
  *
  * 
  */
  "OHNJBOFLCOL": z.array(z.coerce.number().optional()).optional(),
  /**
  * HHCDCEOJCIH_DBad - 
  *
  * 
  */
  "HHCDCEOJCIH": z.array(z.coerce.number().optional()).optional(),
  /**
  * IMIMFIKCFMK_Heal - 
  *
  * 
  */
  "IMIMFIKCFMK": z.array(z.coerce.number().optional()).optional(),
  /**
  * PIBHLAMOJNH_Progress6Line - 
  *
  * 
  */
  "PIBHLAMOJNH": z.array(z.coerce.number().optional()).optional(),
  /**
  * CAIAODFECPC_Stamine6L - 
  *
  * 
  */
  "CAIAODFECPC": z.array(z.coerce.number().optional()).optional(),
  /**
  * KGJDEFCEEAB - 
  *
  * 
  */
  "KGJDEFCEEAB": z.array(z.coerce.number().optional()).optional(),
  /**
  * PLMFEFIIBFL - 
  *
  * 
  */
  "PLMFEFIIBFL": z.array(z.coerce.number().optional()).optional(),
  /**
  * BGKMMAGPAMJ - 
  *
  * 
  */
  "BGKMMAGPAMJ": z.array(z.coerce.number().optional()).optional(),
  /**
  * FIDHHBBINNB_Uc - 
  *
  * 
  */
  "FIDHHBBINNB": z.array(z.coerce.number().optional()).optional(),
  /**
  * MPADAMHJBKK_UcLine6 - 
  *
  * 
  */
  "MPADAMHJBKK": z.array(z.coerce.number().optional()).optional(),
  /**
  * EDCJLGMBGCH_BCb - 
  *
  * 
  */
  "EDCJLGMBGCH": z.array(z.coerce.number().optional()).optional(),
  /**
  * DFEAPKGAGMN_BHit - 
  *
  * 
  */
  "DFEAPKGAGMN": z.array(z.coerce.number().optional()).optional(),
  /**
  * HPEFFMGGIBC_Spn - 
  *
  * 
  */
  "HPEFFMGGIBC": z.array(_KLJCBKMHKNKDbSchemaPartial.optional()).optional(),
  /**
  * DOAAGIMJOMM - 
  *
  * 
  */
  "DOAAGIMJOMM": z.array(z.coerce.number().optional()).optional(),
  /**
  * KMJNLIMMCED - 
  *
  * 
  */
  "KMJNLIMMCED": z.array(z.coerce.number().optional()).optional()
  });
export type LDDDBPNGGINDbSchemaPartial = z.infer<typeof _LDDDBPNGGINDbSchemaPartial>;


export const gameDbSchema = _LDDDBPNGGINDbSchema;
export const gameDbSchemaPartial = _LDDDBPNGGINDbSchemaPartial;

export type GameDbSchema = z.infer<typeof gameDbSchema>;
export type GameDbSchemaPartial = z.infer<typeof gameDbSchemaPartial>;