import { createContext } from 'react';
// import Tabs from '@theme/Tabs';
// import TabItem from '@theme/TabItem';

import type { ReactElement } from "react";

interface LanguageContextProps
{
    currentLanguage:string
}

export const LanguageContext_ = createContext<LanguageContextProps>({currentLanguage:""});

export const LanguageContext = ({children}:{children:ReactElement}) =>
{
    return (<>
        <LanguageContext_.Provider value={{currentLanguage:""}}>
        {children}
        </LanguageContext_.Provider>
    </>);
}

