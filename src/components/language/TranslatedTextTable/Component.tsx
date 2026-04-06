import type { TranslatedTextTableRowPropsArray } from "./Row/helpers_client";
import { getTranslatedTextTableData, type TranslatedTextTableCompProps } from "./helpers_client";
import TranslatedTextTableRow from "./Row/Component";

export default function TranslatedTextTable<T extends TranslatedTextTableRowPropsArray>(props:TranslatedTextTableCompProps<T>)
{
    const data = getTranslatedTextTableData(props);
  return (<>
<table>
<thead>
<tr>
<th>Name</th>
<th>String Id</th>
<th>Text</th>
</tr>
</thead>
<tbody>
{data.data.map((k) => (//<></>
    <TranslatedTextTableRow bank={k.bank} id={k.id} language={k.language} name={k.name} pageData={k.pageData} params={k.params} />
        /* <fragment slot={Astro.slots.has('link') ? "link" : "ignore_link"}>
            {async (context:any) => (<Fragment set:html={await Astro.slots.render('link', [context])} />)}
        </fragment>
        <fragment slot={Astro.slots.has('string') ? "string" : "ignore_string"}>
            {async (context:any) => (<Fragment set:html={await Astro.slots.render('string', [context])} />)}
        </fragment> */
    // </TranslatedTextTableRow>
))}
</tbody>
</table>

  </>)
}