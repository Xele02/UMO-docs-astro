//import { SelectButton as SelectButtonPrime, type SelectButtonProps } from 'primereact/selectbutton';

import { ToggleButton, ToggleButtonGroup } from "@heroui/react";

//export const SelectButton = (data:SelectButtonProps) =>

interface SelectButtonProps {
    value:string,
    onChange:({value}:{value:string}) => void,
    options:string[]
}

//export const SelectButton = (_data:any) =>
export const SelectButton = (_data:SelectButtonProps) =>
{
    //return <SelectButtonPrime {...data} />
    //return "";
      return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-muted">Single selection</span>
        <ToggleButtonGroup defaultSelectedKeys={[_data.value]} selectionMode="single" onSelectionChange={(e) => e.forEach(f => _data.onChange({value:f.toString()}))}>
            {
                _data.options.map(d => (
                    <ToggleButton key={d} id={d}>
                        {d}
                    </ToggleButton>
                ))
            }
        </ToggleButtonGroup>
      </div>
    </div>
  );
}