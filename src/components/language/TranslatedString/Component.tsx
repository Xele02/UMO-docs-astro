import { getTranslatedStringData, type TranslatedStringDataInput } from './helpers_client'

export default function TranslatedString<T extends TranslatedStringDataInput>(props:T)
{
    const data = getTranslatedStringData(props);
    if(data.text == "___MISSINGTEXT___")
        return <span style={{color:"red"}}>Missing Text</span>
    if(data.text.startsWith("__"))
        return <span style={{color:"orange"}}>{data.text.substring(2)}</span>
    return <>{data.text}</>
}