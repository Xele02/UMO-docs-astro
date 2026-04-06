import { getTranslatedStringData, type TranslatedStringDataInput } from './helpers_client'

export default function TranslatedString<T extends TranslatedStringDataInput>(props:T)
{
    const data = getTranslatedStringData(props);
    return <>{data.text}</>
}