//import { z } from "astro/zod";
// import type { TranslatedStringProps } from "./helpers_client";
// import { PageDataBuilder } from "@components/pagedatabuilder/helpers_server";

// export class TranslatedStringHepler
// {
//     protected props:TranslatedStringProps;

//     public constructor(props:TranslatedStringProps)
//     {
//         this.props = props;
//     }

//     public async getData(pageData:PageData, _isSSR:boolean=true)
//     {
//         /*const filterTemplate = z.object({
//                     language:z.object({
//                         [this.props.bank]:z.object({
//                             [this.props.language]:z.object({
//                                 [this.props.id]:z.string()
//                             }),
//                             ...(this.props.fallbackToJp && {"jp":z.object({
//                                 [this.props.id]:z.string()
//                             })})
//                         })
//                     })
//                 });*/
//         const pageDataOut = (await new PageDataBuilder(pageData).addLanguageData({[this.props.bank]:[this.props.language]})).build()
//         /*return {...pageDataOut,
//             filters: (!isSSR && (pageData.filters && pageData.filters.and(filterTemplate)) || filterTemplate) || pageData.filters
//         };*/
//         return pageDataOut
//     }

//     getProps():TranslatedStringProps
//     {
//         return this.props
//     }
// }
