import { useState, useEffect } from 'react';
import { EventEmitter } from "events";
import { StrictMode } from 'react';

// const PageContext_ = createContext({data:{}});
// const TocContext_ = createContext({toc:{}})

interface ErrorData {
  componentName:string,
  message:string
}

export const errorEmitter = new EventEmitter();
export const errorBuffer:ErrorData[] = [];

export const ErrorDisplay = () =>
{
    const [errors, setErrors] = useState<ErrorData[]>([]);

    useEffect(() => {
      // 1. Replay des erreurs SSR
      errorBuffer.forEach(({ componentName, message }) => {
        setErrors(prev => {
            // Vérifie si le même message existe déjà pour ce composant
            const exists = prev.some(err => err.componentName === componentName && err.message === message);
            if (exists) return prev;
            return [...prev, { componentName, message }];
        });
      });
      // 2. Nettoyer le buffer (éviter un double affichage si on navigue)
      errorBuffer.length = 0;
      const handler = ({ componentName, message }:ErrorData) => {
        setErrors(prev => {
            // Vérifie si le même message existe déjà pour ce composant
            const exists = prev.some(err => err.componentName === componentName && err.message === message);
            if (exists) return prev;
            return [...prev, { componentName, message }];
        });
      };

      const reset_handler = () => {
        setErrors([]);
      }

      errorEmitter.on("error_check", handler);
      errorEmitter.on("reset_error", reset_handler);

      return () => {
        errorEmitter.off("error_check", handler);
        errorEmitter.off("reset_error", reset_handler);
      };
    }, []);
    
    // Regroupement par message pour montrer tous les composants concernés
    const groupedErrors = errors.reduce<Record<string,string[]>>((acc, err) => {
        if (!acc[err.message]) acc[err.message] = [];
        acc[err.message].push(err.componentName);
        return acc;
    }, {});
//<strong>{components.join(', ')}:</strong> 
  return (<>
  <StrictMode>
      {Object.keys(groupedErrors).length > 0 && (
          <div style={{ backgroundColor: '#fee', color: '#900', padding: '1em', marginBottom: '1em', border: '1px solid #900' }}>
            <strong>Erreurs de contexte :</strong>
            <ul>
              {Object.entries(groupedErrors).map(([message], i) => (
                <li key={i}>
                  {message}
                </li>
              ))}
            </ul>
          </div>
        )}
  </StrictMode>
  </>);
}

// export const PageContext = ({children, data, toc}) =>
// {
//     const [errors, setErrors] = useState([]);

//     useEffect(() => {
//       // 1. Replay des erreurs SSR
//       errorBuffer.forEach(({ componentName, message }) => {
//         setErrors(prev => {
//             // Vérifie si le même message existe déjà pour ce composant
//             const exists = prev.some(err => err.componentName === componentName && err.message === message);
//             if (exists) return prev;
//             return [...prev, { componentName, message }];
//         });
//       });
//       // 2. Nettoyer le buffer (éviter un double affichage si on navigue)
//       errorBuffer.length = 0;
//       const handler = ({ componentName, message }) => {
//         setErrors(prev => {
//             // Vérifie si le même message existe déjà pour ce composant
//             const exists = prev.some(err => err.componentName === componentName && err.message === message);
//             if (exists) return prev;
//             return [...prev, { componentName, message }];
//         });
//       };

//       const reset_handler = () => {
//         setErrors([]);
//       }

//       updateTooltipBind();

//       errorEmitter.on("error_check", handler);
//       errorEmitter.on("reset_error", reset_handler);

//       return () => {
//         errorEmitter.off("error_check", handler);
//         errorEmitter.off("reset_error", reset_handler);
//       };
//     }, []);
    
//     // Regroupement par message pour montrer tous les composants concernés
//     const groupedErrors = errors.reduce((acc, err) => {
//         if (!acc[err.message]) acc[err.message] = [];
//         acc[err.message].push(err.componentName);
//         return acc;
//     }, {});
// //<strong>{components.join(', ')}:</strong> 
//   return (<>
//           <StrictMode>
//       <PageContext_.Provider value={data}>
//         <TocContext_.Provider value={toc}>
//       {/* Affichage des erreurs */}
//       <UniqueTooltip />
//       {Object.keys(groupedErrors).length > 0 && (
//           <div style={{ backgroundColor: '#fee', color: '#900', padding: '1em', marginBottom: '1em', border: '1px solid #900' }}>
//             <strong>Erreurs de contexte :</strong>
//             <ul>
//               {Object.entries(groupedErrors).map(([message, components], i) => (
//                 <li key={i}>
//                   {message}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       {children}
//       </TocContext_.Provider>
//       </PageContext_.Provider>
//           </StrictMode>
//   </>);
// }

// export function getPageData() {
//   return useContext(PageContext_);
// }

// export function getPageTocData() {
//   return useContext(TocContext_);
// }

export function reportError(message:string) {
  // Stack trace pour récupérer le nom du composant
  const stack = new Error().stack;
  let componentName = 'Inconnu';

  console.log(message);

  if (stack) {
    const lines = stack.split('\n');
    if (lines[2]) {
      const match = lines[2].match(/at.*\(.*\/([^\/]*)\)/);
      if (match && match[1]) componentName = match[1];
    }
  }
  errorBuffer.push({ componentName, message });
  errorEmitter.emit("error_check", { componentName, message });
}

export function resetError()
{
  errorEmitter.emit("reset_error");
}

import type { DatabaseData } from '@data/json/database/schema';
import type { LoginBonusSchemaSimple } from '@data/json/login-bonus/schema';
import type { EventCollectionSchemaPartial } from '@data/json/events/collection/schema';
import type { EventScoreSchema } from '@data/json/events/score/schema';
import { z } from 'astro/zod';

export const languages = ["jp", "en", "fr", "zh_Hans", "ko"] as const;
export type Languages = typeof languages[number];
export const languageObjZod = z.object({
  "jp":z.string(),
  "en":z.string().optional(),
  "fr":z.string().optional(),
  "zh_Hans":z.string().optional(),
  "ko":z.string().optional(),
})

export type LanguageContainer<T> =
{
  [k in Languages]:T;
}

export type LanguageText = {
  [key:string]:string
}

export const banks = ["master", "menu", "common", "snsDb_text", "music_text", "string_literals", "room_text", "adv_text", "tipsDb_text"] as const
export type Banks = typeof banks[number];

export type LanguageBanks = {
  [k in Banks]:LanguageContainer<LanguageText>;
}

export type DatabaseDataAll = DatabaseData & {
  event_scores?:EventScoreSchema[],
  login_bonuses?:LoginBonusSchemaSimple[],
  event_collections?:EventCollectionSchemaPartial[],
}

export interface PageDataEmpty {}
