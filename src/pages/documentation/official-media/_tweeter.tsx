
import { useState, useEffect, useMemo } from 'react';
//import { Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';
import { Paginator, type PaginatorPageChangeEvent } from '@components/ui/paginator/paginator'
import '@styles/tweeter.css';
import { z } from 'astro/zod';

const tweetSchema = z.object({
    id: z.coerce.number(),
    username: z.string(),
    text: z.string(),
    images: z.array(z.string()),
    links: z.array(z.string()),
    tweet_url: z.string(),
    date: z.string(),
    translated_text: z.string(),
    tags: z.array(z.string())
})
const tweetsSchema = z.array(tweetSchema);
type TweetsSchema = z.infer<typeof tweetsSchema>;

export const Tweets = () =>
{
    const [tweetsData, setTweetsData] = useState<TweetsSchema|null>(null);
    const baseUrl = "/";

    const [first, setFirst] = useState<number>(0);
    const [rows, setRows] = useState<number>(15);

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [start, setStart] = useState<string|null>(null);
    const [end, setEnd] = useState<string|null>(null);

    const [activeTagFilters, setActiveTagFilters] = useState<string[]>([]);
    
    const onPageChange = (event:PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    };

    useEffect(() =>
    {
        fetch(baseUrl+'data/json/tweets_official.json')
            .then(res => res.json())
            .then(res => {
                setTweetsData(res);
            });
    }, []);

    const filteredTweets = useMemo(() => getfilteredTweets(), [tweetsData, searchQuery, start, end, activeTagFilters])

    const allTagsSet = useMemo<string[]>(() => {
        let res = new Set<string>();
        tweetsData?.forEach(t => (t.tags || []).forEach(tag => res.add(tag)));
        return Array.from(res).sort();
    }, [tweetsData]);

    if(!tweetsData)
        return <>Loading...</>

    function highlight(text:string) {
        if (!searchQuery) return escapeHtml(text);
        const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
        return escapeHtml(text).split(regex).map((part, index) =>
            regex.test(part) ? <mark key={index}>{part}</mark> : part
        );
    }

    function escapeHtml(str:string):string {
        return str;
    //return str.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
    }

    function getfilteredTweets()
    {
        return tweetsData?.filter(t => {
            const d = new Date(t.date);
            if (start && d < new Date(start)) return false;
            if (end && d > new Date(end)) return false;
            if (activeTagFilters.length && (!t.tags || !activeTagFilters.some(tag => t.tags.includes(tag)))) return false;
            if (searchQuery) {
                const txt = (t.text || "").toLowerCase();
                const tr = (t.translated_text || "").toLowerCase();
                if (!txt.includes(searchQuery) && !tr.includes(searchQuery)) return false;
            }
            return true;
        }).sort((a,b)=> new Date(b.date).getTime()-new Date(a.date).getTime());
    }

    function switchTag(tag:string)
    {
        if(activeTagFilters.includes(tag))
        {
            setActiveTagFilters(activeTagFilters.filter(t => t != tag));
        }
        else
        {
            setActiveTagFilters([...activeTagFilters, tag]);
        }
    }
    if(!filteredTweets)
        return <></>
    return (
        <>
        <div><input type="text" id="searchInput" placeholder="🔍 Search..." onChange={e => setSearchQuery(e.target.value)} />
            <label>Start : <input type="date" id="startDate"  onChange={e => setStart(e.target.value)} /></label>
            <label>End : <input type="date" id="endDate"  onChange={e => setEnd(e.target.value)} /></label>
            <span id="tweetCount">{filteredTweets.length} tweet(s)</span>
        </div>
        <div>
        {allTagsSet.map(tag => <span key={tag} className={"tag clickable "+(activeTagFilters?.includes(tag) ? "active" : "")} data-tag={tag} onClick={() => switchTag(tag)}>{tag}</span>)}
        </div>
        <Paginator first={first} rows={rows} totalRecords={filteredTweets.length} rowsPerPageOptions={[15, 30, 45]} onPageChange={onPageChange} />
        {
            filteredTweets.sort((a, b) => a.id - b.id).slice(first, first + rows).map(t => {
                const dateStr = t.date ? new Date(t.date).toLocaleString() : "Unknown Date";

                return (
                    <div className="tweet" key={t.id}>
                <div className="tweet-header">
                    <span className="tweet-username">{t.username || "?"}</span>
                    <span className="tweet-date"><a href={t.tweet_url} target="_blank">{dateStr}</a></span>
                </div>
                <div className="tweet-text-container">
                    <div className="tweet-original">
                    <strong>Original :</strong>
                    <div className="originalContent tweet-text">{highlight(t.text || "")}</div>
                    </div>
                    <div className="tweet-translation">
                    <strong>Translation :</strong>
                    <div className="translationContent tweet-text">
                        {t.translated_text ? highlight(t.translated_text) : ""}
                    </div>
                    </div>
                </div>
                {t.images?.length ? <div className="tweet-images">{t.images.map((img, idx)=><img key={idx} src={img} />)}</div> : null}
                {t.links?.length ? <div className="tweet-links">{t.links.map((l, idx)=><a key={idx} href={l} target="_blank">{l}</a>)}</div> : null}
                <div className="tags">
                    {(Array.from(new Set([...(t.tags || [])])))
                    .map(tag => <span key={tag} className={"tag "+(t.tags?.includes(tag) ? "active" : "")} data-tag={tag}>{tag}</span>)}
                </div>
                </div>
                );
            })
        }
        </>
    );
}
