
import { useState, useRef, useEffect } from 'react';
import { VirtualScroller } from 'primereact/virtualscroller';
import { classNames } from 'primereact/utils';
import { isLastDayOfMonth, format, differenceInDays } from "date-fns";
import { updateTooltipBind } from '@components/tooltip/Tooltip';
import { getUrl, slugSpecBuilder } from '@components/route_helpers_client'
import { registerTooltipComponent } from '@components/tooltip/Tooltip'
import { $tooltipContext } from '@components/tooltip/store'
import { useStore } from '@nanostores/react';
import type { DOMStringMapTooltip } from '@components/tooltip/types';
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from '@components/pagedatabuilder/helpers_client';

const DAY_WIDTH = 30;

function getDaysInMonth(m:number, y:number) {
    return m===2 ? y & 3 || !(y%25) && y & 15 ? 28 : 29 : 30 + (m+(m>>3)&1);
}

type Item = {
    idx:number,
    day:number,
    timestamp:number,
    year:number,
    lastDayOfMonth:boolean,
    displayMonth:boolean,
    monthName:string,
    events:any[]
}

interface DOMStringMapTooltipEvent extends DOMStringMapTooltip {
    tooltipEventId: string;
}

export const pageDataTimelineViewSpec = new PageDataSpecBuilder()
    .addBuilder(slugSpecBuilder["version"])
    .addBuilder(slugSpecBuilder["event-score"])
    .addBuilder(slugSpecBuilder["event-collection"])
    .addFlag("TimelineView")
type PageDataTimelineView = PageDataSpecBuilderInfer<typeof pageDataTimelineViewSpec>

