import type { Banks, Languages } from "@components/PageContext";
import type { TranslatedTextTableRowCompProps } from "./helpers_client";



export default function TranslatedTextTableRow<B extends Banks, L extends Languages>(props:TranslatedTextTableRowCompProps<B, L>)
{

const { name } = props;

//const params_ = params?.map((p:string, idx:number) => ({idx:idx, p:p}));
return (
    <tr>
        <td>{name}</td>
        {/* <td>{(Astro.slots.has('link') && <Fragment set:html={await Astro.slots.render('link', [Astro.props])} />) || <LanguageLink {...Astro.props} />}</td>
        <td>{(Astro.slots.has('string') && <Fragment set:html={await Astro.slots.render('string', [Astro.props])} />) || <TranslatedString {...Astro.props} />}
            {params?.length > 0 && (<frag><br />Parameters : <ul class="markdown-ul">{params_.map(d => <li>&#123;{d.idx}&#125; {d.p}</li>)}</ul></frag>)}
        </td> */}
    </tr>
)
}