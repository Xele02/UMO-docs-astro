import TranslatedString from "@components/language/TranslatedString/Component";

export default function TestDynamicElem({elem, props}:{elem:string, props:any})
{
    switch(elem)
    {
        case "TranslatedString":
            return (<TranslatedString {...props}/>);
    }
    return <>Unknown Element {elem}</>
}