export default function TimelineView({eventsData, pageData}:{eventsData:any, pageData:PageDataTimelineView}) {
    const startDate = new Date(Date.UTC(2017, 8-1, 3));
    const endDate = new Date(Date.UTC(2022, 6-1, 31));
    const numDays = differenceInDays(endDate, startDate);
    //const [loadedData, setLoadedData] = useState(false);

    const [items/*, setItems*/] = useState<Item[]>(Array.from({ length: numDays }).map((_, i) => { 
        const curdate = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
        const res =
        {
            idx:i, 
            day:curdate.getDate(),
            timestamp:curdate.getTime(),
            month:curdate.getMonth(),
            year:curdate.getFullYear(),
            lastDayOfMonth:isLastDayOfMonth(curdate),
            displayMonth:curdate.getDate() == Math.round(getDaysInMonth(curdate.getMonth(), curdate.getFullYear()) / 2),
            monthName:format(curdate, "MMMM"),
            events:eventsData?.[curdate.getTime()] || []
        };
        return res;
    }
    ));

    useEffect(() => {
        /*if(!loadedData)
        {
            fetch(baseUrl+'json/timeline-data.json')
            .then(res => res.json())
            .then(res => {
                const data = res.events;
                setItems(produce((draft) =>
                { 
                    for(var v in draft)
                    {
                        if(draft[v].timestamp in data)
                        {
                            draft[v].events = data[draft[v].timestamp];
                        }
                    }
                }));
                setLoadedData(true);
                updateTooltipBind();
            });
        }*/

    },/* [loadedData]*/);

    const EventTooltip: React.FC<DOMStringMapTooltipEvent> = (targetDataset:DOMStringMapTooltipEvent) =>
    {
        const tooltipContext = useStore($tooltipContext);
        if(tooltipContext == null)
            return <></>;
        const eventData = tooltipContext[targetDataset.tooltipEventId].event;
        //const dayData = tooltipContext[targetDataset.tooltipEventId].day;
        switch(eventData.type)
        {
            case "game-version":
                return (<>
                Version {eventData.version}<br />
                {eventData.name}
                </>);
            case "title_bg":
                return (<img src={"/data/images/title_bg/"+eventData.bgId.toString().padStart(4, '0')+"_small.jpg"} />)
            case "event-score":
            case "event-collection":
                return eventData.name;
            default:
                return null;
        }
    }

    const EventBase = ({eventData, dayData}:{eventData:any, dayData:Item}) =>
    {
        registerTooltipComponent("EventTooltip", EventTooltip);
        //const {tooltipContext, setTooltipContext} = useTooltipContext();
        //const tooltipContext = useStore($tooltipContext);
        useEffect(() =>
        {
            $tooltipContext.setKey(dayData.timestamp+"_"+eventData.type, {"event":eventData, "day":dayData});
            /*setTooltipContext(produce((draft:any) =>
            {
                draft[dayData.timestamp+"_"+eventData.type] = {"event":eventData, "day":dayData}
            }));*/
            updateTooltipBind();
        }, [eventData, dayData]);

        const yVal = [34, 34*2, 34*3, 34*4, 34*5];

        switch(eventData.type)
        {
            case "game-version":
                return (
                <>
                {/*<Tooltip position="top" target={".event_"+dayData.timestamp+"_1"} autoHide={false}></Tooltip>*/}
                <div style={{ position:"absolute" }}><div className="tooltipTarget" data-pr-position="top" data-pr-autohide={false} data-tooltip-type="EventTooltip" data-tooltip-event-id={dayData.timestamp+"_"+eventData.type} style={{ position:"relative", top: 34 + yVal[0], height:26 , left: -2, width: 26, textAlign: "center",  verticalAlign:"center", margin: 4, backgroundColor:"rgba(226, 226, 226, 1)", borderRadius:"10px" }}>
                    <a href={getUrl("version", eventData.version, pageData) || ""} >📥</a>
                </div></div>
                </>);
            case "title_bg":
                return (
                <div style={{ position:"absolute" }}><a href={getUrl("title-bg",eventData.bgId, pageData) || ""}><div className="tooltipTarget" data-pr-position="top" data-pr-autohide={false} data-tooltip-type="EventTooltip" data-tooltip-event-id={dayData.timestamp+"_"+eventData.type} style={{ position:"relative", top: 34 + yVal[1], height:26 , left: -(DAY_WIDTH * (eventData.duration - 1)), width: DAY_WIDTH * eventData.duration - 8, textAlign: "center", margin: 4, backgroundColor:"rgba(255, 170, 170, 1)", borderRadius:"10px" }}>
                    &nbsp;
                </div></a></div>
                );
            case "event-score":
                return (
                <div style={{ position:"absolute" }}><a href={getUrl("event-score",eventData.id, pageData) || ""}><div className="tooltipTarget" data-pr-position="top" data-pr-autohide={false} data-tooltip-type="EventTooltip" data-tooltip-event-id={dayData.timestamp+"_"+eventData.type} style={{ position:"relative", top: 34 + yVal[2], height:26 , left: -(DAY_WIDTH * (eventData.duration - 1)), width: DAY_WIDTH * eventData.duration - 8, textAlign: "center", margin: 4, backgroundColor:"rgba(255, 170, 170, 1)", borderRadius:"10px" }}>
                    {eventData.name.toString()}
                </div></a></div>
                );
            case "event-collection":
                return (
                <div style={{ position:"absolute" }}><a href={getUrl("event-collection",eventData.id, pageData) || ""}><div className="tooltipTarget" data-pr-position="top" data-pr-autohide={false} data-tooltip-type="EventTooltip" data-tooltip-event-id={dayData.timestamp+"_"+eventData.type} style={{ position:"relative", top: 34 + yVal[3], height:26 , left: -(DAY_WIDTH * (eventData.duration - 1)), width: DAY_WIDTH * eventData.duration - 8, textAlign: "center", margin: 4, backgroundColor:"rgba(255, 170, 170, 1)", borderRadius:"10px" }}>
                    {eventData.name.toString()}
                </div></a></div>
                );
            default:
                return (
                <div style={{ position:"absolute" }}><div style={{ position:"relative", top: 34 + yVal[4], height:26 , left: -(DAY_WIDTH * (eventData.duration - 1)), width: DAY_WIDTH * eventData.duration - 8, textAlign: "center", margin: 4, backgroundColor:"rgba(255, 170, 170, 1)", borderRadius:"10px" }}>
                    {eventData.name || <>&nbsp;</>}
                </div></div>
                );
        }
    }


    const itemTemplate = (item:Item, options:any) => {
        const className = classNames('flex align-items-center p-2', {
            'surface-hover': options.odd
        });

        return (
            <div key={item.idx} className={className} style={{ width: options.props.itemSize + 'px' }}>
                <div style={{ position:"absolute", height:"100%"}}>
                { (item.displayMonth || item.lastDayOfMonth) && <div style={{ whiteSpace:"nowrap", width: DAY_WIDTH, textAlign: "center", padding: 4, borderRight: item.lastDayOfMonth ? "2px solid #ddd" : "" }}>
                    {(item.displayMonth && (item.monthName + " " + item.year)) || <>&nbsp;</>}
                </div>}
                <div style={{ position:"absolute", top: "34px" , width: DAY_WIDTH, textAlign: "center", padding: 4 }}>
                    {item.day}
                </div>
                <div style={{ position:"absolute", top: "34px" , width: DAY_WIDTH, height:"calc(100% - 34px)", borderRight: item.lastDayOfMonth ? "2px solid #ddd" : "1px solid #eee" }}></div>
                </div>
                {item.events.map((ev, idx) => {
                    return (
                        <EventBase key={idx} eventData={ev} dayData={item} />
                    );                 
                })}
            </div>
        );
    };
    
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(0);

    useEffect(() =>
    {
        if(!containerRef.current)
            return;
        setContainerWidth(containerRef.current.clientWidth);
    }, []);

    return ( 
        <div ref={containerRef} className="not-content card flex justify-content-center" style={{position:"relative"}}>
            <div style={{position:"absolute", width:containerWidth, height:"34px", background:"#fafafa", borderBottom:"1px solid #ddd"}}></div>
            <div style={{position:"absolute", width:containerWidth, top:"35px", height:"34px", borderBottom: "1px solid #ddd", background: "#fafafa"}}></div>
            <VirtualScroller items={items} itemSize={DAY_WIDTH} itemTemplate={itemTemplate} orientation="horizontal" className="border-1 surface-border border-round" style={{ width: '100%', height: '500px' }} />
        </div>
    );
}
        