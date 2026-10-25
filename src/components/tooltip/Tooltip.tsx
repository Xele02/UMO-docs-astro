//import { Tooltip } from 'primereact/tooltip';
import type { TooltipEvent } from 'primereact/tooltip/tooltipoptions';
import { useState, useEffect } from "react";
import type { DOMStringMapTooltip } from './types';
import { useStore } from '@nanostores/react'
import { $tv, $tooltipComponents, $tooltipPageData, type FactoryComponent } from './store.ts'

const TooltipSimpleText: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <>{targetDataset.tooltipValue}</>
}

export function updateTooltipBind()
{
    //tooltipRedrawEmitter.emit("tooltip:refresh")
    $tv.set($tv.get() + 1);
}

export function registerTooltipComponent<T extends DOMStringMapTooltip>(name:string, component:FactoryComponent<T>)
{
    //tooltipComponents[name] = component;
    //tooltipRedrawEmitter.emit("tooltip:register", {name:name, component:component});
    //console.log("Register "+name);
    $tooltipComponents.get().register(name, component);
}

const NoTooltipComponent: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <>No component for {targetDataset.tooltipType}</>
}

function TooltipContent<T extends DOMStringMapTooltip>({targetDataset}:{targetDataset:T | null})
{
    if(!targetDataset || !targetDataset.tooltipType)
        return <></>;
    const RenderComponent = $tooltipComponents.get().get<T>(targetDataset.tooltipType) || NoTooltipComponent
    return <><RenderComponent {...targetDataset} /></>;
}

export const UniqueTooltip = ({pageData}:{pageData?:any}) =>
{
    registerTooltipComponent("TooltipSimpleText",TooltipSimpleText);
    $tooltipPageData.set(pageData);
    const [toolTipTarget, setTooltipTarget] = useState<DOMStringMapTooltip | null>(null);
    const tv = useStore($tv);
    //const [tv, setTv] = useState<number>(0);
    // could try updateTargetEvents instead of tv
    // useEffect(() => {
    //     /*const handler = () => {
    //         setTv(v => v + 1); // force remount du Tooltip à chaque changement de commands
    //     }*/
    //     //const registerHandler = ({name, component}:{name:string, component:FC<TooltipComponentProps>}) => { tooltipComponents[name] = component; }
    //     //tooltipRedrawEmitter.on("tooltip:refresh", handler);
    //     //tooltipRedrawEmitter.on("tooltip:register", registerHandler);
    //     return () => {
    //     //tooltipRedrawEmitter.off("tooltip:refresh", handler);
    //     //tooltipRedrawEmitter.off("tooltip:register", registerHandler);
    //     };
    // }, []);

    const onBeforeShow = (data:TooltipEvent) =>
    {
        setTooltipTarget(data.target.dataset);
    }

    //return <><Tooltip key={tv} target=".tooltipTarget" onBeforeShow={onBeforeShow}><TooltipContent targetDataset={toolTipTarget} /></Tooltip></>
    return <></>

}

export const TestTooltip = () =>
{
    const CostumeTooltip: React.FC<DOMStringMapTooltip> = ({}) =>
    {
        return "AA";
    }
    registerTooltipComponent("CostumeTooltip", CostumeTooltip)
    useEffect(() =>
    {
        updateTooltipBind();
    });
    return (
        <span className="tooltipTarget"
            data-tooltip-type="CostumeTooltip">AA</span>
    );
}
