import type { Banks, Languages } from "@components/PageContext";

export default function LanguageLink({id, bank, language}:{id:string, bank:Banks, language:Languages})
{
    const href = bank == "string_literals" ? "https://umo-translate.xele.org/translate/umo/code/stringliterals/"+language+"/?q="+id : "https://umo-translate.xele.org/translate/umo/database/"+bank+"/"+language+"/?q="+id;

    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            <code>{bank}</code> <code>{id}</code>
        </a>
    );
}