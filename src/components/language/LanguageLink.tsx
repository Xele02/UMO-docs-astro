import type { StringIdOrTranslation } from "@components/helpers_client";
import type { Banks, Languages } from "@components/PageContext";

export default function LanguageLink({id, bank, language}:{id:StringIdOrTranslation, bank:Banks, language:Languages})
{
    let id_str = "";
    let is_db = true;
    let st = {};
    if(typeof(id) == "object")
    {
        if("bank" in id)
            id_str = id.id;
        else
        {
            id_str = id[language] || "";
            is_db = false;
        }
    }
    else
    {
        id_str = id;
        if(id_str == "___MISSINGTEXT___")
            is_db = false;
    }
    const href = bank == "string_literals" ? "https://umo-translate.xele.org/translate/umo/code/stringliterals/"+language+"/?q="+id_str : "https://umo-translate.xele.org/translate/umo/database/"+bank+"/"+language+"/?q="+id_str;

    return (is_db && id_str != "" ? 
        <a href={href} target="_blank" rel="noopener noreferrer">
            <code>{bank}</code> <code>{id_str}</code>
        </a>
    : "");
}