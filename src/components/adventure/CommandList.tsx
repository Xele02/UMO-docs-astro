import { labels } from "./helpers_client";
import { Fragment } from 'react'

export const CommandEntry = ({id}:{id:string}) =>
{
    const c = labels[id];
    return (
        <>
        <h2><code>{id} : {c.name}</code></h2>
        <span dangerouslySetInnerHTML={{__html:c.desc || ""}} />
        {c.params?.map((p, idx) => {
            return (<Fragment key={idx}>
            <blockquote><code>{p.name}</code> : <span dangerouslySetInnerHTML={{__html:p.desc}} /></blockquote>
            </Fragment>);
        })}
        </>
    )
}

export const CommandsList = () =>
{
    return Object.entries(labels).map((k) => <CommandEntry key={k[0]} id={k[0]} />);
}
