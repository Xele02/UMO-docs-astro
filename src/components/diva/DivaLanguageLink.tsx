import LanguageLink from "@components/language/LanguageLink.tsx";
import type { Banks, Languages } from "@components/PageContext";

export default function DivaLanguageLink({prop, bank, language}:{prop:string, bank:Banks, language:Languages})
{
    return <LanguageLink language={language} bank={bank} id={prop} />
}