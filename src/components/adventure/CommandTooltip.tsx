import { registerTooltipComponent } from "@components/tooltip/Tooltip";
import type { DOMStringMapTooltip } from "@components/tooltip/types";
import { CommandEntry } from "./CommandList";
import styles from '@styles/styles.module.css';

export const CommandTooltipRegister = () =>
{
    registerTooltipComponent("CommandTooltip",CommandTooltip);
}

export const CommandTooltip: React.FC<DOMStringMapTooltip> = (targetDataset:DOMStringMapTooltip) =>
{
    return <><div className={styles.tooltipOverride}><CommandEntry id={targetDataset.tooltipCommandId || ""} /></div></>;
}
